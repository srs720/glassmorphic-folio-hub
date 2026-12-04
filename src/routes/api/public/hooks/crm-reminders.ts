import { createFileRoute } from "@tanstack/react-router";

function escapeMarkdown(value: string) {
  return value.replace(/[\\_*`\[\]]/g, "\\$&");
}

/** Minute-level CRM reminder callback; database functions use Bangladesh time. */
export const Route = createFileRoute("/api/public/hooks/crm-reminders")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { authenticateCronRequest } = await import("@/integrations/supabase/cron-auth");
          const unauthorized = await authenticateCronRequest(request);
          if (unauthorized) return unauthorized;

          const [{ supabaseAdmin }, { sendTelegramMessage }] = await Promise.all([
            import("@/integrations/supabase/client.server"),
            import("@/lib/telegram.server"),
          ]);
          const { data, error } = await (supabaseAdmin.rpc as any)("get_crm_reminder_digest");
          if (error) throw new Error(error.message);
          const digest = (data ?? { today: null, birthdays: [], events: [] }) as {
            today: string | null;
            birthdays: Array<{ name: string; relation: string | null; is_public: boolean }>;
            events: Array<{ title: string; event_time: string | null; is_public: boolean }>;
          };
          let dailySent = false;
          let dailyOk = true;
          if (digest.today) {
            const { data: claimedDate, error: claimError } = await (supabaseAdmin.rpc as any)("claim_crm_daily_reminder");
            if (claimError) throw new Error(claimError.message);
            if (claimedDate) {
              const lines: string[] = [`⏰ *Daily Reminder* — ${digest.today} (Asia/Dhaka)`];
              if (digest.birthdays.length > 0) {
                lines.push("", "🎂 *Birthdays today*");
                for (const birthday of digest.birthdays) {
                  const relation = birthday.relation ? ` (${escapeMarkdown(birthday.relation)})` : "";
                  lines.push(`• ${escapeMarkdown(birthday.name)}${relation}${birthday.is_public ? "" : " 🔒"}`);
                }
              }
              if (digest.events.length > 0) {
                lines.push("", "📅 *Events today*");
                for (const event of digest.events) {
                  const time = event.event_time ? `${String(event.event_time).slice(0, 5)} — ` : "";
                  lines.push(`• ${time}${escapeMarkdown(event.title)}${event.is_public ? "" : " 🔒"}`);
                }
              }
              if (digest.birthdays.length === 0 && digest.events.length === 0) {
                lines.push("", "No reminders for today.");
              }
              dailySent = await sendTelegramMessage(process.env["TELEGRAM_BOT_TOKEN"], lines.join("\n"));
              dailyOk = dailySent;
              const { error: updateError } = await supabaseAdmin
                .from("crm_reminder_runs" as any)
                .update(dailySent
                  ? { status: "sent", sent_at: new Date().toISOString() }
                  : { status: "pending", claimed_at: null })
                .eq("run_date", digest.today)
                .eq("status", "sending");
              if (updateError) throw new Error(updateError.message);
            }
          }

          const { data: dueEvents, error: eventError } = await (supabaseAdmin.rpc as any)("claim_due_crm_event_reminders");
          if (eventError) throw new Error(eventError.message);
          const events = (dueEvents ?? []) as Array<{
            event_id: string; event_date: string; event_time: string; title: string; is_public: boolean;
          }>;
          let eventAlertsSent = true;
          if (events.length > 0) {
            const lines = ["⏰ *Event time reminder* (Asia/Dhaka)", ...events.map((event) =>
              `• ${String(event.event_time).slice(0, 5)} — ${escapeMarkdown(event.title)}${event.is_public ? "" : " 🔒"}`,
            )];
            eventAlertsSent = await sendTelegramMessage(process.env["TELEGRAM_BOT_TOKEN"], lines.join("\n"));
            const { error: updateError } = await supabaseAdmin
              .from("crm_event_reminder_runs" as any)
              .update(eventAlertsSent
                ? { status: "sent", sent_at: new Date().toISOString() }
                : { status: "pending", claimed_at: null })
              .eq("event_date", digest.today)
              .in("event_id", events.map((event) => event.event_id));
            if (updateError) throw new Error(updateError.message);
          }

          if (!dailyOk || !eventAlertsSent) {
            return Response.json({ ok: false, dailySent, eventAlertsSent }, { status: 502 });
          }
          return Response.json({ ok: true, dailySent, eventCount: events.length });
        } catch (err) {
          console.error("CRM reminder failed", err);
          return Response.json({ error: "Reminder failed" }, { status: 500 });
        }
      },
    },
  },
});

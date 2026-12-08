import { useState, useRef, useEffect, type ReactNode } from "react";
import { Sparkles, X, Send, Loader2 } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { askSite } from "@/lib/ai.functions";
import { useLang } from "@/lib/i18n";

type Msg = { role: "user" | "assistant"; text: string };

function safeInternalHref(value: string): string | null {
  if (value.startsWith("/") && !value.startsWith("//")) return value;

  try {
    const url = new URL(value);
    if (url.protocol === "https:" && ["shoiburrahman.com", "www.shoiburrahman.com"].includes(url.hostname)) {
      return `${url.pathname}${url.search}${url.hash}`;
    }
  } catch {
    return null;
  }

  return null;
}

function MessageText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let cursor = 0;
  let match: RegExpExecArray | null;
  let index = 0;

  while ((match = pattern.exec(text)) !== null) {
    const href = safeInternalHref(match[2] ?? "");
    if (!href) continue;
    if (match.index > cursor) parts.push(text.slice(cursor, match.index));
    parts.push(
      <a key={`link-${index}`} href={href} className="text-primary underline underline-offset-2 hover:text-highlight">
        {match[1]}
      </a>,
    );
    cursor = match.index + match[0].length;
    index += 1;
  }

  if (cursor === 0) return <>{text}</>;
  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
}

function friendlyFailure(question: string, locale: string): string {
  const banglish = /\b(ami|amra|amar|amake|apni|tumi|tomar|kemon|kothay|kivabe|ki|keno|chai|ache|ase|hobe|korbo|korben|bolun|bolben|dorkar|lagbe|parbo|bhalo|valo|dhonnobad)\b/i;
  return /[\u0980-\u09FF]/u.test(question) || banglish.test(question) || locale === "bn"
    ? "দুঃখিত, এই মুহূর্তে উত্তর দিতে সমস্যা হচ্ছে। অনুগ্রহ করে একটু পরে আবার চেষ্টা করুন।"
    : "Sorry, I couldn't answer just now. Please try again in a moment.";
}

/** Global floating AI assistant, available on every page. */
export function SiteChat() {
  const { t } = useLang();
  const { lang } = useLang();
  const ask = useServerFn(askSite);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [msgs, busy]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const question = q.trim();
    if (!question || busy) return;
    setQ("");
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setBusy(true);
    try {
      const res = await ask({ data: { question, locale: lang } });
      setMsgs((m) => [...m, { role: "assistant", text: res.answer }]);
    } catch {
      setMsgs((m) => [...m, { role: "assistant", text: friendlyFailure(question, lang) }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t("chat_open")}
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-white shadow-lg hover:bg-highlight hover:scale-105 transition"
        >
          <Sparkles className="h-4 w-4" />
          <span className="hidden sm:inline">{t("chat_open")}</span>
        </button>
      )}

      {open && (
        <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-[380px] rounded-2xl border border-border bg-white shadow-2xl">
          <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <Sparkles className="h-4 w-4 text-primary" /> {t("chat_title")}
            </p>
            <button type="button" onClick={() => setOpen(false)} aria-label={t("chat_close")}>
              <X className="h-4 w-4 text-muted-foreground" />
            </button>
          </header>

          <div className="max-h-[45vh] min-h-[140px] overflow-y-auto px-4 py-3 space-y-3">
            {msgs.length === 0 && <p className="text-sm text-muted-foreground">{t("chat_hint")}</p>}
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[85%] rounded-2xl bg-primary px-3 py-2 text-sm text-white"
                    : "mr-auto max-w-[90%] rounded-2xl bg-surface-2 px-3 py-2 text-sm text-foreground whitespace-pre-wrap"
                }
              >
                <MessageText text={m.text} />
              </div>
            ))}
            {busy && (
              <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> {t("chat_thinking")}
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={submit} className="flex items-center gap-2 border-t border-border px-3 py-3">
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              maxLength={500}
              placeholder={t("chat_placeholder")}
              aria-label={t("chat_placeholder")}
              className="flex-1 rounded-xl border border-border bg-surface-2 px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              disabled={busy || !q.trim()}
              aria-label={t("chat_send")}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}

CREATE TABLE public.crm_event_reminder_runs (
  event_id uuid NOT NULL REFERENCES public.crm_events(id) ON DELETE CASCADE,
  event_date date NOT NULL,
  event_time time NOT NULL,
  status text NOT NULL DEFAULT 'sending' CHECK (status IN ('pending', 'sending', 'sent')),
  claimed_at timestamptz NOT NULL DEFAULT now(),
  sent_at timestamptz,
  PRIMARY KEY (event_id, event_date, event_time)
);
GRANT ALL ON public.crm_event_reminder_runs TO service_role;
ALTER TABLE public.crm_event_reminder_runs ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.claim_due_crm_event_reminders()
RETURNS TABLE (
  event_id uuid,
  event_date date,
  event_time time,
  title text,
  is_public boolean
)
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH local_clock AS (
    SELECT now() AT TIME ZONE 'Asia/Dhaka' AS dhaka_now
  ), due_events AS (
    SELECT e.id, e.event_date, e.event_time, e.title, e.is_public
    FROM public.crm_events AS e
    CROSS JOIN local_clock AS local
    WHERE e.event_time IS NOT NULL
      AND (e.event_date + e.event_time) <= local.dhaka_now
      AND (e.event_date + e.event_time) >= local.dhaka_now - interval '5 minutes'
  ), claimed AS (
    INSERT INTO public.crm_event_reminder_runs (event_id, event_date, event_time, status, claimed_at)
    SELECT due.id, due.event_date, due.event_time, 'sending', now()
    FROM due_events AS due
    ON CONFLICT (event_id, event_date, event_time) DO UPDATE
      SET status = 'sending', claimed_at = now(), sent_at = NULL
      WHERE public.crm_event_reminder_runs.status = 'pending'
         OR (public.crm_event_reminder_runs.status = 'sending'
             AND public.crm_event_reminder_runs.claimed_at < now() - interval '2 minutes')
    RETURNING public.crm_event_reminder_runs.event_id,
              public.crm_event_reminder_runs.event_date,
              public.crm_event_reminder_runs.event_time
  )
  SELECT claimed.event_id, due.event_date, due.event_time, due.title, due.is_public
  FROM claimed
  JOIN due_events AS due
    ON due.id = claimed.event_id
   AND due.event_date = claimed.event_date
   AND due.event_time = claimed.event_time;
$$;
REVOKE ALL ON FUNCTION public.claim_due_crm_event_reminders() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_due_crm_event_reminders() TO service_role;
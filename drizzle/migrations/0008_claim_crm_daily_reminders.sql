ALTER TABLE public.crm_reminder_runs
  ADD COLUMN status text NOT NULL DEFAULT 'sent' CHECK (status IN ('pending', 'sending', 'sent')),
  ADD COLUMN claimed_at timestamptz;

CREATE OR REPLACE FUNCTION public.claim_crm_daily_reminder()
RETURNS date
LANGUAGE sql
VOLATILE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH local_day AS (
    SELECT (now() AT TIME ZONE 'Asia/Dhaka')::date AS day
  ), claimed AS (
    INSERT INTO public.crm_reminder_runs (run_date, status, claimed_at, sent_at)
    SELECT local_day.day, 'sending', now(), now()
    FROM local_day
    ON CONFLICT (run_date) DO UPDATE
      SET status = 'sending', claimed_at = now()
      WHERE public.crm_reminder_runs.status = 'pending'
         OR (public.crm_reminder_runs.status = 'sending'
             AND public.crm_reminder_runs.claimed_at < now() - interval '2 minutes')
    RETURNING run_date
  )
  SELECT run_date FROM claimed
$$;

REVOKE ALL ON FUNCTION public.claim_crm_daily_reminder() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.claim_crm_daily_reminder() TO service_role;
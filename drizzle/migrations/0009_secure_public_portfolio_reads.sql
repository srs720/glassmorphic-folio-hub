ALTER TABLE public.people
  ADD COLUMN IF NOT EXISTS is_public boolean NOT NULL DEFAULT false;

UPDATE public.people
SET is_public = true
WHERE is_public = false;

COMMENT ON COLUMN public.people.is_public IS 'Controls whether this diary entry appears in public portfolio views.';

DROP POLICY IF EXISTS "Settings public read" ON public.site_settings;
DROP POLICY IF EXISTS "public read people" ON public.people;

CREATE OR REPLACE FUNCTION public.get_public_site_settings()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT jsonb_build_object(
    'name', s.name,
    'name_bn', s.name_bn,
    'bio', s.bio,
    'bio_bn', s.bio_bn,
    'resume_path', s.resume_path,
    'avatar_path', s.avatar_path,
    'tagline', s.tagline,
    'tagline_bn', s.tagline_bn,
    'location', s.location,
    'experience', s.experience,
    'education', s.education,
    'greeting', s.greeting,
    'greeting_bn', s.greeting_bn,
    'hero_image_path', s.hero_image_path,
    'identity_line', s.identity_line,
    'identity_line_bn', s.identity_line_bn,
    'logo_path', s.logo_path,
    'slider_images', s.slider_images,
    'phone', s.phone,
    'contact_email', s.contact_email,
    'facebook_url', s.facebook_url,
    'youtube_url', s.youtube_url,
    'linkedin_url', s.linkedin_url,
    'github_url', s.github_url
  )
  FROM public.site_settings AS s
  LIMIT 1;
$$;

CREATE OR REPLACE FUNCTION public.get_public_people()
RETURNS jsonb
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
  SELECT COALESCE(
    jsonb_agg(
      jsonb_build_object(
        'category', p.category,
        'name', p.name,
        'name_bn', p.name_bn,
        'relation', p.relation,
        'relation_bn', p.relation_bn,
        'note', p.note,
        'note_bn', p.note_bn,
        'image_path', p.image_path,
        'sort_order', p.sort_order
      ) ORDER BY p.sort_order, p.id
    ),
    '[]'::jsonb
  )
  FROM public.people AS p
  WHERE p.is_public IS TRUE;
$$;

REVOKE ALL ON FUNCTION public.get_public_site_settings() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_site_settings() TO anon, authenticated;
REVOKE ALL ON FUNCTION public.get_public_people() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.get_public_people() TO anon, authenticated;
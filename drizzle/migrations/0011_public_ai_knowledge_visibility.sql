ALTER TABLE public.ai_knowledge_base ADD COLUMN is_active boolean NOT NULL DEFAULT false;
GRANT SELECT ON public.ai_knowledge_base TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.ai_knowledge_base TO authenticated;
GRANT ALL ON public.ai_knowledge_base TO service_role;
CREATE POLICY "Public can read active AI knowledge"
ON public.ai_knowledge_base
FOR SELECT
TO anon
USING (is_active = true);
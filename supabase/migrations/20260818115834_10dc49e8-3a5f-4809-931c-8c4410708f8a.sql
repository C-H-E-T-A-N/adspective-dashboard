CREATE TABLE public.campaign_notes (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  campaign_id TEXT NOT NULL,
  campaign_name TEXT NOT NULL,
  note TEXT NOT NULL,
  pinned BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX campaign_notes_user_id_idx ON public.campaign_notes (user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.campaign_notes TO authenticated;
GRANT ALL ON public.campaign_notes TO service_role;

ALTER TABLE public.campaign_notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage their own campaign notes"
  ON public.campaign_notes FOR ALL TO authenticated
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER campaign_notes_set_updated_at
BEFORE UPDATE ON public.campaign_notes
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
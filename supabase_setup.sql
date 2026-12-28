-- 1. Create Universities Table
CREATE TABLE public.universities (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  logo_url text,
  grading_scale jsonb NOT NULL,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.universities ENABLE ROW LEVEL SECURITY;

-- 3. Allow public read access to universities
CREATE POLICY "Allow public read access"
  ON public.universities
  FOR SELECT
  TO public
  USING (true);

-- 4. Allow authenticated users (admin) full access to universities
CREATE POLICY "Allow admin write access"
  ON public.universities
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- 5. Create Storage Bucket for logos
INSERT INTO storage.buckets (id, name, public) 
VALUES ('university-logos', 'university-logos', true);

-- 6. Storage Bucket Policies
CREATE POLICY "Public Read Access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'university-logos');

CREATE POLICY "Admin Upload Access"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'university-logos');

CREATE POLICY "Admin Update Access"
ON storage.objects FOR UPDATE
TO authenticated
USING (bucket_id = 'university-logos');

CREATE POLICY "Admin Delete Access"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'university-logos');

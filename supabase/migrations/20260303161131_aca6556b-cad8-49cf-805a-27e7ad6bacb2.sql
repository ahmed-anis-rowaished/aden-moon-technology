
-- Create service_images table to store images for service pages
CREATE TABLE public.service_images (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  service_key TEXT NOT NULL,
  image_url TEXT NOT NULL,
  alt_text TEXT NOT NULL DEFAULT '',
  display_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.service_images ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Service images are publicly readable"
  ON public.service_images FOR SELECT
  USING (true);

-- Admin insert/update/delete via has_role
CREATE POLICY "Admins can insert service images"
  ON public.service_images FOR INSERT
  TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can update service images"
  ON public.service_images FOR UPDATE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

CREATE POLICY "Admins can delete service images"
  ON public.service_images FOR DELETE
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));

-- Create storage bucket for service images
INSERT INTO storage.buckets (id, name, public) VALUES ('service-images', 'service-images', true);

-- Public read for service images bucket
CREATE POLICY "Service images are publicly accessible"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'service-images');

-- Authenticated users can upload service images
CREATE POLICY "Authenticated users can upload service images"
  ON storage.objects FOR INSERT
  TO authenticated
  WITH CHECK (bucket_id = 'service-images');

-- Authenticated users can delete service images
CREATE POLICY "Authenticated users can delete service images"
  ON storage.objects FOR DELETE
  TO authenticated
  USING (bucket_id = 'service-images');

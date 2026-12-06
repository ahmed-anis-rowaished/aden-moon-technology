import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";

interface ServiceImage {
  src: string;
  alt: string;
}

export function useServiceImages(serviceKey: string, fallbackImages: ServiceImage[]) {
  const [images, setImages] = useState<ServiceImage[]>(fallbackImages);

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from("service_images")
        .select("image_url, alt_text")
        .eq("service_key", serviceKey)
        .order("display_order", { ascending: true });

      if (!error && data && data.length > 0) {
        setImages(data.map((d) => ({ src: d.image_url, alt: d.alt_text })));
      }
    };
    load();
  }, [serviceKey]);

  return images;
}

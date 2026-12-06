import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, ArrowUp, ArrowDown, Image as ImageIcon, GripVertical, Upload, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

interface ServiceImage {
  id: string;
  service_key: string;
  image_url: string;
  alt_text: string;
  display_order: number;
}

const SERVICE_LABELS: Record<string, string> = {
  security: "الأنظمة الأمنية",
  audio: "الأنظمة الصوتية",
  business: "حلول الأعمال",
  networks: "الشبكات",
  technical: "الأنظمة التقنية",
};

interface ServiceImageManagerProps {
  serviceKey: string;
}

const ServiceImageManager = ({ serviceKey }: ServiceImageManagerProps) => {
  const { toast } = useToast();
  const [images, setImages] = useState<ServiceImage[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadImages();
  }, [serviceKey]);

  const loadImages = async () => {
    const { data, error } = await supabase
      .from("service_images")
      .select("*")
      .eq("service_key", serviceKey)
      .order("display_order", { ascending: true });

    if (!error && data) setImages(data);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    setIsUploading(true);
    try {
      for (const file of Array.from(files)) {
        if (!file.type.startsWith("image/")) continue;

        const fileExt = file.name.split(".").pop();
        const fileName = `${serviceKey}/${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("service-images")
          .upload(fileName, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("service-images")
          .getPublicUrl(fileName);

        const { error: insertError } = await supabase
          .from("service_images")
          .insert({
            service_key: serviceKey,
            image_url: publicUrl,
            alt_text: file.name.replace(/\.[^/.]+$/, ""),
            display_order: images.length,
          });

        if (insertError) throw insertError;
      }

      toast({ title: "تمت الإضافة", description: "تم رفع الصور بنجاح" });
      await loadImages();
    } catch (error: any) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("service_images").delete().eq("id", id);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "تم الحذف" });
    await loadImages();
  };

  const reorder = async (index: number, direction: -1 | 1) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= images.length) return;

    const updated = [...images];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];

    // Update orders in DB
    await Promise.all(
      updated.map((img, i) =>
        supabase.from("service_images").update({ display_order: i }).eq("id", img.id)
      )
    );
    await loadImages();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-right text-lg">
          <ImageIcon className="h-5 w-5" />
          صور {SERVICE_LABELS[serviceKey] || serviceKey}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleUpload}
        />
        <Button
          onClick={() => fileInputRef.current?.click()}
          className="w-full gap-2"
          variant="outline"
          disabled={isUploading}
        >
          {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          إضافة صور
        </Button>

        {images.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <ImageIcon className="h-10 w-10 mx-auto mb-2 opacity-50" />
            <p className="text-sm">لا توجد صور - سيتم استخدام الصور الافتراضية</p>
          </div>
        ) : (
          <div className="space-y-2">
            {images.map((image, index) => (
              <div key={image.id} className="flex items-center gap-2 p-2 border rounded-lg bg-muted/30">
                <GripVertical className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                <div className="w-14 h-10 flex-shrink-0 rounded overflow-hidden bg-muted">
                  <img src={image.image_url} alt={image.alt_text} className="w-full h-full object-cover" />
                </div>
                <span className="text-xs text-muted-foreground flex-1 truncate">{image.alt_text}</span>
                <div className="flex gap-1">
                  <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => reorder(index, -1)} disabled={index === 0}>
                    <ArrowUp className="h-3 w-3" />
                  </Button>
                  <Button size="icon" variant="ghost" className="h-7 w-7" onClick={() => reorder(index, 1)} disabled={index === images.length - 1}>
                    <ArrowDown className="h-3 w-3" />
                  </Button>
                  <Button size="icon" variant="destructive" className="h-7 w-7" onClick={() => handleDelete(image.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ServiceImageManager;

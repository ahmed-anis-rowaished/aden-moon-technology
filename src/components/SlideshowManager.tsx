import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, ArrowUp, ArrowDown, Image as ImageIcon, GripVertical } from "lucide-react";
import { getSlideshowImages, saveSlideshowImages, type SlideshowImage } from "./ProductsSlideshow";

const SlideshowManager = () => {
  const { toast } = useToast();
  const [images, setImages] = useState<SlideshowImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setImages(getSlideshowImages());
  }, []);

  const save = (updated: SlideshowImage[]) => {
    const reordered = updated.map((img, i) => ({ ...img, order: i }));
    setImages(reordered);
    saveSlideshowImages(reordered);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;

      // Check file size (max 2MB for localStorage)
      if (file.size > 2 * 1024 * 1024) {
        toast({
          title: "حجم كبير",
          description: `الصورة ${file.name} أكبر من 2MB. يرجى ضغط الصورة أولاً.`,
          variant: "destructive"
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        const newImage: SlideshowImage = {
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
          src: event.target?.result as string,
          order: images.length
        };
        const updated = [...images, newImage];
        save(updated);
        toast({ title: "تمت الإضافة", description: "تم إضافة الصورة بنجاح" });
      };
      reader.readAsDataURL(file);
    });

    // Reset input
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleDelete = (id: string) => {
    const updated = images.filter((img) => img.id !== id);
    save(updated);
    toast({ title: "تم الحذف", description: "تم حذف الصورة" });
  };

  const moveUp = (index: number) => {
    if (index === 0) return;
    const updated = [...images];
    [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
    save(updated);
  };

  const moveDown = (index: number) => {
    if (index === images.length - 1) return;
    const updated = [...images];
    [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
    save(updated);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-right">
          <ImageIcon className="h-5 w-5" />
          إدارة سلايد شو المنتجات
        </CardTitle>
        <p className="text-sm text-muted-foreground text-right">أبعاد الصور المثالية: 850*1600 بكسل (طولي). الحد الأقصى:8MB لكل صورة.

        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Upload Button */}
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFileUpload} />
          
          <Button
            onClick={() => fileInputRef.current?.click()}
            className="w-full gap-2"
            variant="outline">
            
            <Plus className="h-4 w-4" />
            إضافة صور
          </Button>
        </div>

        {/* Images List */}
        {images.length === 0 ?
        <div className="text-center py-8 text-muted-foreground">
            <ImageIcon className="h-12 w-12 mx-auto mb-2 opacity-50" />
            <p>لا توجد صور بعد</p>
          </div> :

        <div className="space-y-3">
            {images.map((image, index) =>
          <div
            key={image.id}
            className="flex items-center gap-3 p-3 border rounded-lg bg-muted/30">
            
                <GripVertical className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                
                {/* Thumbnail */}
                <div className="w-16 h-20 flex-shrink-0 rounded overflow-hidden bg-muted">
                  <img
                src={image.src}
                alt={`صورة ${index + 1}`}
                className="w-full h-full object-cover" />
              
                </div>

                {/* Order number */}
                <span className="text-sm font-medium text-muted-foreground w-8 text-center">
                  {index + 1}
                </span>

                {/* Actions */}
                <div className="flex gap-1 mr-auto">
                  <Button
                size="sm"
                variant="ghost"
                onClick={() => moveUp(index)}
                disabled={index === 0}>
                
                    <ArrowUp className="h-4 w-4" />
                  </Button>
                  <Button
                size="sm"
                variant="ghost"
                onClick={() => moveDown(index)}
                disabled={index === images.length - 1}>
                
                    <ArrowDown className="h-4 w-4" />
                  </Button>
                  <Button
                size="sm"
                variant="destructive"
                onClick={() => handleDelete(image.id)}>
                
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
          )}
          </div>
        }
      </CardContent>
    </Card>);

};

export default SlideshowManager;
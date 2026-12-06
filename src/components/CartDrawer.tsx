import { useMemo } from "react";
import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";

const WHATSAPP_NUMBER = "967782835999";

const CartDrawer = ({ trigger }: { trigger: React.ReactNode }) => {
  const { toast } = useToast();
  const { items, itemsCount, increment, decrement, removeItem, clear, buildWhatsAppMessage } = useCart();

  const hasItems = items.length > 0;
  const uniqueCount = useMemo(() => items.length, [items.length]);

  const sendWhatsApp = () => {
    if (!hasItems) {
      toast({ title: "السلة فارغة", description: "أضف منتجات أولاً ثم أرسل الطلب." });
      return;
    }
    const message = buildWhatsAppMessage(window.location.origin);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <Sheet>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent side="right" className="w-full sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-right flex items-center justify-between gap-2">
            <span>سلة التسوق</span>
            <span className="text-sm text-muted-foreground">{uniqueCount} منتج</span>
          </SheetTitle>
        </SheetHeader>

        <div className="mt-6 flex flex-col gap-4">
          {!hasItems ? (
            <div className="text-center py-10">
              <ShoppingCart className="h-10 w-10 mx-auto text-muted-foreground mb-3" />
              <p className="text-muted-foreground">السلة فارغة</p>
              <Button asChild className="mt-4">
                <Link to="/products">اذهب للمنتجات</Link>
              </Button>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">إجمالي القطع: {itemsCount}</div>
                <Button variant="outline" size="sm" onClick={clear}>
                  تفريغ السلة
                </Button>
              </div>

              <Separator />

              <div className="flex flex-col gap-3 max-h-[55vh] overflow-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <Link to={`/products/${item.id}`} className="h-14 w-14 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link to={`/products/${item.id}`} className="block text-right font-medium line-clamp-2">
                        {item.name}
                      </Link>
                      <div className="mt-2 flex items-center justify-end gap-2">
                        <Button variant="outline" size="icon" onClick={() => decrement(item.id)} aria-label="decrease">
                          <Minus className="h-4 w-4" />
                        </Button>
                        <div className="min-w-10 text-center font-semibold">{item.qty}</div>
                        <Button variant="outline" size="icon" onClick={() => increment(item.id)} aria-label="increase">
                          <Plus className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} aria-label="remove">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <Button asChild variant="outline">
                  <Link to="/cart">عرض السلة</Link>
                </Button>
                <Button onClick={sendWhatsApp}>إرسال الطلب واتساب</Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CartDrawer;

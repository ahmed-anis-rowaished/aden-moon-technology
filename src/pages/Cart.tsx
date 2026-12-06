import { Link } from "react-router-dom";
import { Minus, Plus, Trash2 } from "lucide-react";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useCart } from "@/hooks/use-cart";

const WHATSAPP_NUMBER = "967782835999";

const CartPage = () => {
  const { toast } = useToast();
  const { items, itemsCount, increment, decrement, removeItem, clear, buildWhatsAppMessage } = useCart();

  const sendWhatsApp = () => {
    if (items.length === 0) {
      toast({ title: "السلة فارغة", description: "أضف منتجات أولاً ثم أرسل الطلب." });
      return;
    }
    const message = buildWhatsAppMessage(window.location.origin);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <Layout>
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="text-right">
            <h1 className="text-3xl font-bold">سلة التسوق</h1>
            <p className="text-muted-foreground mt-2">إجمالي القطع: {itemsCount}</p>
          </div>
          <Button asChild variant="outline">
            <Link to="/products">متابعة التسوق</Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-right">المنتجات</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-muted-foreground">لا توجد منتجات في السلة</p>
                <Button asChild className="mt-4">
                  <Link to="/products">اذهب للمنتجات</Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <Button variant="outline" size="sm" onClick={clear}>
                    تفريغ السلة
                  </Button>
                  <Button onClick={sendWhatsApp}>إرسال الطلب واتساب</Button>
                </div>

                <Separator />

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <Link to={`/products/${item.id}`} className="h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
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
              </>
            )}
          </CardContent>
        </Card>
      </section>
    </Layout>
  );
};

export default CartPage;

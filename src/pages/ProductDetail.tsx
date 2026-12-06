import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ShoppingCart, Shield, Truck, Clock } from "lucide-react";
import Layout from "@/components/Layout";
import { useCart } from "@/hooks/use-cart";
import { useToast } from "@/hooks/use-toast";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  image: string;
  inStock: boolean;
  price: number;
}

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [recommendedProducts, setRecommendedProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadProduct();
  }, [id]);

  const loadProduct = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;

      const transformedProduct = {
        id: data.id,
        name: data.name,
        category: data.category,
        description: data.description || '',
        features: data.features || [],
        image: data.image_url || '/placeholder.svg',
        inStock: data.in_stock,
        price: data.price
      };

      setProduct(transformedProduct);
      await loadRelatedProducts(transformedProduct);
    } catch (error) {
      console.error('Error loading product:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const loadRelatedProducts = async (currentProduct: Product) => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .neq('id', currentProduct.id);

      if (error) throw error;

      const allProducts = data?.map((p: any) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        description: p.description || '',
        features: p.features || [],
        image: p.image_url || '/placeholder.svg',
        inStock: p.in_stock,
        price: p.price
      })) || [];

      // منتجات مشابهة: نفس الفئة
      const similar = allProducts
        .filter(p => p.category === currentProduct.category)
        .slice(0, 4);

      // تحتاج أيضاً: منتجات مكملة (فئات مختلفة ولكن ميزات مشتركة)
      const recommended = allProducts
        .filter(p => {
          if (p.category === currentProduct.category) return false;
          
          // حساب التشابه بناءً على الميزات المشتركة
          const commonFeatures = p.features.filter(f => 
            currentProduct.features.some(cf => 
              cf.toLowerCase().includes(f.toLowerCase()) || 
              f.toLowerCase().includes(cf.toLowerCase())
            )
          );
          
          return commonFeatures.length > 0;
        })
        .sort((a, b) => {
          // ترتيب حسب عدد الميزات المشتركة
          const aCommon = a.features.filter(f => 
            currentProduct.features.some(cf => 
              cf.toLowerCase().includes(f.toLowerCase()) || 
              f.toLowerCase().includes(cf.toLowerCase())
            )
          ).length;
          
          const bCommon = b.features.filter(f => 
            currentProduct.features.some(cf => 
              cf.toLowerCase().includes(f.toLowerCase()) || 
              f.toLowerCase().includes(cf.toLowerCase())
            )
          ).length;
          
          return bCommon - aCommon;
        })
        .slice(0, 4);

      setSimilarProducts(similar);
      setRecommendedProducts(recommended);
    } catch (error) {
      console.error('Error loading related products:', error);
    }
  };

  const ProductCard = ({ product }: { product: Product }) => (
    <Card 
      className="overflow-hidden hover:shadow-tech-glow transition-all duration-300 cursor-pointer"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      <div className="aspect-video bg-muted flex items-center justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <CardHeader className="pb-2">
        <Badge variant="secondary" className="mb-2 w-fit">
          {product.category}
        </Badge>
        <CardTitle className="text-sm text-right line-clamp-2">
          {product.name}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className={`text-xs px-2 py-1 rounded-full w-fit ${
          product.inStock 
            ? 'bg-green-100 text-green-800' 
            : 'bg-red-100 text-red-800'
        }`}>
          {product.inStock ? 'متوفر' : 'غير متوفر'}
        </div>
      </CardContent>
    </Card>
  );

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">جاري تحميل المنتج...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-20 text-center">
          <h2 className="text-2xl font-bold mb-4">المنتج غير موجود</h2>
          <Button onClick={() => navigate('/products')}>
            <ArrowLeft className="ml-2 h-4 w-4" />
            العودة للمنتجات
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/products')}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          العودة للمنتجات
        </Button>
      </div>

      {/* Product Details */}
      <section className="container mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <Badge variant="secondary" className="mb-3">
                {product.category}
              </Badge>
              <h1 className="text-4xl font-bold text-right mb-4">
                {product.name}
              </h1>
              <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                product.inStock 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-red-100 text-red-800'
              }`}>
                {product.inStock ? 'متوفر في المخزون' : 'غير متوفر حالياً'}
              </div>
            </div>

            <p className="text-lg text-muted-foreground text-right leading-relaxed">
              {product.description}
            </p>

            {/* Features */}
            <div className="space-y-3">
              <h3 className="text-xl font-semibold text-right">المميزات الرئيسية:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {product.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-3 bg-muted/50 rounded-lg"
                  >
                    <Shield className="h-4 w-4 text-primary flex-shrink-0" />
                    <span className="text-sm text-right">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6 border-t">
              <div className="flex items-center gap-3 text-right">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Truck className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">توصيل سريع</p>
                  <p className="text-xs text-muted-foreground">خلال 2-3 أيام</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-right">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">ضمان</p>
                  <p className="text-xs text-muted-foreground">حسب الشركة المصنعة</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-right">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">دعم فني</p>
                  <p className="text-xs text-muted-foreground">24/7</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                size="lg"
                className="w-full text-lg py-6"
                disabled={!product.inStock}
                onClick={() => {
                  if (product.inStock) {
                    const message = `مرحباً، أرغب في طلب المنتج: ${product.name}`;
                    window.open(
                      `https://wa.me/967782835999?text=${encodeURIComponent(message)}`,
                      "_blank"
                    );
                  }
                }}
              >
                <ShoppingCart className="mr-2 h-5 w-5" />
                {product.inStock ? "طلب المنتج الآن" : "غير متوفر"}
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="w-full text-lg py-6"
                disabled={!product.inStock}
                onClick={() => {
                  if (!product.inStock) return;
                  addItem({
                    id: product.id,
                    name: product.name,
                    image: product.image,
                    inStock: product.inStock,
                    qty: 1,
                  });
                  toast({ title: "تمت الإضافة للسلة", description: product.name });
                }}
              >
                إضافة للسلة
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Similar Products */}
      {similarProducts.length > 0 && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-right mb-8">منتجات مشابهة</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {similarProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recommended Products */}
      {recommendedProducts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-right mb-8">قد تحتاج أيضاً</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {recommendedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetail;

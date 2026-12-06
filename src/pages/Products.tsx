import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, ShoppingCart, Filter } from "lucide-react";
import Layout from "@/components/Layout";
import ProductsSlideshow from "@/components/ProductsSlideshow";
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
}

const Products = () => {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("الجميع");
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      // Transform database products to match our Product interface
      const transformedProducts = data?.map((p: any) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        description: p.description || '',
        features: p.features || [],
        image: p.image_url || '/placeholder.svg',
        inStock: p.in_stock
      })) || [];

      setProducts(transformedProducts);
    } catch (error) {
      console.error('Error loading products:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const categories = ["الجميع", "أنظمة المراقبة", "أجهزة الشبكات", "أنظمة الأمان", "أجهزة الخوادم", "أنظمة الإندار", "الأنظمة الصوتية", "مفاتيح التنشيط"];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "الجميع" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <Layout>
      {/* Slideshow */}
      <ProductsSlideshow />

      {/* Hero Section */}
      <section className="bg-tech-gradient text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">منتجاتنا</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            اكتشف مجموعتنا الواسعة من المنتجات التقنية والأمنية عالية الجودة
          </p>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-6 bg-background/95 backdrop-blur-sm border-b sticky top-0 z-10 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col gap-4">
            {/* Search Bar */}
            <div className="flex gap-3 items-center">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input
                  placeholder="ابحث عن المنتجات، الفئات، المميزات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-12 pr-4 h-12 text-right text-base border-2 focus:border-primary transition-colors"
                />
              </div>
              <Button
                variant="outline"
                size="lg"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2 h-12 px-6"
              >
                <Filter className="h-5 w-5" />
                <span className="hidden sm:inline">الفلاتر</span>
              </Button>
            </div>

            {/* Category Filter - Collapsible */}
            <div className={`transition-all duration-300 ${showFilters ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
              <div className="bg-muted/50 rounded-lg p-4">
                <h3 className="text-sm font-semibold mb-3 text-right">التصنيفات</h3>
                <div className="flex gap-2 flex-wrap">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="text-sm transition-all"
                    >
                      {category}
                      {selectedCategory === category && (
                        <span className="mr-2 text-xs">✓</span>
                      )}
                    </Button>
                  ))}
                </div>
              </div>
            </div>

            {/* Active Filters Summary */}
            {(selectedCategory !== "الجميع" || searchTerm) && (
              <div className="flex gap-2 items-center text-sm text-right">
                <span className="text-muted-foreground">عوامل التصفية النشطة:</span>
                {selectedCategory !== "الجميع" && (
                  <Badge variant="secondary" className="gap-1">
                    {selectedCategory}
                    <button
                      onClick={() => setSelectedCategory("الجميع")}
                      className="mr-1 hover:text-destructive"
                    >
                      ✕
                    </button>
                  </Badge>
                )}
                {searchTerm && (
                  <Badge variant="secondary" className="gap-1">
                    بحث: {searchTerm}
                    <button
                      onClick={() => setSearchTerm("")}
                      className="mr-1 hover:text-destructive"
                    >
                      ✕
                    </button>
                  </Badge>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">جاري تحميل المنتجات...</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <Card 
                    key={product.id} 
                    className="overflow-hidden hover:shadow-tech-glow transition-all duration-300 cursor-pointer group"
                    onClick={() => navigate(`/products/${product.id}`)}
                  >
                    <div className="aspect-video bg-muted flex items-center justify-center overflow-hidden">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    
                    <CardHeader className="pb-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <Badge variant="secondary" className="mb-2">
                            {product.category}
                          </Badge>
                          <CardTitle className="text-lg text-right line-clamp-2">
                            {product.name}
                          </CardTitle>
                        </div>
                        <div className={`text-xs px-2 py-1 rounded-full ${
                          product.inStock 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {product.inStock ? 'متوفر' : 'غير متوفر'}
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent className="space-y-4">
                      <p className="text-sm text-muted-foreground text-right line-clamp-2">
                        {product.description}
                      </p>

                      {/* Features */}
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm text-right">المميزات:</h4>
                        <div className="flex flex-wrap gap-1">
                          {product.features.slice(0, 3).map((feature, idx) => (
                            <Badge key={idx} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                          {product.features.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{product.features.length - 3}
                            </Badge>
                          )}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <Button
                          className="w-full"
                          disabled={!product.inStock}
                          variant={product.inStock ? "default" : "secondary"}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (product.inStock) {
                              const message = `مرحباً، أرغب في طلب المنتج: ${product.name}`;
                              window.open(
                                `https://wa.me/967782835999?text=${encodeURIComponent(message)}`,
                                "_blank"
                              );
                            }
                          }}
                        >
                          <ShoppingCart className="mr-2 h-4 w-4" />
                          {product.inStock ? "طلب المنتج" : "غير متوفر"}
                        </Button>

                        <Button
                          className="w-full"
                          variant="outline"
                          disabled={!product.inStock}
                          onClick={(e) => {
                            e.stopPropagation();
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
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* No Results */}
              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">
                    {products.length === 0 
                      ? "لا توجد منتجات حالياً"
                      : "لم يتم العثور على منتجات تطابق بحثك"
                    }
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-tech-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            لم تجد ما تبحث عنه؟
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            تواصل معنا للحصول على منتجات مخصصة تلبي احتياجاتك الخاصة
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white px-8 py-3"
          >
            <a href="/contact">تواصل معنا</a>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
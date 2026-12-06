import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Package,
  Image as ImageIcon,
  Upload,
  Download,
  Loader2,
  LogOut,
  LayoutDashboard,
  SlidersHorizontal,
  Camera,
  Search,
  Filter,
  Copy,
  CheckCircle2,
} from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import Layout from "@/components/Layout";
import SlideshowManager from "@/components/SlideshowManager";
import ServiceImageManager from "@/components/ServiceImageManager";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  features: string[];
  inStock: boolean;
  image: string;
}

const ProductAdmin = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("all");
  const [duplicates, setDuplicates] = useState<Product[][]>([]);
  const [selectedDuplicates, setSelectedDuplicates] = useState<Set<string>>(new Set());
  const [isCheckingDuplicates, setIsCheckingDuplicates] = useState(false);
  const [duplicateCheckDone, setDuplicateCheckDone] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const jsonInputRef = useRef<HTMLInputElement>(null);
  const jsonReplaceInputRef = useRef<HTMLInputElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    description: "",
    features: "",
    inStock: true,
    image: ""
  });

  const categories = ["أنظمة المراقبة", "أجهزة الشبكات", "أنظمة الأمان", "أجهزة الخوادم", "أنظمة الإندار", "الأنظمة الصوتية", "مفاتيح التنشيط"];

  useEffect(() => {
    checkAdminAccess();
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const transformedProducts = data?.map((p: any) => ({
        id: p.id,
        name: p.name,
        category: p.category,
        description: p.description || '',
        features: p.features || [],
        inStock: p.in_stock,
        image: p.image_url || '/placeholder.svg'
      })) || [];

      setProducts(transformedProducts);
    } catch (error) {
      console.error('Error loading products:', error);
      toast({ title: "خطأ", description: "فشل تحميل المنتجات", variant: "destructive" });
    }
  };

  const checkAdminAccess = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) { navigate("/admin-login"); return; }

      const { data: hasAdmin, error: roleError } = await supabase
        .rpc('has_role', { _user_id: session.user.id, _role: 'admin' });

      if (roleError || hasAdmin !== true) {
        toast({ title: "غير مصرح", description: "ليس لديك صلاحية الوصول إلى هذه الصفحة", variant: "destructive" });
        navigate("/");
        return;
      }
      setIsAdmin(true);
    } catch (error) {
      console.error("Error checking admin access:", error);
      navigate("/admin-login");
    } finally {
      setIsLoading(false);
    }
  };

  const checkDuplicates = () => {
    setIsCheckingDuplicates(true);
    setSelectedDuplicates(new Set());
    
    const groups: Record<string, Product[]> = {};
    products.forEach(p => {
      const key = p.name.trim().toLowerCase();
      if (!groups[key]) groups[key] = [];
      groups[key].push(p);
    });
    
    const dupes = Object.values(groups).filter(g => g.length > 1);
    setDuplicates(dupes);
    setDuplicateCheckDone(true);
    setIsCheckingDuplicates(false);
    
    if (dupes.length === 0) {
      toast({ title: "لا توجد تكرارات", description: "جميع المنتجات فريدة ولا يوجد تكرار" });
    } else {
      const totalDupes = dupes.reduce((sum, g) => sum + g.length, 0);
      toast({ title: "تم العثور على تكرارات", description: `${dupes.length} مجموعة متكررة (${totalDupes} منتج)` });
    }
  };

  const toggleDuplicateSelection = (id: string) => {
    setSelectedDuplicates(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const deleteSelectedDuplicates = async () => {
    if (selectedDuplicates.size === 0) {
      toast({ title: "تنبيه", description: "يرجى تحديد المنتجات المراد حذفها", variant: "destructive" });
      return;
    }
    if (!window.confirm(`هل أنت متأكد من حذف ${selectedDuplicates.size} منتج؟`)) return;
    
    try {
      const ids = Array.from(selectedDuplicates);
      const { error } = await supabase.from('products').delete().in('id', ids);
      if (error) throw error;
      toast({ title: "تم الحذف", description: `تم حذف ${ids.length} منتج مكرر بنجاح` });
      setSelectedDuplicates(new Set());
      setDuplicates([]);
      setDuplicateCheckDone(false);
      await loadProducts();
    } catch (error: any) {
      toast({ title: "خطأ", description: error.message || "فشل حذف المنتجات", variant: "destructive" });
    }
  };

  const handleExportJSON = () => {
    const exportData = products.map(({ id, ...rest }) => rest);
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `products-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({ title: "تم التصدير", description: `تم تصدير ${products.length} منتج بنجاح` });
  };

  const processImport = async (file: File, mode: 'add' | 'replace') => {
    try {
      setIsImporting(true);
      const text = await file.text();
      const importedProducts = JSON.parse(text);
      if (!Array.isArray(importedProducts)) throw new Error("الملف لا يحتوي على مصفوفة منتجات");

      const productsToInsert = importedProducts.map((p: any) => ({
        name: p.name, category: p.category, description: p.description || '',
        features: p.features || [], in_stock: p.inStock ?? p.in_stock ?? true,
        image_url: p.image || p.image_url || '/placeholder.svg', price: p.price ?? 0,
      }));

      if (mode === 'replace') {
        const { error: deleteError } = await supabase.from('products').delete().neq('id', '00000000-0000-0000-0000-000000000000');
        if (deleteError) throw deleteError;
      }

      const { error } = await supabase.from('products').insert(productsToInsert);
      if (error) throw error;

      const action = mode === 'replace' ? 'تم استبدال جميع المنتجات بـ' : 'تم إضافة';
      toast({ title: "تم الاستيراد", description: `${action} ${productsToInsert.length} منتج بنجاح` });
      await loadProducts();
    } catch (error: any) {
      toast({ title: "خطأ في الاستيراد", description: error.message || "فشل استيراد الملف", variant: "destructive" });
    } finally {
      setIsImporting(false);
      if (jsonInputRef.current) jsonInputRef.current.value = "";
      if (jsonReplaceInputRef.current) jsonReplaceInputRef.current.value = "";
    }
  };

  const handleImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await processImport(file, 'add');
  };

  const handleReplaceImportJSON = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!window.confirm("⚠️ سيتم حذف جميع المنتجات الحالية واستبدالها بمحتوى الملف. هل أنت متأكد؟")) {
      if (jsonReplaceInputRef.current) jsonReplaceInputRef.current.value = "";
      return;
    }
    await processImport(file, 'replace');
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: "تم تسجيل الخروج", description: "تم تسجيل الخروج بنجاح" });
    navigate("/admin-login");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}.${fileExt}`;
    const { error: uploadError } = await supabase.storage.from('product-images').upload(fileName, file);
    if (uploadError) throw uploadError;
    const { data: { publicUrl } } = supabase.storage.from('product-images').getPublicUrl(fileName);
    return publicUrl;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category || !formData.description) {
      toast({ title: "خطأ", description: "يرجى ملء جميع الحقول المطلوبة", variant: "destructive" });
      return;
    }
    try {
      setIsUploading(true);
      let imageUrl = formData.image || "/placeholder.svg";
      if (imageFile) imageUrl = await uploadImage(imageFile);

      const productData = {
        name: formData.name, category: formData.category, description: formData.description,
        features: formData.features.split(',').map(f => f.trim()).filter(f => f),
        in_stock: formData.inStock, image_url: imageUrl, price: 0
      };

      if (editingProduct) {
        const { error } = await supabase.from('products').update(productData).eq('id', editingProduct.id);
        if (error) throw error;
        toast({ title: "تم التحديث", description: "تم تحديث المنتج بنجاح" });
      } else {
        const { error } = await supabase.from('products').insert([productData]);
        if (error) throw error;
        toast({ title: "تم الإضافة", description: "تم إضافة المنتج بنجاح" });
      }
      resetForm();
      await loadProducts();
    } catch (error: any) {
      toast({ title: "خطأ", description: error.message || "فشل حفظ المنتج", variant: "destructive" });
    } finally {
      setIsUploading(false);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name, category: product.category, description: product.description,
      features: product.features.join(', '), inStock: product.inStock, image: product.image
    });
    setIsEditing(true);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("هل أنت متأكد من حذف هذا المنتج؟")) return;
    try {
      const { error } = await supabase.from('products').delete().eq('id', id);
      if (error) throw error;
      toast({ title: "تم الحذف", description: "تم حذف المنتج بنجاح" });
      await loadProducts();
    } catch (error: any) {
      toast({ title: "خطأ", description: error.message || "فشل حذف المنتج", variant: "destructive" });
    }
  };

  const resetForm = () => {
    setFormData({ name: "", category: "", description: "", features: "", inStock: true, image: "" });
    setIsEditing(false);
    setEditingProduct(null);
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = !searchQuery || p.name.includes(searchQuery) || p.description.includes(searchQuery);
    const matchesCategory = filterCategory === "all" || p.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const productsByCategory = categories.reduce((acc, cat) => {
    acc[cat] = products.filter(p => p.category === cat).length;
    return acc;
  }, {} as Record<string, number>);

  if (isLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">جاري التحميل...</p>
          </div>
        </div>
      </Layout>
    );
  }

  if (!isAdmin) return null;

  return (
    <Layout>
      {/* Compact Header */}
      <div className="bg-tech-gradient text-primary-foreground">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary-foreground/10 backdrop-blur-sm">
                <LayoutDashboard className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">لوحة التحكم</h1>
                <p className="text-sm opacity-80">إدارة المحتوى والمنتجات</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button onClick={handleLogout} variant="secondary" size="sm" className="gap-2">
                <LogOut className="h-4 w-4" />
                خروج
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="border-t border-primary-foreground/10">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center gap-6 overflow-x-auto text-sm">
              <div className="flex items-center gap-2 shrink-0">
                <Package className="h-4 w-4 opacity-70" />
                <span className="font-semibold">{products.length}</span>
                <span className="opacity-70">منتج</span>
              </div>
              <div className="h-4 w-px bg-primary-foreground/20" />
              {Object.entries(productsByCategory).filter(([, count]) => count > 0).map(([cat, count]) => (
                <div key={cat} className="flex items-center gap-1.5 shrink-0">
                  <span className="opacity-70">{cat}:</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hidden file inputs */}
      <input ref={jsonInputRef} type="file" accept=".json" className="hidden" onChange={handleImportJSON} />
      <input ref={jsonReplaceInputRef} type="file" accept=".json" className="hidden" onChange={handleReplaceImportJSON} />

      {/* Main Content with Tabs */}
      <div className="container mx-auto px-4 py-6">
        <Tabs defaultValue="products" dir="rtl" className="space-y-6">
          <TabsList className="w-full justify-start bg-muted/50 p-1 h-auto flex-wrap gap-1">
            <TabsTrigger value="products" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Package className="h-4 w-4" />
              المنتجات
            </TabsTrigger>
            <TabsTrigger value="slideshow" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <SlidersHorizontal className="h-4 w-4" />
              سلايد شو المنتجات
            </TabsTrigger>
            <TabsTrigger value="service-images" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Camera className="h-4 w-4" />
              صور الخدمات
            </TabsTrigger>
            <TabsTrigger value="backup" className="gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm">
              <Download className="h-4 w-4" />
              النسخ الاحتياطي
            </TabsTrigger>
          </TabsList>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form */}
              <div className="lg:col-span-1">
                <Card className="sticky top-20 border-2 border-dashed border-primary/20">
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-2 text-right text-lg">
                      <div className={`p-1.5 rounded-md ${isEditing ? 'bg-accent/10 text-accent' : 'bg-primary/10 text-primary'}`}>
                        {isEditing ? <Edit className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </div>
                      {isEditing ? "تعديل المنتج" : "إضافة منتج جديد"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <Label htmlFor="name" className="text-right block mb-1.5 text-xs font-semibold text-muted-foreground uppercase">اسم المنتج *</Label>
                        <Input id="name" name="name" value={formData.name} onChange={handleInputChange} placeholder="اسم المنتج" className="text-right" required />
                      </div>
                      <div>
                        <Label htmlFor="category" className="text-right block mb-1.5 text-xs font-semibold text-muted-foreground uppercase">الفئة *</Label>
                        <Select value={formData.category} onValueChange={(value) => setFormData({...formData, category: value})}>
                          <SelectTrigger className="text-right"><SelectValue placeholder="اختر الفئة" /></SelectTrigger>
                          <SelectContent>
                            {categories.map((category) => (
                              <SelectItem key={category} value={category}>{category}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="description" className="text-right block mb-1.5 text-xs font-semibold text-muted-foreground uppercase">الوصف *</Label>
                        <Textarea id="description" name="description" value={formData.description} onChange={handleInputChange} placeholder="وصف المنتج" className="text-right min-h-[80px]" required />
                      </div>
                      <div>
                        <Label htmlFor="features" className="text-right block mb-1.5 text-xs font-semibold text-muted-foreground uppercase">المميزات (مفصولة بفواصل)</Label>
                        <Input id="features" name="features" value={formData.features} onChange={handleInputChange} placeholder="مثال: دقة 4K, رؤية ليلية" className="text-right" />
                      </div>
                      <div>
                        <Label className="text-right block mb-1.5 text-xs font-semibold text-muted-foreground uppercase">صورة المنتج</Label>
                        <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
                        <Button type="button" variant="outline" className="w-full gap-2" onClick={() => fileInputRef.current?.click()}>
                          <Upload className="h-4 w-4" />
                          {imageFile ? imageFile.name : "اختر صورة"}
                        </Button>
                        {(imagePreview || formData.image) && formData.image !== '/placeholder.svg' && (
                          <div className="mt-2 w-full h-28 rounded-lg overflow-hidden bg-muted">
                            <img src={imagePreview || formData.image} alt="معاينة" className="w-full h-full object-cover" />
                          </div>
                        )}
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <Label htmlFor="inStock" className="text-sm">متوفر في المخزون</Label>
                        <Switch id="inStock" checked={formData.inStock} onCheckedChange={(checked) => setFormData({...formData, inStock: checked})} />
                      </div>
                      <div className="flex gap-2 pt-2">
                        <Button type="submit" className="flex-1 gap-2" disabled={isUploading}>
                          {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                          {isEditing ? "تحديث" : "إضافة"}
                        </Button>
                        {isEditing && (
                          <Button type="button" variant="outline" onClick={resetForm} size="icon">
                            <X className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Products List */}
              <div className="lg:col-span-2 space-y-4">
                {/* Search & Filter */}
                <div className="flex gap-3 flex-wrap">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="بحث في المنتجات..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10 text-right"
                    />
                  </div>
                  <Select value={filterCategory} onValueChange={setFilterCategory}>
                    <SelectTrigger className="w-[180px] text-right">
                      <Filter className="h-4 w-4 ml-2" />
                      <SelectValue placeholder="جميع الفئات" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">جميع الفئات</SelectItem>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <p className="text-sm text-muted-foreground text-right">
                  عرض {filteredProducts.length} من {products.length} منتج
                </p>

                {filteredProducts.length === 0 ? (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-lg text-muted-foreground">لا توجد منتجات</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {filteredProducts.map((product) => (
                      <Card key={product.id} className="overflow-hidden group hover:shadow-md transition-shadow duration-200">
                        <div className="relative">
                          {product.image && product.image !== '/placeholder.svg' ? (
                            <div className="h-36 bg-muted">
                              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            </div>
                          ) : (
                            <div className="h-36 bg-muted flex items-center justify-center">
                              <ImageIcon className="h-10 w-10 text-muted-foreground/40" />
                            </div>
                          )}
                          <div className="absolute top-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button size="icon" variant="secondary" className="h-8 w-8 shadow-sm" onClick={() => handleEdit(product)}>
                              <Edit className="h-3.5 w-3.5" />
                            </Button>
                            <Button size="icon" variant="destructive" className="h-8 w-8 shadow-sm" onClick={() => handleDelete(product.id)}>
                              <Trash2 className="h-3.5 w-3.5" />
                            </Button>
                          </div>
                          <Badge className="absolute top-2 right-2 text-[10px]" variant={product.inStock ? "default" : "secondary"}>
                            {product.inStock ? "متوفر" : "غير متوفر"}
                          </Badge>
                        </div>
                        <CardContent className="p-3 text-right">
                          <Badge variant="outline" className="text-[10px] mb-1.5">{product.category}</Badge>
                          <h3 className="font-semibold text-sm leading-tight mb-1 line-clamp-1">{product.name}</h3>
                          <p className="text-xs text-muted-foreground line-clamp-2">{product.description}</p>
                          {product.features.length > 0 && (
                            <div className="flex gap-1 flex-wrap mt-2">
                              {product.features.slice(0, 2).map((f, idx) => (
                                <Badge key={idx} variant="outline" className="text-[9px] px-1.5 py-0">{f}</Badge>
                              ))}
                              {product.features.length > 2 && (
                                <Badge variant="outline" className="text-[9px] px-1.5 py-0">+{product.features.length - 2}</Badge>
                              )}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          {/* Slideshow Tab */}
          <TabsContent value="slideshow">
            <div className="max-w-2xl mx-auto">
              <SlideshowManager />
            </div>
          </TabsContent>

          {/* Service Images Tab */}
          <TabsContent value="service-images">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <ServiceImageManager serviceKey="security" />
              <ServiceImageManager serviceKey="audio" />
              <ServiceImageManager serviceKey="business" />
              <ServiceImageManager serviceKey="networks" />
              <ServiceImageManager serviceKey="technical" />
            </div>
          </TabsContent>

          {/* Backup Tab */}
          <TabsContent value="backup">
            <div className="max-w-xl mx-auto space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-right">
                    <Download className="h-5 w-5 text-primary" />
                    تصدير المنتجات
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-right mb-4">
                    تصدير جميع المنتجات ({products.length} منتج) كملف JSON للنسخ الاحتياطي.
                  </p>
                  <Button onClick={handleExportJSON} className="w-full gap-2" disabled={products.length === 0}>
                    <Download className="h-4 w-4" />
                    تصدير JSON
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-right">
                    <Upload className="h-5 w-5 text-primary" />
                    استيراد المنتجات (إضافة)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-right mb-4">
                    إضافة منتجات جديدة من ملف JSON بدون حذف المنتجات الحالية.
                  </p>
                  <Button onClick={() => jsonInputRef.current?.click()} variant="outline" className="w-full gap-2" disabled={isImporting}>
                    {isImporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                    اختر ملف JSON (إضافة)
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-destructive/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-right text-destructive">
                    <Upload className="h-5 w-5" />
                    استيراد واستبدال
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground text-right mb-4">
                    ⚠️ سيتم حذف جميع المنتجات الحالية واستبدالها بمحتوى الملف.
                  </p>
                  <Button onClick={() => jsonReplaceInputRef.current?.click()} variant="destructive" className="w-full gap-2" disabled={isImporting}>
                    {isImporting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                    اختر ملف JSON (استبدال)
                  </Button>
                </CardContent>
              </Card>

              {/* Duplicate Detection */}
              <Card className="border-accent/30">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-right">
                    <Copy className="h-5 w-5 text-accent" />
                    فحص التكرار
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground text-right">
                    فحص المنتجات المتكررة بناءً على الاسم وعرض النتائج لحذفها أو تعديلها.
                  </p>
                  <Button onClick={checkDuplicates} variant="outline" className="w-full gap-2" disabled={isCheckingDuplicates || products.length === 0}>
                    {isCheckingDuplicates ? <Loader2 className="h-4 w-4 animate-spin" /> : <Search className="h-4 w-4" />}
                    فحص التكرار ({products.length} منتج)
                  </Button>

                  {duplicateCheckDone && duplicates.length === 0 && (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-primary/10 text-primary text-sm text-right">
                      <CheckCircle2 className="h-5 w-5 shrink-0" />
                      لا توجد منتجات متكررة - جميع المنتجات فريدة.
                    </div>
                  )}

                  {duplicates.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <Button
                          onClick={deleteSelectedDuplicates}
                          variant="destructive"
                          size="sm"
                          className="gap-2"
                          disabled={selectedDuplicates.size === 0}
                        >
                          <Trash2 className="h-4 w-4" />
                          حذف المحدد ({selectedDuplicates.size})
                        </Button>
                        <span className="text-sm text-muted-foreground">
                          {duplicates.length} مجموعة متكررة
                        </span>
                      </div>

                      {duplicates.map((group, gi) => (
                        <div key={gi} className="border rounded-lg overflow-hidden">
                          <div className="bg-muted/50 px-3 py-2 text-right text-sm font-semibold border-b">
                            "{group[0].name}" — {group.length} نسخ
                          </div>
                          {group.map((p) => (
                            <div key={p.id} className="flex items-center gap-3 px-3 py-2 border-b last:border-b-0 hover:bg-muted/30">
                              <Checkbox
                                checked={selectedDuplicates.has(p.id)}
                                onCheckedChange={() => toggleDuplicateSelection(p.id)}
                              />
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-10 w-10 rounded object-cover shrink-0"
                              />
                              <div className="flex-1 text-right min-w-0">
                                <p className="text-sm font-medium truncate">{p.name}</p>
                                <p className="text-xs text-muted-foreground">{p.category}</p>
                              </div>
                              <div className="flex gap-1 shrink-0">
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8"
                                  onClick={() => {
                                    handleEdit(p);
                                    // Switch to products tab
                                    const productsTab = document.querySelector('[data-state][value="products"]') as HTMLElement;
                                    productsTab?.click();
                                  }}
                                >
                                  <Edit className="h-3.5 w-3.5" />
                                </Button>
                                <Button
                                  size="icon"
                                  variant="ghost"
                                  className="h-8 w-8 text-destructive hover:text-destructive"
                                  onClick={() => {
                                    handleDelete(p.id);
                                    setDuplicates([]);
                                    setDuplicateCheckDone(false);
                                  }}
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                              </div>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default ProductAdmin;

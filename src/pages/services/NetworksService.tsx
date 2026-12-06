import Layout from "@/components/Layout";
import ImageCarousel from "@/components/ImageCarousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Network, Wifi, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceImages } from "@/hooks/use-service-images";
import networks1 from "@/assets/services/networks-1.jpg";
import networks2 from "@/assets/services/networks-2.jpg";
import networksMain from "@/assets/networks.jpg";

const NetworksService = () => {
  const fallbackImages = [
    { src: networks1, alt: "بنية تحتية للشبكات" },
    { src: networks2, alt: "شبكات لاسلكية" },
    { src: networksMain, alt: "أنظمة الشبكات" },
  ];
  const images = useServiceImages("networks", fallbackImages);

  const features = [
    { title: "تصميم البنية التحتية للشبكات", description: "تصميم شبكات احترافية تلبي احتياجات المؤسسات من حيث الأداء والأمان والتوسع المستقبلي" },
    { title: "تركيب وتكوين أجهزة الشبكات", description: "تركيب وبرمجة أجهزة التوجيه والتبديل ونقاط الوصول بأعلى المعايير التقنية" },
    { title: "شبكات الألياف البصرية", description: "تمديد وتركيب كابلات الألياف البصرية للحصول على سرعات نقل بيانات فائقة" },
    { title: "الشبكات اللاسلكية المتقدمة", description: "تصميم وتنفيذ شبكات WiFi متقدمة تغطي جميع المساحات بكفاءة عالية" },
    { title: "صيانة وتطوير الشبكات", description: "خدمات صيانة دورية وتطوير مستمر لضمان أداء الشبكة بأعلى كفاءة" },
  ];

  const benefits = [
    "سرعات نقل بيانات فائقة",
    "أمان وحماية متقدمة",
    "قابلية التوسع المستقبلي",
    "دعم فني على مدار الساعة",
    "أجهزة من أفضل العلامات التجارية العالمية",
    "ضمان شامل على جميع الأعمال",
  ];

  return (
    <Layout>
      <ImageCarousel images={images} />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-tech-gradient">
              <Network className="h-8 w-8 text-white" />
            </div>
            <div className="p-3 rounded-lg bg-accent/10">
              <Wifi className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">أنظمة الشبكات</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl text-right mb-12">
            نقدم حلول شبكات متكاملة تشمل التصميم والتركيب والصيانة، باستخدام أحدث التقنيات وأفضل المعدات العالمية لضمان أداء موثوق وآمن لشبكاتكم.
          </p>

          <h2 className="text-2xl font-bold mb-8 text-right">خدماتنا في مجال الشبكات</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-tech transition-all duration-300">
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold mb-3 text-right">{feature.title}</h3>
                  <p className="text-muted-foreground text-right">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <h2 className="text-2xl font-bold mb-8 text-right">لماذا تختارنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-muted/30">
                <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="font-medium">{benefit}</span>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white px-8">
              <Link to="/contact">احصل على استشارة مجانية</Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NetworksService;

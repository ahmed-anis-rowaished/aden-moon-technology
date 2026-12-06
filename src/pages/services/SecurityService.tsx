import Layout from "@/components/Layout";
import ImageCarousel from "@/components/ImageCarousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Shield, Camera, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceImages } from "@/hooks/use-service-images";
import security1 from "@/assets/services/security-1.jpg";
import security2 from "@/assets/services/security-2.jpg";
import securityMain from "@/assets/security-systems.jpg";

const SecurityService = () => {
  const fallbackImages = [
    { src: security1, alt: "أنظمة مراقبة" },
    { src: security2, alt: "أنظمة تحكم بالدخول" },
    { src: securityMain, alt: "أنظمة أمنية" },
  ];
  const images = useServiceImages("security", fallbackImages);

  const features = [
    { title: "أنظمة كاميرات المراقبة", description: "تركيب كاميرات مراقبة عالية الدقة مع إمكانية المراقبة عن بُعد عبر الهاتف والكمبيوتر" },
    { title: "أنظمة التحكم بالدخول", description: "أنظمة بصمة وبطاقات ذكية وأقفال إلكترونية للتحكم الكامل في الوصول للمباني" },
    { title: "أنظمة الإنذار المبكر", description: "أنظمة إنذار متطورة تعمل على اكتشاف أي تهديد أمني وإرسال تنبيهات فورية" },
    { title: "أنظمة الحماية من الحريق", description: "أنظمة كشف وإطفاء الحرائق المتكاملة لحماية الممتلكات والأرواح" },
    { title: "أنظمة الأمان المنزلية والتجارية", description: "حلول أمنية شاملة مصممة خصيصاً للمنازل والمحلات التجارية والمؤسسات" },
  ];

  const benefits = [
    "كاميرات بدقة 4K و 8K",
    "مراقبة على مدار الساعة",
    "تسجيل وتخزين طويل المدى",
    "تنبيهات ذكية فورية",
    "صيانة دورية مجانية",
    "ضمان شامل على الأجهزة",
  ];

  return (
    <Layout>
      <ImageCarousel images={images} />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-tech-gradient">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <div className="p-3 rounded-lg bg-accent/10">
              <Camera className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">الأنظمة الأمنية</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl text-right mb-12">
            نوفر حلول أمنية متكاملة ومتطورة تشمل كاميرات المراقبة وأنظمة التحكم بالدخول والإنذار، لحماية ممتلكاتكم وضمان سلامتكم.
          </p>

          <h2 className="text-2xl font-bold mb-8 text-right">خدماتنا الأمنية</h2>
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

export default SecurityService;

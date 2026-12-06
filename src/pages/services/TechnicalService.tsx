import Layout from "@/components/Layout";
import ImageCarousel from "@/components/ImageCarousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Server, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceImages } from "@/hooks/use-service-images";
import technical1 from "@/assets/services/technical-1.jpg";
import technical2 from "@/assets/services/technical-2.jpg";

const TechnicalService = () => {
  const fallbackImages = [
    { src: technical1, alt: "أنظمة تقنية" },
    { src: technical2, alt: "حلول سحابية" },
  ];
  const images = useServiceImages("technical", fallbackImages);

  const features = [
    { title: "أنظمة إدارة المباني الذكية", description: "أنظمة متقدمة للتحكم في الإضاءة والتكييف والأمان وإدارة الطاقة بشكل آلي" },
    { title: "أنظمة التشغيل الآلي", description: "حلول أتمتة متكاملة لتحسين كفاءة العمليات وتقليل التكاليف التشغيلية" },
    { title: "حلول إنترنت الأشياء (IoT)", description: "ربط الأجهزة والمستشعرات لجمع البيانات وتحليلها واتخاذ قرارات ذكية" },
    { title: "أنظمة المراقبة والتحكم", description: "أنظمة SCADA ومراقبة مركزية للتحكم في جميع الأنظمة من نقطة واحدة" },
    { title: "الحلول السحابية", description: "خدمات الحوسبة السحابية لتخزين البيانات وتشغيل التطبيقات بأمان وكفاءة" },
  ];

  const benefits = [
    "تقليل التكاليف التشغيلية",
    "كفاءة طاقة عالية",
    "تحكم مركزي شامل",
    "تحديثات تلقائية مستمرة",
    "حلول قابلة للتخصيص",
    "دعم فني متخصص",
  ];

  return (
    <Layout>
      <ImageCarousel images={images} />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-tech-gradient">
              <Settings className="h-8 w-8 text-white" />
            </div>
            <div className="p-3 rounded-lg bg-accent/10">
              <Server className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">الأنظمة التقنية</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl text-right mb-12">
            نقدم حلول تقنية شاملة تشمل أنظمة المباني الذكية والأتمتة وإنترنت الأشياء والحلول السحابية لتحسين كفاءة عملياتكم.
          </p>

          <h2 className="text-2xl font-bold mb-8 text-right">خدماتنا التقنية</h2>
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

export default TechnicalService;

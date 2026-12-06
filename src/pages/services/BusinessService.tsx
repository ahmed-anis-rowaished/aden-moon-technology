import Layout from "@/components/Layout";
import ImageCarousel from "@/components/ImageCarousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Briefcase, Database, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceImages } from "@/hooks/use-service-images";
import business1 from "@/assets/services/business-1.jpg";
import business2 from "@/assets/services/business-2.jpg";
import businessMain from "@/assets/business-solutions.jpg";

const BusinessService = () => {
  const fallbackImages = [
    { src: business1, alt: "حلول أعمال" },
    { src: business2, alt: "أمان سيبراني" },
    { src: businessMain, alt: "حلول تقنية للأعمال" },
  ];
  const images = useServiceImages("business", fallbackImages);

  const features = [
    { title: "أنظمة إدارة قواعد البيانات", description: "تصميم وإدارة قواعد بيانات متقدمة لتخزين وتنظيم بيانات مؤسستكم بكفاءة وأمان" },
    { title: "حلول الأمان السيبراني", description: "حماية شاملة من التهديدات الإلكترونية وهجمات الاختراق وحماية البيانات الحساسة" },
    { title: "أنظمة النسخ الاحتياطي", description: "حلول نسخ احتياطي تلقائية ومشفرة لحماية بياناتكم من الفقدان أو التلف" },
    { title: "حلول التجارة الإلكترونية", description: "تصميم وتطوير متاجر إلكترونية متكاملة مع بوابات دفع آمنة وإدارة المخزون" },
    { title: "أنظمة إدارة المحتوى", description: "أنظمة CMS متقدمة لإدارة محتوى مواقعكم وتطبيقاتكم بسهولة" },
  ];

  const benefits = [
    "حلول مخصصة لكل عميل",
    "أمان سيبراني متقدم",
    "نسخ احتياطي تلقائي",
    "تقارير وتحليلات شاملة",
    "تكامل مع الأنظمة القائمة",
    "دعم فني مستمر",
  ];

  return (
    <Layout>
      <ImageCarousel images={images} />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-tech-gradient">
              <Briefcase className="h-8 w-8 text-white" />
            </div>
            <div className="p-3 rounded-lg bg-accent/10">
              <Database className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">الحلول التقنية لقطاع الأعمال</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl text-right mb-12">
            نقدم حلول تقنية مخصصة للمؤسسات والشركات تشمل إدارة البيانات والأمان السيبراني والتجارة الإلكترونية وأنظمة إدارة المحتوى.
          </p>

          <h2 className="text-2xl font-bold mb-8 text-right">حلولنا لقطاع الأعمال</h2>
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

export default BusinessService;

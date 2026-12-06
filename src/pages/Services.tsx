import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  Network, 
  Shield, 
  Settings, 
  Briefcase, 
  HeadphonesIcon,
  Camera,
  Server,
  Wifi,
  Database,
  Lock,
  Volume2,
  Speaker
} from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";

const Services = () => {
  const mainServices = [
    {
      icon: Network,
      title: "أنظمة الشبكات",
      description: "تصميم وتركيب وصيانة أنظمة الشبكات المحلية والواسعة",
      features: [
        "تصميم البنية التحتية للشبكات",
        "تركيب وتكوين أجهزة الشبكات",
        "شبكات الألياف البصرية",
        "الشبكات اللاسلكية المتقدمة",
        "صيانة وتطوير الشبكات الحالية"
      ],
      icon2: Wifi,
      link: "/services/networks"
    },
    {
      icon: Shield,
      title: "الأنظمة الأمنية",
      description: "حلول الأمان والمراقبة وأنظمة الحماية المتطورة",
      features: [
        "أنظمة كاميرات المراقبة",
        "أنظمة التحكم بالدخول",
        "أنظمة الإنذار المبكر",
        "أنظمة الحماية من الحريق",
        "أنظمة الأمان المنزلية والتجارية"
      ],
      icon2: Camera,
      link: "/services/security"
    },
    {
      icon: Settings,
      title: "الأنظمة التقنية",
      description: "حلول تقنية شاملة وأنظمة إدارة متقدمة",
      features: [
        "أنظمة إدارة المباني الذكية",
        "أنظمة التشغيل الآلي",
        "حلول إنترنت الأشياء (IoT)",
        "أنظمة المراقبة والتحكم",
        "الحلول السحابية"
      ],
      icon2: Server,
      link: "/services/technical"
    },
    {
      icon: Briefcase,
      title: "الحلول التقنية لقطاع الأعمال",
      description: "حلول مخصصة للمؤسسات والشركات",
      features: [
        "أنظمة إدارة قواعد البيانات",
        "حلول الأمان السيبراني",
        "أنظمة النسخ الاحتياطي",
        "حلول التجارة الإلكترونية",
        "أنظمة إدارة المحتوى"
      ],
      icon2: Database,
      link: "/services/business"
    },
    {
      icon: Volume2,
      title: "الأنظمة الصوتية من DSPPA",
      description: "حلول صوتية احترافية متكاملة من DSPPA الرائدة عالمياً",
      features: [
        "أنظمة الإذاعة والنداء العام",
        "أنظمة المؤتمرات والاجتماعات",
        "أنظمة الصوت للمساجد والمدارس",
        "أنظمة الصوت للفنادق والمطاعم",
        "أنظمة الإنذار الصوتي المتكاملة"
      ],
      icon2: Speaker,
      link: "/services/audio"
    }
  ];

  const additionalServices = [
    {
      icon: HeadphonesIcon,
      title: "الدعم الفني",
      description: "دعم فني متخصص على مدار الساعة"
    },
    {
      icon: Lock,
      title: "استشارات الأمان",
      description: "تقييم وتطوير استراتيجيات الأمان"
    },
    {
      icon: Settings,
      title: "الصيانة الدورية",
      description: "برامج صيانة شاملة لجميع الأنظمة"
    }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-tech-gradient text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">خدماتنا</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            نقدم مجموعة شاملة من الخدمات التقنية والأمنية المتطورة لتلبية جميع احتياجاتكم
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">خدماتنا الرئيسية</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              نتخصص في خمسة مجالات رئيسية لتقديم حلول تقنية متكاملة
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className="p-6 shadow-tech hover:shadow-tech-glow transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 rounded-lg bg-tech-gradient">
                      <service.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="p-3 rounded-lg bg-accent/10">
                      <service.icon2 className="h-8 w-8 text-accent" />
                    </div>
                  </div>
                  <CardTitle className="text-xl font-bold text-right">{service.title}</CardTitle>
                  <p className="text-muted-foreground text-right">{service.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-semibold text-right mb-3">المميزات الرئيسية:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-3 text-right">
                          <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button asChild variant="outline" className="w-full mt-4">
                    <Link to={service.link}>عرض التفاصيل</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">الخدمات الإضافية</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              خدمات داعمة لضمان استمرارية وكفاءة جميع أنظمتكم التقنية
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-tech transition-all duration-300">
                <CardContent className="pt-6">
                  <div className="inline-flex p-4 rounded-full bg-accent/10 mb-4">
                    <service.icon className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground text-right">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-tech-gradient text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            بحاجة لاستشارة مجانية؟
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            فريقنا من الخبراء جاهز لتقديم الاستشارة والحلول المناسبة لاحتياجاتكم
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90 text-white px-8 py-3"
          >
            <Link to="/contact">احصل على استشارة مجانية</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
};

export default Services;
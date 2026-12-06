import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, Network, Settings, Phone, Volume2, Briefcase } from "lucide-react";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import heroBg from "@/assets/hero-bg.jpg";
import securitySystems from "@/assets/security-systems.jpg";
import networks from "@/assets/networks.jpg";
import businessSolutions from "@/assets/business-solutions.jpg";

const Index = () => {
  const services = [
    {
      icon: Network,
      title: "أنظمة الشبكات",
      description: "تصميم وتركيب وصيانة أنظمة الشبكات المتقدمة",
      image: networks,
      link: "/services/networks",
    },
    {
      icon: Shield,
      title: "الأنظمة الأمنية",
      description: "حلول الأمان والمراقبة وأنظمة الحماية المتطورة",
      image: securitySystems,
      link: "/services/security",
    },
    {
      icon: Settings,
      title: "الحلول التقنية",
      description: "حلول تقنية متكاملة لقطاع الأعمال والمؤسسات",
      image: businessSolutions,
      link: "/services/technical",
    },
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="relative min-h-[90vh] flex items-center justify-center overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        ></div>
        <div className="absolute inset-0 bg-animated-gradient opacity-30"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <div className="bg-black/20 backdrop-blur-md border border-white/10 rounded-2xl px-8 py-12 md:px-16 md:py-20 shadow-2xl max-w-5xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              <span className="block text-white drop-shadow-lg animate-[fade-in_1s_ease-out,scale-in_0.8s_ease-out]">
                عدن مون تكنولوجي
              </span>
              <span className="block text-2xl md:text-3xl text-accent font-normal mt-2 animate-fade-in-delay animate-[fade-in_1.2s_ease-out,slide-in-right_0.8s_ease-out]">
                Aden Moon Technology
              </span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto animate-fade-in-delay-2 drop-shadow animate-[fade-in_1.5s_ease-out]">
              حلول تقنية متطورة في أنظمة الحماية والأمن والشبكات
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-3">
              <Button
                asChild
                size="lg"
                className="bg-accent hover:bg-accent/90 text-white px-8 py-3 transition-all duration-300 hover:scale-105 hover:shadow-tech-glow"
              >
                <Link to="/services">استكشف خدماتنا</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white/80 bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-primary px-8 py-3 transition-all duration-300 hover:scale-105"
              >
                <Link to="/contact">تواصل معنا</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 bg-background animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-right transition-all duration-500 hover:text-primary">
              نبذة عن الشركة
            </h2>
            <div className="max-w-4xl mx-auto text-right space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                شركة عدن مون تكنولوجي هي شركة رائدة في مجال الحلول التقنية وأنظمة الأمان والشبكات،
                تأسست عام 2018 في مدينة عدن بهدف تقديم أحدث التقنيات والحلول المبتكرة لعملائنا.
              </p>
              <p>
                نحن متخصصون في تقديم حلول شاملة تشمل تصميم وتركيب أنظمة الشبكات، الأنظمة الأمنية،
                وأنظمة المراقبة المتطورة، بالإضافة إلى الحلول التقنية المتكاملة للمؤسسات والشركات.
              </p>
            </div>
          </div>

          {/* Vision, Mission, Goals */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center p-6 shadow-tech transition-all duration-300 hover:shadow-tech-glow hover:-translate-y-2 animate-fade-in">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-4 text-primary transition-all duration-300">رؤيتنا</h3>
                <p className="text-muted-foreground text-right">
                  أن نكون الشركة الرائدة في مجال الحلول التقنية والأمنية في المنطقة،
                  ونساهم في تطوير البنية التحتية التقنية للمؤسسات والشركات.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 shadow-tech transition-all duration-300 hover:shadow-tech-glow hover:-translate-y-2 animate-fade-in-delay">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-4 text-primary transition-all duration-300">رسالتنا</h3>
                <p className="text-muted-foreground text-right">
                  تقديم حلول تقنية مبتكرة وموثوقة تلبي احتياجات عملائنا المتنوعة،
                  مع ضمان أعلى معايير الجودة والأمان في جميع خدماتنا.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center p-6 shadow-tech transition-all duration-300 hover:shadow-tech-glow hover:-translate-y-2 animate-fade-in-delay-2">
              <CardContent className="pt-6">
                <h3 className="text-xl font-bold mb-4 text-primary transition-all duration-300">أهدافنا</h3>
                <p className="text-muted-foreground text-right">
                  تطوير قطاع التكنولوجيا والأمان في اليمن، وبناء شراكات استراتيجية
                  مع أفضل الشركات العالمية لتقديم أحدث التقنيات لعملائنا.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-muted/30 animate-fade-in">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 transition-all duration-500 hover:text-primary">خدماتنا الأساسية</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              نقدم مجموعة شاملة من الخدمات التقنية والأمنية لتلبية جميع احتياجاتكم
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-tech-glow transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-tech-gradient/20"></div>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <service.icon className="h-8 w-8 text-accent" />
                    <h3 className="text-xl font-bold">{service.title}</h3>
                  </div>
                  <p className="text-muted-foreground text-right mb-4">
                    {service.description}
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link to={service.link}>المزيد من التفاصيل</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-tech-gradient text-white relative overflow-hidden animate-fade-in">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fade-in">
            هل تحتاج لحلول تقنية متقدمة؟
          </h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto animate-fade-in-delay">
            تواصل معنا اليوم للحصول على استشارة مجانية وحلول مخصصة لاحتياجاتك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-2">
            <Button
              asChild
              size="lg"
              className="bg-accent hover:bg-accent/90 text-white px-8 py-3 transition-all duration-300 hover:scale-105 hover:shadow-tech-glow"
            >
              <Link to="/contact">
                <Phone className="mr-2 h-5 w-5" />
                تواصل معنا الآن
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
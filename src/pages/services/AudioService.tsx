import Layout from "@/components/Layout";
import ImageCarousel from "@/components/ImageCarousel";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Speaker, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useServiceImages } from "@/hooks/use-service-images";
import audio1 from "@/assets/services/audio-1.jpg";
import audio2 from "@/assets/services/audio-2.jpg";

const AudioService = () => {
  const fallbackImages = [
    { src: audio1, alt: "أنظمة صوتية احترافية" },
    { src: audio2, alt: "أنظمة مؤتمرات صوتية" },
  ];
  const images = useServiceImages("audio", fallbackImages);

  const features = [
    { title: "أنظمة الإذاعة والنداء العام", description: "أنظمة PA احترافية من DSPPA للمباني والمجمعات التجارية والمرافق العامة" },
    { title: "أنظمة المؤتمرات والاجتماعات", description: "حلول صوتية متكاملة لقاعات المؤتمرات مع ميكروفونات ومكبرات صوت احترافية" },
    { title: "أنظمة الصوت للمساجد والمدارس", description: "أنظمة صوتية مصممة خصيصاً للمساجد والمدارس والجامعات بجودة صوت عالية" },
    { title: "أنظمة الصوت للفنادق والمطاعم", description: "حلول صوتية خلفية وأنظمة نداء مخصصة للقطاع الضيافي والترفيهي" },
    { title: "أنظمة الإنذار الصوتي المتكاملة", description: "أنظمة إنذار صوتية متوافقة مع معايير السلامة الدولية للطوارئ والإخلاء" },
  ];

  const benefits = [
    "منتجات DSPPA الأصلية",
    "جودة صوت احترافية",
    "تغطية صوتية شاملة",
    "تكامل مع أنظمة الأمان",
    "تركيب وبرمجة احترافية",
    "ضمان وصيانة شاملة",
  ];

  return (
    <Layout>
      <ImageCarousel images={images} />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-tech-gradient">
              <Volume2 className="h-8 w-8 text-white" />
            </div>
            <div className="p-3 rounded-lg bg-accent/10">
              <Speaker className="h-8 w-8 text-accent" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">الأنظمة الصوتية من DSPPA</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-3xl text-right mb-12">
            وكلاء معتمدون لمنتجات DSPPA الرائدة عالمياً في مجال الأنظمة الصوتية الاحترافية. نقدم حلول صوتية متكاملة للمؤسسات والمرافق بمختلف أنواعها.
          </p>

          <h2 className="text-2xl font-bold mb-8 text-right">حلولنا الصوتية</h2>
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

export default AudioService;

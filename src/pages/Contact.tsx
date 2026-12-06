import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Globe, 
  Clock,
  Send,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from "lucide-react";
import Layout from "@/components/Layout";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "خطأ في الإرسال",
        description: "يرجى ملء جميع الحقول المطلوبة",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the data to your backend
    toast({
      title: "تم إرسال الرسالة بنجاح",
      description: "سنتواصل معكم في أقرب وقت ممكن"
    });

    // Reset form
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: ""
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "واتساب",
      details: "+967 782 835 999",
      link: "https://wa.me/967782835999"
    },
    {
      icon: Mail,
      title: "البريد الإلكتروني",
      details: "info@aden-moon-technology.com",
      link: "mailto:info@aden-moon-technology.com"
    },
    {
      icon: MapPin,
      title: "العنوان",
      details: "اليمن - عدن - شارع الخمسين - بجانب بنك الشمول",
      link: ""
    }
  ];

  const workingHours = [
    { day: "السبت - الخميس", time: "8:00 ص - 6:00 م" },
    { day: "الجمعة", time: "مغلق" }
  ];

  const socialMedia = [
    { icon: Facebook, name: "Facebook", link: "https://www.facebook.com/Aden.Moon.Technology/" },
    { icon: Twitter, name: "Twitter", link: "https://x.com/aden_moon_techn" },
    { icon: Instagram, name: "Instagram", link: "https://www.instagram.com/aden.moon.technology/" },
    { icon: Linkedin, name: "LinkedIn", link: "https://www.linkedin.com/in/aden-moon-technology-5a7726388/" }
  ];

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-tech-gradient text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">تواصل معنا</h1>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            نحن هنا لمساعدتكم وتقديم أفضل الحلول التقنية لاحتياجاتكم
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <Card className="shadow-tech">
                <CardHeader>
                  <CardTitle className="text-2xl text-right">أرسل لنا رسالة</CardTitle>
                  <p className="text-muted-foreground text-right">
                    املأ النموذج أدناه وسنتواصل معكم في أقرب وقت ممكن
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" className="text-right block">
                          الاسم الكامل *
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="اسمك الكامل"
                          className="text-right"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email" className="text-right block">
                          البريد الإلكتروني *
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="example@email.com"
                          className="text-right"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-right block">
                          رقم الهاتف
                        </Label>
                        <Input
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="+967 xxx xxx xxx"
                          className="text-right"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject" className="text-right block">
                          الموضوع
                        </Label>
                        <Input
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          placeholder="موضوع الرسالة"
                          className="text-right"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message" className="text-right block">
                        الرسالة *
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        placeholder="اكتب رسالتك هنا..."
                        className="min-h-32 text-right"
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full bg-tech-gradient hover:opacity-90 text-white"
                      size="lg"
                    >
                      <Send className="mr-2 h-5 w-5" />
                      إرسال الرسالة
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              {/* Contact Details */}
              <Card className="shadow-tech">
                <CardHeader>
                  <CardTitle className="text-xl text-right">معلومات التواصل</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="p-2 rounded-lg bg-accent/10">
                        <info.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div className="flex-1 text-right">
                        <h3 className="font-semibold text-sm text-muted-foreground">
                          {info.title}
                        </h3>
                        {info.link ? (
                          <a 
                            href={info.link}
                            className="text-foreground hover:text-primary transition-colors"
                          >
                            {info.details}
                          </a>
                        ) : (
                          <p className="text-foreground">{info.details}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Working Hours */}
              <Card className="shadow-tech">
                <CardHeader>
                  <CardTitle className="text-xl text-right flex items-center gap-2">
                    <Clock className="h-5 w-5 text-accent" />
                    ساعات العمل
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {workingHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <span className="font-medium">{schedule.time}</span>
                      <span className="text-muted-foreground">{schedule.day}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card className="shadow-tech">
                <CardHeader>
                  <CardTitle className="text-xl text-right">تابعونا على</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-4 justify-center">
                    {socialMedia.map((social, index) => (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-3 rounded-full bg-accent/10 hover:bg-accent hover:text-white transition-all duration-300"
                        aria-label={social.name}
                      >
                        <social.icon className="h-5 w-5" />
                      </a>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">موقعنا</h2>
            <p className="text-lg text-muted-foreground">
              يمكنكم زيارتنا في مكتبنا الرئيسي في عدن
            </p>
          </div>
          
          <Card className="overflow-hidden shadow-tech">
            <div className="aspect-video">
              <iframe
                src="https://maps.google.com/maps?q=12.8699561,44.9684303&z=18&hl=ar&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="موقع عدن مون تكنولوجي"
              />
            </div>
          </Card>
        </div>
      </section>
    </Layout>
  );
};

export default Contact;
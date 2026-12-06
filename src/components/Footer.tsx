import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import logo from "@/assets/logo.png";
import { socialLinks } from "./SocialLinks";

const Footer = () => {

  return (
    <footer className="bg-tech-gradient text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div className="flex flex-col items-end gap-3">
            <div className="flex items-center space-x-2 space-x-reverse">
              <img src={logo} alt="Aden Moon Technology" className="h-8 w-8 rounded-full" />
              <div className="text-right">
                <div className="text-base font-bold">عدن مون تكنولوجي</div>
                <div className="text-xs opacity-90">Aden Moon Technology</div>
              </div>
            </div>
            <p className="text-xs opacity-90 text-right">
              شركة رائدة في مجال الحلول التقنية وأنظمة الأمان والشبكات منذ 2018
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:justify-self-center">
            <h3 className="text-sm font-semibold text-right mb-3">روابط سريعة</h3>
            <div className="space-y-1.5 text-right">
              <Link to="/" className="block text-xs opacity-90 hover:opacity-100 hover:text-accent transition-all">
                الرئيسية
              </Link>
              <Link to="/services" className="block text-xs opacity-90 hover:opacity-100 hover:text-accent transition-all">
                الخدمات
              </Link>
              <Link to="/products" className="block text-xs opacity-90 hover:opacity-100 hover:text-accent transition-all">
                المنتجات
              </Link>
              <Link to="/contact" className="block text-xs opacity-90 hover:opacity-100 hover:text-accent transition-all">
                تواصل معنا
              </Link>
            </div>
          </div>

          {/* Contact & Social */}
          <div className="md:justify-self-end">
            <h3 className="text-sm font-semibold text-right mb-3">تواصل معنا</h3>
            <div className="space-y-2 text-right">
              <div className="flex items-center gap-2 justify-end text-xs opacity-90">
                <span>+967 782835999
</span>
                <Phone className="h-3.5 w-3.5 text-accent" />
              </div>
              <div className="flex items-center gap-2 justify-end text-xs opacity-90">
                <span className="break-all">info@aden-moon-technology.com</span>
                <Mail className="h-3.5 w-3.5 text-accent" />
              </div>
            </div>
            <div className="mt-4">
              <h4 className="text-sm font-semibold text-right mb-2">تابعنا</h4>
              <div className="flex gap-3 justify-end">
                {socialLinks.map((social) => <a
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="opacity-90 hover:opacity-100 hover:text-accent transition-all"
                  aria-label={social.name}>
                  
                    <social.icon className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-6 pt-4">
          <p className="text-xs opacity-90 text-center">© 2026 عدن مون تكنولوجي. جميع الحقوق محفوظة.

          </p>
        </div>
      </div>
    </footer>);

};

export default Footer;
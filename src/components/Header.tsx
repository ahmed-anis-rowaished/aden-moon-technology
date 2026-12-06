import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, ShoppingCart, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";
import CartDrawer from "@/components/CartDrawer";
import { useCart } from "@/hooks/use-cart";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { itemsCount } = useCart();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "الرئيسية", href: "/" },
    { name: "الخدمات", href: "/services" },
    { name: "المنتجات", href: "/products" },
    { name: "تواصل معنا", href: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-tech border-b border-border/50"
          : "bg-white/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <img
                src={logo}
                alt="Aden Moon Technology"
                className="h-10 w-10 transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 rounded-full bg-tech-blue-light/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
            </div>
            <div className="text-right">
              <div className="text-lg font-bold bg-tech-gradient bg-clip-text text-transparent leading-tight">
                عدن مون تكنولوجي
              </div>
              <div className="text-[10px] tracking-wider text-muted-foreground font-medium uppercase">
                Aden Moon Technology
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative text-sm font-medium px-4 py-2 rounded-lg transition-all duration-300 ${
                  isActive(item.href)
                    ? "text-primary-foreground bg-tech-gradient shadow-sm"
                    : "text-foreground hover:text-primary hover:bg-secondary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <CartDrawer
              trigger={
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative hover:bg-secondary transition-colors duration-300"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {itemsCount > 0 && (
                    <span className="absolute -top-1 -left-1 h-5 min-w-5 px-1 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center animate-in zoom-in-50">
                      {itemsCount}
                    </span>
                  )}
                </Button>
              }
            />

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden hover:bg-secondary transition-colors duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className="relative w-5 h-5">
                <X className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${isMenuOpen ? "rotate-0 opacity-100" : "rotate-90 opacity-0"}`} />
                <Menu className={`h-5 w-5 absolute inset-0 transition-all duration-300 ${isMenuOpen ? "-rotate-90 opacity-0" : "rotate-0 opacity-100"}`} />
              </div>
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-3 space-y-1 border-t border-border/50">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                  isActive(item.href)
                    ? "bg-tech-gradient text-primary-foreground shadow-sm"
                    : "text-foreground hover:bg-secondary hover:translate-x-1"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/cart"
              className="block px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 text-foreground hover:bg-secondary hover:translate-x-1"
              onClick={() => setIsMenuOpen(false)}
            >
              السلة ({itemsCount})
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
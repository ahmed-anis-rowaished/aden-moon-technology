import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <div role="note" className="bg-amber-100 px-4 py-2 text-center text-sm font-semibold text-amber-950" dir="rtl">
        نسخة تجريبية لمعرض الأعمال • جميع المنتجات افتراضية ولا تُرسل طلبات حقيقية
      </div>
      <Header />
      <main className="flex-1 animate-fade-in">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
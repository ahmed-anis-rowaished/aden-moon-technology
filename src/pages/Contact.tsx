import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <Layout>
      <section className="container mx-auto max-w-2xl px-4 py-16 text-center" dir="rtl">
        <h1 className="text-3xl font-bold">التواصل في النسخة التجريبية</h1>
        <p className="my-6 text-muted-foreground">إرسال الرسائل والتواصل المباشر غير متاحين في عرض معرض الأعمال.</p>
        <Button asChild><Link to="/products">استعرض المنتجات التجريبية</Link></Button>
      </section>
    </Layout>
  );
}

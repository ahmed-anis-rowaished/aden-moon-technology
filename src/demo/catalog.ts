import networkImage from "@/assets/networks.jpg";
import securityImage from "@/assets/security-systems.jpg";
import serverImage from "@/assets/business-solutions.jpg";

export const demoProducts = [
  { id: "demo-router", name: "موجّه شبكات تجريبي", category: "أجهزة الشبكات", description: "منتج افتراضي لتجربة كتالوج أجهزة الشبكات.", features: ["إدارة الشبكة", "اتصال سلكي"], image: networkImage, inStock: true, price: 0 },
  { id: "demo-switch", name: "مبدّل شبكات تجريبي", category: "أجهزة الشبكات", description: "نموذج افتراضي لربط الأجهزة في مكتب صغير.", features: ["اتصال سلكي", "ثمانية منافذ"], image: networkImage, inStock: true, price: 0 },
  { id: "demo-camera", name: "كاميرا مراقبة تجريبية", category: "أنظمة المراقبة", description: "عنصر افتراضي لعرض تفاصيل المنتج في المعرض.", features: ["اتصال سلكي", "عرض مباشر"], image: securityImage, inStock: true, price: 0 },
  { id: "demo-server", name: "خادم مكتبي تجريبي", category: "أجهزة الخوادم", description: "منتج افتراضي يوضح حالة نفاد المخزون.", features: ["إدارة الشبكة", "نسخ احتياطي"], image: serverImage, inStock: false, price: 0 },
];

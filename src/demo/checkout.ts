import { toast } from "@/hooks/use-toast";

export function showDemoCheckout() {
  toast({
    title: "هذا طلب تجريبي",
    description: "لم يُرسل أي طلب أو رسالة إلى واتساب.",
  });
}

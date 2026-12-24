"use client";
import { MessageCircle } from "lucide-react";
import { useLanguage } from "./language-provider";
export function WhatsappWidget() {
  const { t } = useLanguage();
  return <a href={"https://wa.me/919658476170?text=" + encodeURIComponent(t("Hello Ashutosh, I would like to book a consultation.", "नमस्ते आशुतोष जी, मुझे consultation बुक करना है।"))} target="_blank" rel="noopener noreferrer" className="focus-ring fixed bottom-5 right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-4 font-bold text-[#092b16] shadow-premium transition hover:-translate-y-1" aria-label={t("Book a consultation on WhatsApp", "WhatsApp पर consultation बुक करें")}><MessageCircle className="h-6 w-6" /><span className="hidden sm:inline">{t("Consult on WhatsApp", "WhatsApp पर बात करें")}</span></a>;
}

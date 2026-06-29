import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  return <a href={whatsappUrl()} target="_blank" rel="noreferrer" aria-label="Contactar por WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-2xl bg-[#25D366] text-white shadow-[0_12px_30px_rgba(23,76,56,.25)] transition hover:-translate-y-1"><MessageCircle fill="currentColor" size={24} strokeWidth={1.5} /></a>;
}

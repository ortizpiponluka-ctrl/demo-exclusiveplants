import { Asterisk } from "lucide-react";
import { siteConfig } from "@/site.config";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#inicio" aria-label={`${siteConfig.name}, inicio`} className={`inline-flex items-center gap-2 font-accent text-xl font-bold tracking-[-.06em] ${light ? "text-white" : "text-forest"}`}>
      <span className={`grid size-8 place-items-center rounded-full ${light ? "bg-lime text-forest" : "bg-forest text-lime"}`}><Asterisk size={18} strokeWidth={2.4} /></span>
      <span>{siteConfig.logo.text}<span className="font-medium">{siteConfig.logo.highlight}</span></span>
    </a>
  );
}

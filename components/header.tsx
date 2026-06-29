"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { useBodyLock } from "@/hooks/use-body-lock";
import { whatsappUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";
import { Logo } from "./logo";

export function Header() {
  const [open, setOpen] = useState(false);
  useBodyLock(open);
  return (
    <>
      <div className="overflow-hidden bg-lime py-2.5 text-forest"><div className="flex w-max animate-marquee whitespace-nowrap text-[10px] font-bold uppercase tracking-[.18em]"><span className="px-8">{siteConfig.announcement}</span><span className="px-8">{siteConfig.announcement}</span><span className="px-8">{siteConfig.announcement}</span><span className="px-8">{siteConfig.announcement}</span></div></div>
      <header className="relative z-50 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-8 lg:px-12">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">{siteConfig.navigation.map(item => <a key={item.href} href={item.href} className="text-sm font-medium text-forest/70 transition hover:text-forest">{item.label}</a>)}</nav>
          <a href={whatsappUrl()} target="_blank" rel="noreferrer" className="hidden items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg lg:flex">Hablemos <ArrowUpRight size={16} /></a>
          <button onClick={() => setOpen(true)} className="grid size-11 place-items-center rounded-xl border border-forest/15 lg:hidden" aria-label="Abrir menú"><Menu size={20} /></button>
        </div>
      </header>
      {open && <div className="fixed inset-0 z-[100] bg-forest p-5 text-white lg:hidden"><div className="flex items-center justify-between"><Logo light /><button onClick={() => setOpen(false)} className="grid size-11 place-items-center rounded-xl border border-white/20" aria-label="Cerrar menú"><X size={20} /></button></div><nav className="mt-20 space-y-2">{siteConfig.navigation.map((item, i) => <a onClick={() => setOpen(false)} key={item.href} href={item.href} className="flex items-center justify-between border-b border-white/15 py-5 font-accent text-4xl font-bold"><span>{item.label}</span><span className="text-sm font-normal text-lime">0{i + 1}</span></a>)}</nav><a href={whatsappUrl()} target="_blank" rel="noreferrer" className="mt-10 flex items-center justify-center rounded-xl bg-lime px-6 py-4 font-bold text-forest">Escribir por WhatsApp</a></div>}
    </>
  );
}

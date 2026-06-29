import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";
import { siteConfig } from "@/site.config";

type Product = (typeof siteConfig.products)[number];

export function ProductCard({ product, index }: { product: Product; index: number }) {
  const surfaces = { lime: "bg-lime", sky: "bg-sky", mint: "bg-mint" } as const;
  return <article className="group"><div className={`relative aspect-square overflow-hidden rounded-[1.75rem] ${surfaces[product.color]}`}><Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 92vw, 33vw" className="object-cover transition duration-700 group-hover:scale-105" /><span className="absolute left-4 top-4 rounded-lg bg-white/90 px-3 py-2 text-[10px] font-bold uppercase tracking-[.16em] text-forest backdrop-blur">{product.tag}</span><span className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-forest text-xs font-bold text-white">0{index + 1}</span></div><div className="grid grid-cols-[1fr_auto] gap-4 py-5"><div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-forest/45">{product.category}</p><h3 className="mt-2 font-accent text-2xl font-bold tracking-[-.04em] text-forest">{product.name}</h3><p className="mt-2 text-sm text-forest/55">{product.description}</p><p className="mt-4 font-bold text-forest">{product.price}</p></div><a href={whatsappUrl(product.whatsappMessage)} target="_blank" rel="noreferrer" aria-label={`Consultar por ${product.name}`} className="grid size-12 place-items-center rounded-xl border border-forest/15 text-forest transition hover:bg-forest hover:text-white"><ArrowUpRight size={20} /></a></div></article>;
}

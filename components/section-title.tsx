export function SectionTitle({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={`${center ? "mx-auto text-center" : ""} max-w-3xl`}><p className="mb-4 text-[11px] font-bold uppercase tracking-[.22em] text-forest/55">{eyebrow}</p><h2 className="text-balance font-accent text-4xl font-bold leading-[.98] tracking-[-.055em] text-forest sm:text-5xl lg:text-7xl">{title}</h2>{text && <p className={`mt-6 max-w-2xl text-base leading-7 text-forest/65 ${center ? "mx-auto" : ""}`}>{text}</p>}</div>;
}

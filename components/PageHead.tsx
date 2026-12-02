export function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <div className="pt-8">
      <p className="text-xs tracking-[0.2em] text-terra">{eyebrow}</p>
      <h1 className="mt-1 font-serif text-3xl text-ink">{title}</h1>
      <p className="mt-3 text-sm leading-7 text-muted">{lead}</p>
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mt-10 scroll-mt-32 border-b border-line pb-2 font-serif text-2xl text-ink">
      {children}
    </h2>
  );
}

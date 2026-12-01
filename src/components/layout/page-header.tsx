interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

/** Top of an inner page: clears the fixed header and sets the page title. */
export function PageHeader({ eyebrow, title, description }: Props) {
  return (
    <header className="relative overflow-hidden pt-36 pb-14 sm:pt-44 sm:pb-16">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(60%_90%_at_30%_0%,black,transparent)]" />
        <div className="absolute -top-64 left-[10%] size-[32rem] rounded-full bg-brand/15 blur-[130px] dark:bg-brand/10" />
      </div>
      <div className="container-page">
        <p className="mb-4 font-mono text-xs tracking-widest text-brand-text uppercase">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">{title}</h1>
        {description && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>}
      </div>
    </header>
  );
}

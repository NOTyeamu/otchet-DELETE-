import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, className }: Props) {
  return (
    <Reveal className={cn("mb-12 max-w-2xl", className)}>
      <p className="mb-3 font-mono text-xs tracking-widest text-brand-text uppercase">{eyebrow}</p>
      <h2 className="text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-4xl md:text-[2.75rem]">{title}</h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-pretty text-muted-foreground">{description}</p>}
    </Reveal>
  );
}

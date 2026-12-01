import Link from "next/link";

import { site } from "@/content/site";

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5 font-semibold tracking-tight" aria-label={site.name}>
      <span className="grid size-8 place-items-center rounded-[10px] bg-brand text-primary-foreground transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M5 6l7 12 7-12" />
        </svg>
      </span>
      <span>{site.shortName}</span>
    </Link>
  );
}

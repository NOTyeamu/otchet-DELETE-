import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { site } from "@/content/site";

const initials = site.author.name
  .split(" ")
  .map((word) => word[0])
  .join("");

export function AboutBrief() {
  return (
    <section className="container-page py-20 sm:py-28">
      <Reveal>
        <div className="shadow-soft grid items-center gap-8 rounded-3xl border border-border bg-card p-7 sm:p-10 md:grid-cols-[auto_1fr_auto] md:gap-10">
          <div className="grid size-20 place-items-center rounded-3xl bg-gradient-to-br from-brand to-emerald-400 text-2xl font-semibold text-primary-foreground">
            {initials}
          </div>
          <div>
            <p className="font-mono text-xs tracking-widest text-brand-text uppercase">Кто это делает</p>
            <p className="mt-3 max-w-2xl text-xl leading-snug font-medium tracking-tight text-pretty sm:text-2xl">
              Привет, я {site.author.name.split(" ")[0]}. Пишу программы один: от первой строки кода до ответа на ваше письмо.
              Поэтому они маленькие, понятные и доведены до конца.
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              {site.author.role} · {site.author.location}
            </p>
          </div>
          <Link
            href="/about"
            className="group flex items-center gap-1.5 text-sm font-medium whitespace-nowrap underline-offset-4 hover:underline"
          >
            Подробнее обо мне
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}

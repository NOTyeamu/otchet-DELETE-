import { Mail } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Cta() {
  return (
    <section className="container-page pt-10">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-16 text-center sm:py-20">
          <div aria-hidden className="bg-grid absolute inset-0 [mask-image:radial-gradient(60%_80%_at_50%_100%,black,transparent)]" />
          <div aria-hidden className="absolute -bottom-40 left-1/2 size-[30rem] -translate-x-1/2 rounded-full bg-brand/25 blur-[110px] dark:bg-brand/15" />
          <div className="relative">
            <h2 className="mx-auto max-w-2xl text-3xl leading-[1.1] font-semibold tracking-tight text-balance sm:text-5xl">
              Нашли ошибку или не хватает функции?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-lg text-muted-foreground">Напишите — отвечаю лично, обычно в течение дня.</p>
            <Link href="/contact" className={cn(buttonVariants(), "mt-8 h-12 gap-2 rounded-2xl px-6 text-base font-semibold hover:bg-primary/90")}>
              <Mail className="size-[18px]" />
              Написать мне
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

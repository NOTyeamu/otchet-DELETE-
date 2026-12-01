"use client";

import { motion } from "framer-motion";
import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Screenshot } from "@/components/software/screenshot";
import { SoftwareIcon } from "@/components/software/software-icon";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import type { Release, Software } from "@/lib/types";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

function rise(delay: number) {
  return {
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: EASE, delay },
  };
}

interface Props {
  /** The program shown in the big window */
  featured: Software;
  latest: { software: Software; release: Release; dateLabel: string };
}

export function Hero({ featured, latest }: Props) {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />
        <div className="absolute top-[-18rem] left-1/2 size-[44rem] -translate-x-1/2 rounded-full bg-brand/20 blur-[140px] dark:bg-brand/[0.13]" />
      </div>

      <div className="container-page flex flex-col items-center text-center">
        <motion.div {...rise(0)}>
          <Link
            href={`/software/${latest.software.slug}#changelog`}
            className="glass group inline-flex items-center gap-2.5 rounded-full py-1.5 pr-3.5 pl-2 text-sm transition-colors hover:border-foreground/20"
          >
            <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">Новое</span>
            <span className="text-muted-foreground">
              {latest.software.name} {latest.release.version} · {latest.dateLabel}
            </span>
            <ArrowRight className="size-3.5 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.h1
          {...rise(0.08)}
          className="mt-7 max-w-4xl text-[2.6rem] leading-[1.02] font-semibold tracking-[-0.035em] text-balance sm:text-6xl md:text-7xl"
        >
          Софт, который уважает{" "}
          <span className="relative whitespace-nowrap text-brand-text">
            ваше время
            <svg aria-hidden viewBox="0 0 300 12" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-2.5 w-full sm:-bottom-2">
              <motion.path
                d="M3 8.5C60 3 130 2.5 297 6.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: EASE, delay: 0.7 }}
              />
            </svg>
          </span>
        </motion.h1>

        <motion.p {...rise(0.16)} className="mt-7 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
          {site.author.bio}
        </motion.p>

        <motion.div {...rise(0.24)} className="mt-9 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
          <Link
            href="/#software"
            className={cn(
              buttonVariants(),
              "h-12 w-full gap-2 rounded-2xl px-6 text-base font-semibold shadow-[0_12px_32px_-12px_var(--brand)] hover:bg-primary/90 sm:w-auto",
            )}
          >
            <Download className="size-[18px]" />
            Смотреть программы
          </Link>
          <Link
            href="/about"
            className={cn(buttonVariants({ variant: "outline" }), "group h-12 w-full gap-2 rounded-2xl px-6 text-base sm:w-auto")}
          >
            Обо мне
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.dl {...rise(0.32)} className="mt-14 grid w-full max-w-3xl grid-cols-2 gap-y-8 sm:grid-cols-4">
          {site.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1">
              <dt className="text-sm text-muted-foreground">{stat.label}</dt>
              <dd className="text-3xl font-semibold tracking-tight">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Product showcase: the window settles from a tilted position as the page loads. */}
      <div className="container-page relative mt-16 [perspective:2000px] sm:mt-20">
        <motion.div
          initial={{ opacity: 0, y: 60, rotateX: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
          transition={{ duration: 1.1, ease: EASE, delay: 0.35 }}
          className="relative mx-auto max-w-5xl"
        >
          <div
            aria-hidden
            className="absolute -inset-x-10 -top-10 bottom-10 -z-10 rounded-full opacity-40 blur-[90px]"
            style={{ background: `linear-gradient(120deg, ${featured.accent[0]}, ${featured.accent[1]})` }}
          />
          <div className="glass rounded-[1.75rem] p-1.5 sm:p-2.5">
            <Screenshot
              src={featured.screenshots[0].src}
              alt={`${featured.name}: ${featured.screenshots[0].alt}`}
              priority
              sizes="(min-width: 1024px) 1000px, 100vw"
              className="w-full rounded-[1.25rem]"
            />
          </div>

          <FloatingChip className="top-[18%] -left-4 lg:-left-14" delay={0}>
            <SoftwareIcon software={featured} size="sm" />
            <div className="text-left">
              <p className="text-sm font-medium">{featured.name}</p>
              <p className="font-mono text-xs text-muted-foreground">v{featured.releases[0].version}</p>
            </div>
          </FloatingChip>

          <FloatingChip className="-right-4 bottom-[22%] lg:-right-12" delay={1.2}>
            <span className="grid size-9 place-items-center rounded-[10px] bg-brand/15 text-brand-text">
              <ShieldCheck className="size-[18px]" />
            </span>
            <div className="text-left">
              <p className="text-sm font-medium">0 трекеров</p>
              <p className="text-xs text-muted-foreground">данные остаются у вас</p>
            </div>
          </FloatingChip>
        </motion.div>

        {/* Fades the bottom of the window into the page. */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />
      </div>
    </section>
  );
}

function FloatingChip({ children, className, delay }: { children: React.ReactNode; className: string; delay: number }) {
  return (
    <motion.div
      aria-hidden
      className={cn("glass absolute hidden items-center gap-3 rounded-2xl p-3 pr-5 md:flex", className)}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay }}
    >
      {children}
    </motion.div>
  );
}

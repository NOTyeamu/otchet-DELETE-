"use client";

import { Download } from "lucide-react";
import Link from "next/link";

import { PlatformIcons } from "@/components/software/platforms";
import { Screenshot } from "@/components/software/screenshot";
import { SoftwareIcon } from "@/components/software/software-icon";
import { buttonVariants } from "@/components/ui/button";
import { latestRelease, platformsOf } from "@/lib/software";
import type { Software } from "@/lib/types";
import { cn } from "@/lib/utils";

export function SoftwareCard({ software, priority }: { software: Software; priority?: boolean }) {
  const release = latestRelease(software);
  const href = `/software/${software.slug}`;

  // The spotlight follows the cursor through two CSS variables, without re-rendering.
  function trackPointer(event: React.MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - rect.top}px`);
  }

  return (
    <article
      onMouseMove={trackPointer}
      className="group shadow-soft relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition-[transform,border-color] duration-300 ease-out hover:-translate-y-1 hover:border-foreground/20"
      style={{ "--accent-from": software.accent[0], "--accent-to": software.accent[1] } as React.CSSProperties}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(420px circle at var(--x) var(--y), color-mix(in oklch, var(--accent-from) 14%, transparent), transparent 65%)",
        }}
      />

      <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-muted/50">
        <div
          aria-hidden
          className="absolute inset-0 opacity-30 transition-opacity duration-500 group-hover:opacity-50"
          style={{
            background:
              "radial-gradient(80% 90% at 50% 110%, var(--accent-to), transparent 70%), radial-gradient(60% 60% at 85% 0%, var(--accent-from), transparent 70%)",
          }}
        />
        <Screenshot
          src={software.screenshots[0].src}
          alt={software.screenshots[0].alt}
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="absolute top-7 left-7 w-[115%] max-w-none rounded-xl shadow-2xl ring-1 shadow-black/50 ring-white/10 transition-transform duration-500 ease-out group-hover:-translate-x-2 group-hover:-translate-y-2 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-center gap-3.5">
          <SoftwareIcon software={software} />
          <div className="min-w-0">
            <h3 className="truncate text-lg leading-tight font-semibold tracking-tight">
              {/* The stretched link makes the whole card clickable while keeping the button separate. */}
              <Link href={href} className="outline-none after:absolute after:inset-0 after:z-20">
                {software.name}
              </Link>
            </h3>
            <p className="mt-0.5 text-xs text-muted-foreground">
              <span className="font-mono">v{release.version}</span> · {software.category}
            </p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{software.tagline}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <PlatformIcons platforms={platformsOf(software)} />
          <Link
            href={`${href}#download`}
            className={cn(
              buttonVariants({ variant: "secondary" }),
              "relative z-30 h-9 gap-2 rounded-xl px-4 font-medium group-hover:bg-primary group-hover:text-primary-foreground",
            )}
          >
            <Download className="size-4" />
            Скачать
          </Link>
        </div>
      </div>
    </article>
  );
}

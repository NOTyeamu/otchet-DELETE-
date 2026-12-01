"use client";

import { motion } from "framer-motion";
import { ArrowDown, Download, ShieldCheck } from "lucide-react";
import { useEffect, useState } from "react";

import { platformIcons } from "@/components/software/platforms";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, platformLabels } from "@/lib/software";
import type { Platform, Release } from "@/lib/types";
import { cn } from "@/lib/utils";

function detectPlatform(): Platform | null {
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "windows";
  if (ua.includes("mac")) return "macos";
  if (ua.includes("linux")) return "linux";
  return null;
}

interface Props {
  name: string;
  license: string;
  release: Release;
  hasOlderVersions: boolean;
}

/** The main download block: picks the visitor's platform and serves the latest release. */
export function DownloadPanel({ name, license, release, hasOlderVersions }: Props) {
  const [platform, setPlatform] = useState<Platform>(release.downloads[0].platform);

  useEffect(() => {
    const detected = detectPlatform();
    if (detected && release.downloads.some((download) => download.platform === detected)) {
      setPlatform(detected);
    }
  }, [release]);

  const download = release.downloads.find((item) => item.platform === platform) ?? release.downloads[0];

  return (
    <div id="download" className="glass rounded-3xl p-5 sm:p-6">
      <div className="flex items-baseline justify-between">
        <h2 className="font-semibold">Скачать {name}</h2>
        <span className="font-mono text-sm text-brand-text">v{release.version}</span>
      </div>

      {release.downloads.length > 1 && (
        <div className="mt-4 grid auto-cols-fr grid-flow-col gap-1 rounded-xl bg-foreground/[0.06] p-1" role="tablist" aria-label="Платформа">
          {release.downloads.map((item) => {
            const Icon = platformIcons[item.platform];
            const active = item.platform === platform;
            return (
              <button
                key={item.platform}
                role="tab"
                aria-selected={active}
                onClick={() => setPlatform(item.platform)}
                className={cn(
                  "relative flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="platform-active"
                    className="absolute inset-0 rounded-lg bg-background shadow-sm"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <Icon className="relative size-3.5" />
                <span className="relative">{platformLabels[item.platform]}</span>
              </button>
            );
          })}
        </div>
      )}

      <a
        href={download.url}
        download
        className={cn(
          buttonVariants(),
          "group/dl mt-4 h-14 w-full gap-2.5 rounded-2xl text-base font-semibold shadow-[0_12px_32px_-12px_var(--brand)] hover:bg-primary/90",
        )}
      >
        <Download className="size-5 transition-transform group-hover/dl:translate-y-0.5" />
        Скачать для {platformLabels[download.platform]}
      </a>

      <dl className="mt-5 space-y-2.5 text-sm">
        <Row label="Версия" value={release.version} mono />
        <Row label="Размер" value={download.size} />
        <Row label="Обновлено" value={formatDate(release.date)} />
        <Row label="Лицензия" value={license} />
      </dl>

      <p className="mt-4 truncate font-mono text-xs text-muted-foreground" title={download.fileName}>
        {download.fileName}
      </p>

      <div className="mt-5 flex flex-col gap-2.5 border-t border-border pt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-brand-text" />
          Без рекламы, телеметрии и установщиков-попутчиков
        </span>
        {hasOlderVersions && (
          <a href="#changelog" className="flex items-center gap-2 transition-colors hover:text-foreground">
            <ArrowDown className="size-4" />
            Предыдущие версии
          </a>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted-foreground">{label}</dt>
      <dd className={cn("text-right", mono && "font-mono")}>{value}</dd>
    </div>
  );
}

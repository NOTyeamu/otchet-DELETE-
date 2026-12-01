import { Download } from "lucide-react";

import { platformIcons } from "@/components/software/platforms";
import { changeLabels, formatDate, platformLabels } from "@/lib/software";
import type { ChangeType, Release } from "@/lib/types";
import { cn } from "@/lib/utils";

const changeStyles: Record<ChangeType, string> = {
  new: "bg-brand/15 text-brand-text",
  improved: "bg-sky-500/15 text-sky-600 dark:text-sky-400",
  fixed: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
};

/** Version history. Every release keeps its own download links, so older versions stay available. */
export function Changelog({ releases }: { releases: Release[] }) {
  return (
    <ol className="relative space-y-10 before:absolute before:top-2 before:bottom-2 before:left-[5px] before:w-px before:bg-border">
      {releases.map((release, index) => (
        <li key={release.version} className="relative pl-8">
          <span
            aria-hidden
            className={cn(
              "absolute top-1.5 left-0 size-[11px] rounded-full border-2 border-background",
              index === 0 ? "bg-brand ring-4 ring-brand/20" : "bg-muted-foreground/50",
            )}
          />

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="font-mono text-lg font-semibold">v{release.version}</h3>
            {index === 0 && (
              <span className="rounded-full bg-brand px-2 py-0.5 text-[11px] font-semibold text-primary-foreground">Актуальная</span>
            )}
            <time dateTime={release.date} className="text-sm text-muted-foreground">
              {formatDate(release.date)}
            </time>
          </div>

          <ul className="mt-4 space-y-2.5">
            {release.changes.map((change) => (
              <li key={change.text} className="flex items-start gap-3 text-sm leading-relaxed">
                <span className={cn("mt-0.5 w-[92px] shrink-0 rounded-md px-2 py-0.5 text-center text-[11px] font-medium", changeStyles[change.type])}>
                  {changeLabels[change.type]}
                </span>
                <span className="text-foreground/90">{change.text}</span>
              </li>
            ))}
          </ul>

          <ul className="mt-4 flex flex-wrap gap-2">
            {release.downloads.map((download) => {
              const Icon = platformIcons[download.platform];
              return (
                <li key={download.platform}>
                  <a
                    href={download.url}
                    download
                    className="group flex items-center gap-2 rounded-lg border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
                  >
                    <Icon className="size-3.5" />
                    {platformLabels[download.platform]}
                    <span className="text-muted-foreground/70">{download.size}</span>
                    <Download className="size-3.5 opacity-50 transition-opacity group-hover:opacity-100" />
                  </a>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
  );
}

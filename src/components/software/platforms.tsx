import { Apple, AppWindow, Terminal, type LucideIcon } from "lucide-react";

import { platformLabels } from "@/lib/software";
import type { Platform } from "@/lib/types";
import { cn } from "@/lib/utils";

export const platformIcons: Record<Platform, LucideIcon> = {
  windows: AppWindow,
  macos: Apple,
  linux: Terminal,
};

/** Compact row of platform icons, for cards. */
export function PlatformIcons({ platforms, className }: { platforms: Platform[]; className?: string }) {
  return (
    <ul className={cn("flex items-center gap-2 text-muted-foreground", className)} aria-label="Платформы">
      {platforms.map((platform) => {
        const Icon = platformIcons[platform];
        return (
          <li key={platform} title={platformLabels[platform]}>
            <Icon className="size-4" aria-hidden />
            <span className="sr-only">{platformLabels[platform]}</span>
          </li>
        );
      })}
    </ul>
  );
}

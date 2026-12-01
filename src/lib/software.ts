import { software } from "@/content/software";
import type { ChangeType, Platform, Release, Software } from "@/lib/types";

export const platformLabels: Record<Platform, string> = {
  windows: "Windows",
  macos: "macOS",
  linux: "Linux",
};

export const changeLabels: Record<ChangeType, string> = {
  new: "Новое",
  improved: "Улучшено",
  fixed: "Исправлено",
};

export function getAllSoftware(): Software[] {
  return software;
}

export function getSoftware(slug: string): Software | undefined {
  return software.find((item) => item.slug === slug);
}

export function latestRelease(item: Software): Release {
  return item.releases[0];
}

export function platformsOf(item: Software): Platform[] {
  return latestRelease(item).downloads.map((download) => download.platform);
}

export function getCategories(): string[] {
  return [...new Set(software.map((item) => item.category))];
}

/** Releases of every program, newest first. */
export function getLatestUpdates(limit = 5) {
  return software
    .flatMap((item) => item.releases.map((release) => ({ software: item, release })))
    .sort((a, b) => b.release.date.localeCompare(a.release.date))
    .slice(0, limit);
}

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}

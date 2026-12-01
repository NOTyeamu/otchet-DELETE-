export type Platform = "windows" | "macos" | "linux";

export type ChangeType = "new" | "improved" | "fixed";

export interface Download {
  platform: Platform;
  url: string;
  /** Human-readable size, e.g. "18,4 МБ" */
  size: string;
  fileName: string;
}

export interface Release {
  version: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  downloads: Download[];
  changes: { type: ChangeType; text: string }[];
}

export interface Software {
  slug: string;
  name: string;
  tagline: string;
  /** Paragraphs of the long description */
  description: string[];
  category: string;
  /** Key of an icon in components/software/software-icon.tsx */
  icon: string;
  /** Gradient of the icon tile and the glow behind previews */
  accent: [string, string];
  license: string;
  features: { title: string; text: string }[];
  requirements: { label: string; value: string }[];
  screenshots: { src: string; alt: string }[];
  /** Newest first: releases[0] is what the main download button serves */
  releases: Release[];
}

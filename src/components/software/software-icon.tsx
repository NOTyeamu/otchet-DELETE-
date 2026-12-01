import { Activity, Camera, ClipboardList, FilePenLine, HardDrive, Network, Package, type LucideIcon } from "lucide-react";

import type { Software } from "@/lib/types";
import { cn } from "@/lib/utils";

// Register the icon of a new program here and reference it by key in content/software.ts.
const icons: Record<string, LucideIcon> = {
  activity: Activity,
  clipboard: ClipboardList,
  "file-pen": FilePenLine,
  camera: Camera,
  network: Network,
  "hard-drive": HardDrive,
};

const sizes = {
  sm: "size-9 rounded-[10px] [&_svg]:size-[18px]",
  md: "size-12 rounded-[14px] [&_svg]:size-6",
  lg: "size-20 rounded-[22px] [&_svg]:size-10",
};

interface Props {
  software: Pick<Software, "icon" | "accent">;
  size?: keyof typeof sizes;
  className?: string;
}

export function SoftwareIcon({ software, size = "md", className }: Props) {
  const Icon = icons[software.icon] ?? Package;
  const [from, to] = software.accent;

  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center text-black/80 shadow-[inset_0_1px_0_rgb(255_255_255/0.45),0_8px_20px_-8px_var(--glow)]",
        sizes[size],
        className,
      )}
      style={{ backgroundImage: `linear-gradient(135deg, ${from}, ${to})`, "--glow": to } as React.CSSProperties}
    >
      <Icon strokeWidth={2.2} />
    </span>
  );
}

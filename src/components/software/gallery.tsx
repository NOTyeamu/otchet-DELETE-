"use client";

import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { Screenshot } from "@/components/software/screenshot";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { Software } from "@/lib/types";
import { cn } from "@/lib/utils";

/** Screenshot gallery: a large main image, thumbnails and a lightbox with keyboard navigation. */
export function Gallery({ screenshots, name }: { screenshots: Software["screenshots"]; name: string }) {
  const [current, setCurrent] = useState(0);
  const [open, setOpen] = useState(false);
  const count = screenshots.length;

  const step = useCallback((delta: number) => setCurrent((index) => (index + delta + count) % count), [count]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const shot = screenshots[current];

  return (
    <div>
      <button
        onClick={() => setOpen(true)}
        className="group shadow-soft relative block w-full cursor-zoom-in overflow-hidden rounded-2xl border border-border outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label={`Открыть скриншот «${shot.alt}» на весь экран`}
      >
        <Screenshot src={shot.src} alt={`${name}: ${shot.alt}`} priority className="w-full" />
        <span className="glass absolute right-3 bottom-3 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
          <Expand className="size-3.5" />
          Увеличить
        </span>
      </button>

      <ul className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
        {screenshots.map((item, index) => (
          <li key={item.src}>
            <button
              onClick={() => setCurrent(index)}
              aria-label={item.alt}
              aria-current={index === current}
              className={cn(
                "block w-full overflow-hidden rounded-xl border transition-all outline-none focus-visible:ring-2 focus-visible:ring-ring",
                index === current ? "border-brand-text" : "border-border opacity-60 hover:opacity-100",
              )}
            >
              <Screenshot src={item.src} alt="" sizes="200px" className="w-full" />
            </button>
          </li>
        ))}
      </ul>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="w-full max-w-[calc(100%-1.5rem)] gap-3 border-0 bg-transparent p-0 ring-0 sm:max-w-6xl">
          <DialogTitle className="sr-only">{name}: скриншоты</DialogTitle>
          <Screenshot src={shot.src} alt={`${name}: ${shot.alt}`} sizes="100vw" className="w-full rounded-2xl shadow-2xl" />
          <div className="flex items-center justify-between text-white">
            <DialogDescription className="text-sm text-white/80">
              {shot.alt} · {current + 1} / {count}
            </DialogDescription>
            <div className="flex gap-2">
              <LightboxButton label="Предыдущий" onClick={() => step(-1)}>
                <ChevronLeft className="size-5" />
              </LightboxButton>
              <LightboxButton label="Следующий" onClick={() => step(1)}>
                <ChevronRight className="size-5" />
              </LightboxButton>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function LightboxButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid size-10 place-items-center rounded-full bg-white/10 backdrop-blur transition-colors outline-none hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white"
    >
      {children}
    </button>
  );
}

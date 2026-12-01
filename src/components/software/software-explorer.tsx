"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Search, SearchX } from "lucide-react";
import { useMemo, useState } from "react";

import { SoftwareCard } from "@/components/software/software-card";
import { Input } from "@/components/ui/input";
import type { Software } from "@/lib/types";
import { cn } from "@/lib/utils";

const ALL = "Все";

/** The program grid with search and category filter. */
export function SoftwareExplorer({ items }: { items: Software[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(ALL);

  const categories = useMemo(() => [ALL, ...new Set(items.map((item) => item.category))], [items]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return items.filter((item) => {
      if (category !== ALL && item.category !== category) return false;
      if (!needle) return true;
      return [item.name, item.tagline, item.category, ...item.features.map((feature) => feature.title)]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });
  }, [items, query, category]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0" role="tablist" aria-label="Категории">
          {categories.map((name) => {
            const active = name === category;
            return (
              <button
                key={name}
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(name)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active ? "text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="category-active"
                    className="absolute inset-0 rounded-full bg-foreground"
                    transition={{ type: "spring", stiffness: 400, damping: 34 }}
                  />
                )}
                <span className="relative">{name}</span>
              </button>
            );
          })}
        </div>

        <div className="relative sm:w-72">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Поиск программ"
            aria-label="Поиск программ"
            className="h-11 rounded-xl bg-card pl-10"
          />
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, index) => (
            <motion.div
              key={item.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <SoftwareCard software={item} priority={index < 3} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {visible.length === 0 && (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-border py-20 text-center">
          <SearchX className="size-8 text-muted-foreground" />
          <p className="font-medium">Ничего не нашлось</p>
          <p className="text-sm text-muted-foreground">Попробуйте другой запрос или сбросьте фильтр.</p>
          <button
            onClick={() => {
              setQuery("");
              setCategory(ALL);
            }}
            className="mt-2 text-sm text-brand-text underline-offset-4 hover:underline"
          >
            Сбросить
          </button>
        </div>
      )}
    </div>
  );
}

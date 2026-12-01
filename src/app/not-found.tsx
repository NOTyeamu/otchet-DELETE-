import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[70dvh] flex-col items-center justify-center pt-28 text-center">
      <p className="font-mono text-7xl font-semibold text-brand-text sm:text-9xl">404</p>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl">Такой страницы нет</h1>
      <p className="mt-3 max-w-sm text-muted-foreground">Возможно, программа переехала или ссылка устарела.</p>
      <Link href="/software" className={cn(buttonVariants(), "mt-8 h-11 rounded-xl px-5 font-semibold")}>
        Перейти в каталог
      </Link>
    </div>
  );
}

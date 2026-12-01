import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { PageHeader } from "@/components/layout/page-header";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Обо мне",
  description: `${site.author.name} — ${site.author.role.toLowerCase()}. Как и почему я делаю программы.`,
  alternates: { canonical: "/about" },
};

const principles = [
  {
    title: "Одна программа — одна задача",
    text: "Я не делаю комбайны. Если функция не помогает решить главную задачу, её нет.",
  },
  {
    title: "Скорость — это функция",
    text: "Программа должна открываться раньше, чем вы успеете подумать, зачем её открыли.",
  },
  {
    title: "Ваши данные — ваши",
    text: "Ничего не уходит в сеть без явного действия. Никаких аккаунтов ради аккаунтов.",
  },
  {
    title: "Доводить до конца",
    text: "Лучше шесть законченных программ, чем двадцать заброшенных. Каждая получает обновления.",
  },
];

const stack = ["Rust", "C++", "Swift", "TypeScript", "Tauri", "Qt", "SQLite", "GitHub Actions"];

const timeline = [
  { year: "2026", text: "Шесть программ в каталоге, больше 120 000 скачиваний." },
  { year: "2024", text: "Ушёл из найма, чтобы заниматься своими продуктами полный день." },
  { year: "2021", text: "Первая публичная программа — Renamr. Написал для себя, пригодилась тысячам." },
  { year: "2018", text: "Начал работать разработчиком десктопных приложений." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="Обо мне" title={`Привет, я ${site.author.name}`} description={site.author.bio} />

      <div className="container-page space-y-24">
        <Reveal>
          <div className="grid gap-10 lg:grid-cols-[1fr_22rem]">
            <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-pretty text-foreground/85">
              <p>
                Я начал писать утилиты для себя: надоело, что системный монитор сам нагружает систему, а программа для
                переименования файлов просит завести аккаунт. Оказалось, что это раздражает не только меня.
              </p>
              <p>
                Сейчас я разрабатываю и поддерживаю несколько программ в одиночку. Это ограничение, которое идёт им на
                пользу: у меня нет ресурсов на лишнее, поэтому остаётся только важное.
              </p>
              <p>
                Программы бесплатны. Если они экономят вам время, лучший способ сказать спасибо — рассказать о них
                коллегам или прислать отзыв.
              </p>
            </div>

            <aside className="shadow-soft h-fit rounded-3xl border border-border bg-card p-7">
              <h2 className="font-mono text-xs tracking-widest text-brand-text uppercase">С чем работаю</h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {stack.map((name) => (
                  <li key={name} className="rounded-full bg-foreground/[0.06] px-3 py-1.5 text-sm">
                    {name}
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
                {site.author.role}
                <br />
                {site.author.location}
              </p>
            </aside>
          </div>
        </Reveal>

        <section>
          <Reveal>
            <h2 className="mb-8 text-3xl font-semibold tracking-tight">Принципы</h2>
          </Reveal>
          <Stagger className="grid gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <StaggerItem key={principle.title}>
                <div className="h-full rounded-3xl border border-border bg-card p-7">
                  <p className="font-mono text-sm text-brand-text">0{index + 1}</p>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">{principle.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <section>
          <Reveal>
            <h2 className="mb-8 text-3xl font-semibold tracking-tight">Путь</h2>
          </Reveal>
          <Stagger className="divide-y divide-border border-y border-border">
            {timeline.map((entry) => (
              <StaggerItem key={entry.year}>
                <div className="grid grid-cols-[5rem_1fr] gap-4 py-6 sm:grid-cols-[10rem_1fr]">
                  <p className="font-mono text-lg text-muted-foreground">{entry.year}</p>
                  <p className="text-lg">{entry.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </section>

        <Reveal className="flex flex-col gap-3 sm:flex-row">
          <Link href="/software" className={cn(buttonVariants(), "group h-12 gap-2 rounded-2xl px-6 text-base font-semibold hover:bg-primary/90")}>
            Посмотреть программы
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <Link href="/contact" className={cn(buttonVariants({ variant: "outline" }), "h-12 rounded-2xl px-6 text-base")}>
            Связаться
          </Link>
        </Reveal>
      </div>
    </>
  );
}

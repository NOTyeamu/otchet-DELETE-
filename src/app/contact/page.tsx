import { ArrowUpRight, Code, Mail, Send, type LucideIcon } from "lucide-react";
import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/motion/reveal";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Сообщить об ошибке, предложить функцию или просто написать автору программ.",
  alternates: { canonical: "/contact" },
};

const channels: { icon: LucideIcon; label: string; value: string; href: string; hint: string }[] = [
  {
    icon: Mail,
    label: "Почта",
    value: site.contacts.email,
    href: `mailto:${site.contacts.email}`,
    hint: "Для всего. Отвечаю в течение дня.",
  },
  {
    icon: Send,
    label: "Telegram",
    value: site.contacts.telegram.replace("https://t.me/", "@"),
    href: site.contacts.telegram,
    hint: "Быстрые вопросы.",
  },
  {
    icon: Code,
    label: "GitHub",
    value: site.contacts.github.replace("https://", ""),
    href: site.contacts.github,
    hint: "Отчёты об ошибках и исходный код.",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Контакты"
        title="Напишите мне"
        description="Нашли ошибку, не хватает функции или хотите обсудить сотрудничество — выбирайте удобный способ."
      />

      <div className="container-page grid gap-6 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <Reveal>
          <ul className="space-y-4">
            {channels.map((channel) => (
              <li key={channel.label}>
                <a
                  href={channel.href}
                  className="group flex items-center gap-5 rounded-3xl border border-border bg-card p-6 transition-[transform,border-color] duration-300 hover:-translate-y-0.5 hover:border-foreground/20"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-foreground/[0.06] text-brand-text transition-transform duration-300 group-hover:scale-110">
                    <channel.icon className="size-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-muted-foreground">{channel.label}</span>
                    <span className="block truncate text-lg font-medium">{channel.value}</span>
                    <span className="block text-sm text-muted-foreground">{channel.hint}</span>
                  </span>
                  <ArrowUpRight className="size-5 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </>
  );
}

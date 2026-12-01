import { Feather, HeartHandshake, MonitorSmartphone, RefreshCw, ShieldCheck, WifiOff, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/home/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
  /** Wide tiles span two columns of the bento grid */
  wide?: boolean;
  metric?: { value: string; label: string };
}

const features: Feature[] = [
  {
    icon: Feather,
    title: "Лёгкие и быстрые",
    text: "Нативный код вместо браузера в коробке. Запуск за доли секунды, десятки мегабайт памяти вместо сотен.",
    wide: true,
    metric: { value: "< 0,3 с", label: "холодный старт" },
  },
  {
    icon: ShieldCheck,
    title: "Никакой слежки",
    text: "Ни телеметрии, ни аналитики, ни аккаунтов. Программы не знают, кто вы.",
  },
  {
    icon: WifiOff,
    title: "Работают офлайн",
    text: "Интернет нужен только чтобы скачать обновление. Данные хранятся на вашем диске.",
  },
  {
    icon: RefreshCw,
    title: "Регулярные обновления",
    text: "Исправления выходят в течение дней, а не кварталов. Вся история изменений открыта, старые версии всегда доступны.",
    wide: true,
    metric: { value: "30+", label: "релизов в год" },
  },
  {
    icon: MonitorSmartphone,
    title: "Все платформы",
    text: "Windows, macOS и Linux — с уважением к привычкам каждой системы.",
  },
  {
    icon: HeartHandshake,
    title: "Прямая поддержка",
    text: "На письма отвечает автор, а не скрипт первой линии.",
  },
];

export function Features() {
  return (
    <section className="container-page py-20 sm:py-28">
      <SectionHeading
        eyebrow="Почему мои программы"
        title="Сделаны так, как я хотел бы сам"
        description="Шесть принципов, от которых я не отступаю ни в одном продукте."
      />

      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <StaggerItem key={feature.title} className={cn(feature.wide && "lg:col-span-2")}>
            <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card p-7 transition-colors duration-300 hover:border-foreground/20">
              <div
                aria-hidden
                className="absolute -top-24 -right-24 size-56 rounded-full bg-brand/0 blur-3xl transition-colors duration-500 group-hover:bg-brand/15"
              />
              <span className="grid size-11 place-items-center rounded-xl bg-foreground/[0.06] text-brand-text transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{feature.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
              {feature.metric && (
                <p className="mt-auto flex items-baseline gap-2.5 pt-8">
                  <span className="font-mono text-3xl font-semibold tracking-tight">{feature.metric.value}</span>
                  <span className="text-sm text-muted-foreground">{feature.metric.label}</span>
                </p>
              )}
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

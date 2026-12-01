import { AboutBrief } from "@/components/home/about-brief";
import { Cta } from "@/components/home/cta";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { LatestUpdates } from "@/components/home/latest-updates";
import { SectionHeading } from "@/components/home/section-heading";
import { SoftwareExplorer } from "@/components/software/software-explorer";
import { formatDate, getAllSoftware, getLatestUpdates } from "@/lib/software";

export default function HomePage() {
  const items = getAllSoftware();
  const [latest] = getLatestUpdates(1);

  return (
    <>
      <Hero featured={items[0]} latest={{ ...latest, dateLabel: formatDate(latest.release.date) }} />
      <AboutBrief />

      <section id="software" className="container-page py-20 sm:py-28">
        <SectionHeading
          eyebrow="Программы"
          title="Выберите инструмент под задачу"
          description="Каждая программа делает одно дело и делает его хорошо. Все бесплатны для личного использования."
        />
        <SoftwareExplorer items={items} />
      </section>

      <Features />
      <LatestUpdates />
      <Cta />
    </>
  );
}

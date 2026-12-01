import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { SectionHeading } from "@/components/home/section-heading";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SoftwareIcon } from "@/components/software/software-icon";
import { changeLabels, formatDate, getLatestUpdates } from "@/lib/software";

export function LatestUpdates() {
  const updates = getLatestUpdates(5);

  return (
    <section id="updates" className="container-page py-20 sm:py-28">
      <SectionHeading
        eyebrow="Последние обновления"
        title="Что нового"
        description="Свежие релизы всех программ. Полная история — на странице каждой из них."
      />

      <Stagger className="shadow-soft divide-y divide-border overflow-hidden rounded-3xl border border-border bg-card">
        {updates.map(({ software, release }) => (
          <StaggerItem key={`${software.slug}-${release.version}`}>
            <Link
              href={`/software/${software.slug}#changelog`}
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 p-5 transition-colors hover:bg-foreground/[0.03] sm:gap-x-5 sm:px-7 md:grid-cols-[auto_13rem_1fr_auto_auto]"
            >
              <SoftwareIcon software={software} size="sm" className="row-span-2 md:row-span-1" />
              <p className="flex items-baseline gap-2.5">
                <span className="font-medium">{software.name}</span>
                <span className="font-mono text-sm text-brand-text">v{release.version}</span>
              </p>
              <p className="col-start-2 truncate text-sm text-muted-foreground md:col-start-auto">
                <span className="text-foreground/70">{changeLabels[release.changes[0].type]}:</span> {release.changes[0].text}
              </p>
              <time dateTime={release.date} className="hidden text-sm whitespace-nowrap text-muted-foreground md:block">
                {formatDate(release.date)}
              </time>
              <ArrowUpRight className="col-start-3 row-span-2 row-start-1 size-4 text-muted-foreground transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground md:col-start-auto md:row-span-1 md:row-start-auto" />
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}

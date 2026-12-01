import { ArrowLeft, Check } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Reveal } from "@/components/motion/reveal";
import { Changelog } from "@/components/software/changelog";
import { DownloadPanel } from "@/components/software/download-panel";
import { Gallery } from "@/components/software/gallery";
import { platformIcons } from "@/components/software/platforms";
import { SoftwareIcon } from "@/components/software/software-icon";
import { site } from "@/content/site";
import { getAllSoftware, getSoftware, latestRelease, platformLabels, platformsOf } from "@/lib/software";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllSoftware().map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getSoftware(slug);
  if (!item) return {};

  const title = `${item.name} — ${item.tagline}`;
  const description = item.description[0];
  return {
    title,
    description,
    alternates: { canonical: `/software/${item.slug}` },
    openGraph: { title, description, url: `/software/${item.slug}`, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SoftwareDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = getSoftware(slug);
  if (!item) notFound();

  const release = latestRelease(item);
  const platforms = platformsOf(item);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: item.name,
    description: item.description[0],
    applicationCategory: "UtilitiesApplication",
    operatingSystem: platforms.map((platform) => platformLabels[platform]).join(", "),
    softwareVersion: release.version,
    datePublished: release.date,
    downloadUrl: release.downloads[0].url,
    url: `${site.url}/software/${item.slug}`,
    author: { "@type": "Person", name: site.author.name },
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  };

  return (
    <article className="relative pt-28 sm:pt-36">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem] overflow-hidden">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(60%_80%_at_30%_0%,black,transparent)]" />
        <div
          className="absolute -top-56 left-[8%] size-[34rem] rounded-full opacity-25 blur-[130px] dark:opacity-[0.18]"
          style={{ background: `linear-gradient(120deg, ${item.accent[0]}, ${item.accent[1]})` }}
        />
      </div>

      <div className="container-page">
        <Link
          href="/software"
          className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
          Все программы
        </Link>

        <header className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
          <SoftwareIcon software={item} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <h1 className="text-4xl leading-none font-semibold tracking-[-0.03em] sm:text-6xl">{item.name}</h1>
              <span className="rounded-full border border-border bg-card px-3 py-1 font-mono text-sm text-brand-text">v{release.version}</span>
            </div>
            <p className="mt-3 text-lg text-muted-foreground sm:text-xl">{item.tagline}</p>
          </div>
        </header>

        <ul className="mt-6 flex flex-wrap gap-2 text-sm">
          <li className="rounded-full bg-foreground/[0.06] px-3 py-1">{item.category}</li>
          {platforms.map((platform) => {
            const Icon = platformIcons[platform];
            return (
              <li key={platform} className="flex items-center gap-1.5 rounded-full bg-foreground/[0.06] px-3 py-1">
                <Icon className="size-3.5" />
                {platformLabels[platform]}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-12">
          <aside className="lg:order-2">
            <div className="lg:sticky lg:top-28">
              <DownloadPanel
                name={item.name}
                license={item.license}
                release={release}
                hasOlderVersions={item.releases.length > 1}
              />
            </div>
          </aside>

          <div className="min-w-0 space-y-16 lg:order-1">
            <Gallery screenshots={item.screenshots} name={item.name} />

            <Reveal>
              <Section title="О программе">
                <div className="space-y-4 text-lg leading-relaxed text-pretty text-foreground/85">
                  {item.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </Section>
            </Reveal>

            <Reveal>
              <Section title="Ключевые возможности">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {item.features.map((feature) => (
                    <li key={feature.title} className="flex gap-3.5 rounded-2xl border border-border bg-card p-5">
                      <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-text">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      <div>
                        <h3 className="font-medium">{feature.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Section>
            </Reveal>

            <Reveal>
              <Section title="Системные требования">
                <dl className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
                  {item.requirements.map((requirement) => (
                    <div key={requirement.label} className="grid grid-cols-[7rem_1fr] gap-4 px-5 py-3.5 text-sm sm:grid-cols-[10rem_1fr]">
                      <dt className="text-muted-foreground">{requirement.label}</dt>
                      <dd>{requirement.value}</dd>
                    </div>
                  ))}
                </dl>
              </Section>
            </Reveal>

            <Reveal>
              <Section id="changelog" title="История изменений" hint="У каждой версии — свои ссылки на скачивание">
                <Changelog releases={item.releases} />
              </Section>
            </Reveal>
          </div>
        </div>
      </div>
    </article>
  );
}

function Section({ id, title, hint, children }: { id?: string; title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section id={id}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

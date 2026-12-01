import { site } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og";
import { getAllSoftware, getSoftware, latestRelease } from "@/lib/software";

export const alt = "Страница программы";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllSoftware().map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getSoftware(slug);
  if (!item) return renderOgImage({ title: site.name, subtitle: site.description });

  return renderOgImage({
    title: item.name,
    subtitle: item.tagline,
    badge: `v${latestRelease(item).version}`,
    accent: item.accent,
  });
}

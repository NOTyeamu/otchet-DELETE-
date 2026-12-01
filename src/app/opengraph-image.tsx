import { site } from "@/content/site";
import { ogSize, renderOgImage } from "@/lib/og";

export const alt = site.name;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    title: site.name,
    subtitle: "Быстрые программы для Windows, macOS и Linux — без рекламы и слежки",
  });
}

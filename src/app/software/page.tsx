import type { Metadata } from "next";

import { PageHeader } from "@/components/layout/page-header";
import { SoftwareExplorer } from "@/components/software/software-explorer";
import { getAllSoftware } from "@/lib/software";

export const metadata: Metadata = {
  title: "Программы",
  description: "Каталог программ для Windows, macOS и Linux: описание, скриншоты, актуальные и предыдущие версии.",
  alternates: { canonical: "/software" },
};

export default function SoftwarePage() {
  const items = getAllSoftware();

  return (
    <>
      <PageHeader
        eyebrow="Каталог"
        title="Все программы"
        description={`${items.length} утилит для работы и системы. Скачивание без регистрации.`}
      />
      <section className="container-page">
        <SoftwareExplorer items={items} />
      </section>
    </>
  );
}

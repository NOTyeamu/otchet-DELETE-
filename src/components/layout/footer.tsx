import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { navigation, site } from "@/content/site";
import { getAllSoftware } from "@/lib/software";

export function Footer() {
  const programs = getAllSoftware();

  return (
    <footer className="mt-24 border-t border-border">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{site.author.bio}</p>
        </div>

        <FooterColumn title="Программы">
          {programs.map((item) => (
            <FooterLink key={item.slug} href={`/software/${item.slug}`}>
              {item.name}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Сайт">
          {navigation.map((item) => (
            <FooterLink key={item.href} href={item.href}>
              {item.label}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Связь">
          <FooterLink href={`mailto:${site.contacts.email}`}>{site.contacts.email}</FooterLink>
          <FooterLink href={site.contacts.telegram}>Telegram</FooterLink>
          <FooterLink href={site.contacts.github}>GitHub</FooterLink>
        </FooterColumn>
      </div>

      <div className="container-page flex flex-col gap-2 border-t border-border py-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.author.name}
        </span>
        <span>Сделано без трекеров и cookie-баннеров</span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mb-4 text-sm font-medium">{title}</h2>
      <ul className="space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}

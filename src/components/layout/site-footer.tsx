import Link from "next/link";

import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-cream-50">
      <div className="container-page flex flex-col gap-8 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
        <div className="flex flex-col gap-2">
          <p className="font-heading text-lg text-foreground">{siteConfig.fullName}</p>
          <p className="text-sm text-muted-foreground">
            © {currentYear} · Tüm hakları saklıdır.
          </p>
        </div>
        <nav aria-label="Alt menü">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}

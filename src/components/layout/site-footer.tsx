import Link from "next/link";

import { getMapEmbedUrl, getMapUrl, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const currentYear = new Date().getFullYear();
  const mapTitle = `${siteConfig.fullName} konumu`;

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

      <figure className="border-t border-border/60">
        <figcaption className="container-page flex flex-col gap-2 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm leading-relaxed text-muted-foreground">
            <span className="font-medium text-foreground">Konum</span>
            <span aria-hidden className="mx-2">
              ·
            </span>
            {siteConfig.contact.address}
            <span aria-hidden className="mx-2">
              ·
            </span>
            <a
              href={`tel:+${siteConfig.contact.whatsappPhone}`}
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              {siteConfig.contact.phoneDisplay}
            </a>
          </p>
          <a
            href={getMapUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-sm font-medium text-sage-700 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            Google Haritalar&apos;da aç
          </a>
        </figcaption>
        <iframe
          title={mapTitle}
          src={getMapEmbedUrl()}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-72 w-full border-0 sm:h-80 lg:h-96"
        />
      </figure>
    </footer>
  );
}

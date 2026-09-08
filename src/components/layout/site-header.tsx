import Link from "next/link";

import { BrandMark } from "@/components/brand/brand-mark";
import { LotusIcon } from "@/components/brand/lotus-icon";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

/**
 * Yapışkan (sticky), yarı saydam üst navigasyon.
 * Marka imzası kod tabanlı `BrandMark` ile üretilir (raster logo yok, beyaz
 * kutu yok) — sitenin krem arka planıyla doğal biçimde kaynaşır.
 * Mobilde sadece marka + CTA görünür; bağlantılar `md` ile birlikte açılır.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" aria-label={`${siteConfig.fullName} ana sayfa`}>
          <BrandMark variant="horizontal" size="sm" />
        </Link>

        <nav aria-label="Ana menü" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
                >
                  {item.label}
                  {item.label === "Hakkımda" && (
                    <LotusIcon
                      className="size-3.5 text-sage-500"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Button asChild size="lg" variant="accent" className="px-4">
          <Link href={siteConfig.cta.primary.href}>
            {siteConfig.cta.primary.label}
          </Link>
        </Button>
      </div>
    </header>
  );
}

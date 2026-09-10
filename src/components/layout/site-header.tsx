import Image from "next/image";
import Link from "next/link";

import { LotusIcon } from "@/components/brand/lotus-icon";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

/**
 * Yapışkan (sticky), yarı saydam üst navigasyon.
 *
 * Marka logosu orijinal görsel dosyasından render edilir; `mix-blend-multiply`
 * beyaz zemini eritir, böylece logo krem arka planla doğal biçimde kaynaşır
 * (beyaz kutu görünmez). Mobilde sadece logo + CTA görünür; bağlantılar
 * `md` ile birlikte açılır.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex items-center justify-between gap-4 py-3 sm:py-3.5">
        <Link
          href="/"
          className="flex items-center bg-background"
          aria-label={`${siteConfig.fullName} ana sayfa`}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            priority
            className="h-16 w-auto object-contain mix-blend-multiply sm:h-20"
          />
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

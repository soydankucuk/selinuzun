import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

/**
 * Yapışkan (sticky), yarı saydam üst navigasyon.
 * Mobilde sadece logo + CTA görünür; bağlantılar `md` ile birlikte açılır.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center"
          aria-label={`${siteConfig.fullName} ana sayfa`}
        >
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={200}
            height={200}
            priority
            className="h-12 w-auto object-contain sm:h-14"
          />
        </Link>

        <nav aria-label="Ana menü" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-medium text-muted-foreground">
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

        <Button asChild size="lg" className="px-4">
          <Link href={siteConfig.cta.primary.href}>
            {siteConfig.cta.primary.label}
          </Link>
        </Button>
      </div>
    </header>
  );
}

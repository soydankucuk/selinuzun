import Link from "next/link";
import { Leaf } from "lucide-react";

import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

/**
 * Sticky, translucent top navigation.
 * Mobile-first: brand + CTA only on small screens; links appear from `md`.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-heading text-xl font-semibold text-foreground"
          aria-label={`${siteConfig.name} home`}
        >
          <span className="grid size-8 place-items-center rounded-xl bg-sage-100 text-sage-600">
            <Leaf className="size-4" aria-hidden />
          </span>
          {siteConfig.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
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

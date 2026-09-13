import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

import { LeafTrailBackground } from "@/components/brand/leaf-trail-background";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

import { HeroVisual } from "./hero-visual";

const trustSignals = ["Uzman Diyetisyen", "Online & Yüz Yüze", "Kişiye Özel Planlar"];

/**
 * Anasayfa hero bölümü. Server component; animasyonlar `Stagger` üzerinden.
 * Logo yalnızca header'da; bu alan başlık, CTA ve portre kompozisyonuna ayrılır.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      {/* Yaprak izleri bu katmanda kırpılır; ışıma blob'ları dışarıda kalır. */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_10%,var(--color-sage-50),transparent_70%)]"
        />
        <LeafTrailBackground />
      </div>

      <div className="container-page relative py-20 pb-28 sm:py-24 sm:pb-32 lg:pt-32 lg:pb-40">
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <Stagger className="flex flex-col items-start gap-8">
            <StaggerItem>
              <Badge
                variant="secondary"
                className="h-auto gap-1.5 rounded-full bg-sage-100 px-3 py-1.5 text-sage-700 [&>svg]:size-3.5!"
              >
                <Leaf className="size-3.5" aria-hidden />
                Bütünsel Beslenme Danışmanlığı
              </Badge>
            </StaggerItem>

            <StaggerItem>
              <h1
                id="hero-heading"
                className="max-w-[14ch] text-4xl leading-[1.12] font-medium sm:text-5xl lg:text-6xl lg:leading-[1.08]"
              >
                Bedenini besle,{" "}
                <span className="text-gradient-sage inline-block pr-[0.22em] italic">enerjini</span>{" "}
                geri
                kazan.
              </h1>
            </StaggerItem>

            <StaggerItem>
              <p className="max-w-xl text-lg leading-[1.75] text-muted-foreground">
                Yaşam tarzınıza uygun, bilimsel temelli beslenme rehberliği —
                aşırı diyetler ve suçluluk hissi yok. Önce sizi dinleyen, sonra
                size özel bir plan oluşturan bir diyetisyenle birebir çalışın.
              </p>
            </StaggerItem>

            <StaggerItem className="flex w-full flex-col gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center">
              <Button asChild size="xl" variant="accent">
                <Link href={siteConfig.cta.hero.href}>
                  {siteConfig.cta.hero.label}
                  <ArrowRight data-icon="inline-end" aria-hidden />
                </Link>
              </Button>
              <Button asChild size="xl" variant="outline">
                <Link href={siteConfig.cta.secondary.href}>
                  {siteConfig.cta.secondary.label}
                </Link>
              </Button>
            </StaggerItem>

            <StaggerItem>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                {trustSignals.map((signal) => (
                  <li key={signal} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="size-1.5 rounded-full bg-terracotta-500"
                    />
                    {signal}
                  </li>
                ))}
              </ul>
            </StaggerItem>
          </Stagger>

          <HeroVisual />
        </div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-linear-to-b from-transparent to-cream-50 sm:h-24"
      />
    </section>
  );
}

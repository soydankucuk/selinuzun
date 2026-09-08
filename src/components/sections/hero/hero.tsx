import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

import { LeafTrailBackground } from "@/components/brand/leaf-trail-background";
import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

import { HeroVisual } from "./hero-visual";

const trustSignals = ["Uzman Diyetisyen", "Online & Yüz Yüze", "Kişiye Özel Planlar"];

/**
 * Anasayfa hero bölümü. Server component; animasyonlar `FadeIn` üzerinden.
 * Düzen: mobilde tek sütun, `lg` ile birlikte iki sütun.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Yumuşak radyal arka plan */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_10%,var(--color-sage-50),transparent_70%)]"
      />
      {/* İmzadaki kıvrım çizgisinin devamı gibi akan soyut yaprak izleri */}
      <LeafTrailBackground />

      <div className="container-page relative py-16 sm:py-20 lg:py-28">
        <FadeIn className="mb-12 flex justify-center lg:mb-16">
          <Image
            src={siteConfig.logo.src}
            alt={siteConfig.logo.alt}
            width={siteConfig.logo.width}
            height={siteConfig.logo.height}
            priority
            className="h-24 w-auto object-contain mix-blend-multiply sm:h-32 lg:h-40"
          />
        </FadeIn>

        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="flex flex-col items-start gap-6">
          <FadeIn>
            <Badge
              variant="secondary"
              className="h-auto gap-1.5 rounded-full bg-sage-100 px-3 py-1.5 text-sage-700 [&>svg]:size-3.5!"
            >
              <Leaf className="size-3.5" aria-hidden />
              Bütünsel Beslenme Danışmanlığı
            </Badge>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1
              id="hero-heading"
              className="text-4xl leading-[1.1] font-medium sm:text-5xl lg:text-6xl"
            >
              Bedenini besle,{" "}
              <span className="text-gradient-sage italic">enerjini</span> geri
              kazan.
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Yaşam tarzınıza uygun, bilimsel temelli beslenme rehberliği —
              aşırı diyetler ve suçluluk hissi yok. Önce sizi dinleyen, sonra
              size özel bir plan oluşturan bir diyetisyenle birebir çalışın.
            </p>
          </FadeIn>

          <FadeIn
            delay={0.3}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Button asChild size="xl">
              <Link href={siteConfig.cta.primary.href}>
                {siteConfig.cta.primary.label}
                <ArrowRight data-icon="inline-end" aria-hidden />
              </Link>
            </Button>
            <Button asChild size="xl" variant="outline">
              <Link href={siteConfig.cta.secondary.href}>
                {siteConfig.cta.secondary.label}
              </Link>
            </Button>
          </FadeIn>

          <FadeIn delay={0.4}>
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
          </FadeIn>
          </div>

          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

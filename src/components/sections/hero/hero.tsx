import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

import { HeroVisual } from "./hero-visual";

const trustSignals = [
  "Registered dietitian",
  "Online & in-person",
  "Personalised plans",
];

/**
 * Landing hero. Server component; motion is delegated to `FadeIn`.
 * Layout: single column on mobile, two columns from `lg`.
 */
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Soft radial backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_10%,var(--color-sage-50),transparent_70%)]"
      />

      <div className="container-page relative grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        <div className="flex flex-col items-start gap-6">
          <FadeIn>
            <Badge
              variant="secondary"
              className="h-auto gap-1.5 rounded-full bg-sage-100 px-3 py-1.5 text-sage-700 [&>svg]:size-3.5!"
            >
              <Leaf className="size-3.5" aria-hidden />
              Holistic nutrition coaching
            </Badge>
          </FadeIn>

          <FadeIn delay={0.1}>
            <h1
              id="hero-heading"
              className="text-4xl leading-[1.1] font-medium sm:text-5xl lg:text-6xl"
            >
              Nourish your body.{" "}
              <span className="text-gradient-sage italic">Reclaim</span> your
              energy.
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
              Evidence-based nutrition guidance that fits your lifestyle — no
              extremes, no guilt. Work one-on-one with a dietitian who listens
              first and builds a plan around you.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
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
    </section>
  );
}

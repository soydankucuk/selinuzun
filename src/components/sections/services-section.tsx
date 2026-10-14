import Link from "next/link";
import { ArrowRight, Building2, Flower2, HeartPulse, Scale, Users } from "lucide-react";

import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { homeServices } from "@/lib/home-content";

const serviceIcons = {
  "ideal-agirlik": Scale,
  "hastaliklarda-beslenme": HeartPulse,
  "ozel-donemler": Flower2,
  "cocuk-ve-ergen": Users,
  kurumsal: Building2,
} as const;

export function ServicesSection() {
  return (
    <section
      id="hizmetler"
      aria-labelledby="hizmetler-heading"
      className="relative bg-cream-50"
    >
      <div className="container-page py-20 sm:py-24 lg:py-32">
        <FadeIn inView>
          <SectionHeading
            id="hizmetler-heading"
            align="center"
            eyebrow="Hizmetler"
            title="Danışmanlıklar"
          />
        </FadeIn>

        <Stagger
          inView
          delay={0.12}
          className="mt-14 grid gap-6 md:grid-cols-2 xl:mt-16 xl:grid-cols-6 xl:gap-8"
        >
          {homeServices.map((service, index) => {
            const Icon = serviceIcons[service.slug];

            return (
              <StaggerItem
                key={service.slug}
                className={index < 3 ? "h-full xl:col-span-2" : "h-full xl:col-span-3"}
              >
                <article className="group flex h-full flex-col rounded-3xl border border-border/60 bg-card p-8 shadow-soft transition-all duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:shadow-soft-lg">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-100 text-sage-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-6 font-heading text-2xl font-medium text-balance">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="mt-8 w-fit rounded-xl"
                  >
                    <Link href={service.href}>
                      Randevu Al
                      <ArrowRight data-icon="inline-end" aria-hidden />
                    </Link>
                  </Button>
                </article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

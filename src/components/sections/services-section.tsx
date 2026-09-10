import Link from "next/link";
import { ArrowRight, Leaf, Scale, Video } from "lucide-react";

import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { homeServices } from "@/lib/home-content";

const serviceIcons = {
  "kilo-yonetimi": Scale,
  "butunsel-beslenme": Leaf,
  "online-danismanlik": Video,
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
            title="Size eşlik eden üç yol"
            description="Her plan; tempo, damak tadı ve yaşam gerçekliğinizle konuşur. Aşağıdan başlayın, randevuda derinleşelim."
          />
        </FadeIn>

        <Stagger
          inView
          delay={0.12}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8"
        >
          {homeServices.map((service) => {
            const Icon = serviceIcons[service.slug];

            return (
              <StaggerItem key={service.slug} className="h-full">
                <article className="group flex h-full flex-col rounded-3xl border border-border/60 bg-card p-8 shadow-soft transition-all duration-300 ease-[var(--ease-out-soft)] hover:-translate-y-1.5 hover:shadow-soft-lg">
                  <span className="grid size-12 place-items-center rounded-2xl bg-sage-100 text-sage-600">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <p className="mt-6 text-xs font-medium tracking-[0.16em] text-terracotta-600 uppercase">
                    {service.eyebrow}
                  </p>
                  <h3 className="mt-2 font-heading text-2xl font-medium">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-muted-foreground">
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

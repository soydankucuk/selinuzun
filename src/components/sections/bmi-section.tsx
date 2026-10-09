import { FadeIn } from "@/components/motion/fade-in";
import { BmiCalculator } from "@/components/sections/bmi-calculator";
import { SectionHeading } from "@/components/sections/section-heading";

export function BmiSection() {
  return (
    <section id="bki" aria-labelledby="bki-heading" className="relative bg-background">
      <div className="container-page grid items-start gap-12 py-20 sm:py-24 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:py-32">
        <FadeIn inView>
          <SectionHeading
            id="bki-heading"
            eyebrow="Hesaplayıcı"
            title="Beden kitle endeksi"
            description="Boy ve kilonuzu girin. Sonuç bir tarama; tanı değil. 18 yaş ve üzeri yetişkinler içindir."
          />
        </FadeIn>
        <FadeIn inView delay={0.1}>
          <BmiCalculator />
        </FadeIn>
      </div>
    </section>
  );
}

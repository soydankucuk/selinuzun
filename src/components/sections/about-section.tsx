import { DietitianPortrait } from "@/components/brand/dietitian-portrait";
import { FadeIn } from "@/components/motion/fade-in";
import { homeAbout } from "@/lib/home-content";

export function AboutSection() {
  return (
    <section
      id="hakkimda"
      aria-labelledby="hakkimda-heading"
      className="relative overflow-hidden bg-sage-50/70"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_80%_20%,var(--color-cream-50),transparent_70%)]"
      />

      <div className="container-page relative grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-32">
        <FadeIn inView distance={28} className="mx-auto w-full max-w-md lg:max-w-none">
          <DietitianPortrait className="aspect-4/5 w-full" />
        </FadeIn>

        <FadeIn inView delay={0.1} className="flex flex-col gap-6">
          <p className="text-xs font-medium tracking-[0.18em] text-sage-600 uppercase">
            {homeAbout.eyebrow}
          </p>
          <h2
            id="hakkimda-heading"
            className="text-3xl font-medium sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
          >
            {homeAbout.heading}
          </h2>
          {homeAbout.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-xl text-lg leading-[1.75] text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </FadeIn>
      </div>
    </section>
  );
}

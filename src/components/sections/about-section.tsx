import { Camera } from "lucide-react";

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
          <div className="relative aspect-4/5 overflow-hidden rounded-[3rem_5rem_3rem_5rem] shadow-soft-lg ring-1 ring-cream-50/80">
            <div className="flex h-full flex-col items-center justify-center bg-linear-to-br from-sage-200 via-cream-200 to-terracotta-100 px-10 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-cream-50/80 text-sage-600 shadow-soft">
                <Camera className="size-6" aria-hidden />
              </span>
              <p className="mt-5 max-w-[16ch] font-heading text-xl leading-snug text-sage-700/80 italic sm:text-2xl">
                Portre burada yer alacak
              </p>
            </div>
          </div>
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

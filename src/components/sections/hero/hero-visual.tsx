import { CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";

/**
 * Decorative right-hand composition: organic gradient shapes + floating trust cards.
 * Replace the central shape with a real photo (`next/image`) once assets exist.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-4/5 w-full max-w-md lg:max-w-none">
      {/* Ambient blobs */}
      <div
        aria-hidden
        className="absolute -top-8 -right-8 size-56 rounded-full bg-terracotta-100 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-10 -left-10 size-64 rounded-full bg-sage-200/70 blur-3xl"
      />

      {/* Image placeholder (organic shape) */}
      <FadeIn delay={0.2} distance={24} className="relative h-full">
        <div className="h-full w-full overflow-hidden rounded-[3rem_5rem_3rem_5rem] bg-linear-to-br from-sage-200 via-cream-200 to-terracotta-100 shadow-soft-lg">
          <div className="flex h-full items-center justify-center p-10 text-center">
            <p className="max-w-xs font-heading text-2xl leading-snug text-sage-700/80 italic sm:text-3xl">
              &ldquo;Food should feel like care, not control.&rdquo;
            </p>
          </div>
        </div>
      </FadeIn>

      {/* Floating cards */}
      <FadeIn
        delay={0.5}
        distance={20}
        className="absolute top-8 left-2 sm:-left-10"
      >
        <TrustCard
          icon={<CalendarCheck className="size-5" aria-hidden />}
          title="Next available"
          subtitle="Tomorrow, 10:30"
          tone="sage"
        />
      </FadeIn>

      <FadeIn
        delay={0.7}
        distance={20}
        className="absolute right-2 bottom-16 sm:-right-8"
      >
        <TrustCard
          icon={<HeartHandshake className="size-5" aria-hidden />}
          title="500+ clients"
          subtitle="Guided with care"
          tone="terracotta"
        />
      </FadeIn>

      <FadeIn
        delay={0.9}
        distance={20}
        className="absolute -bottom-4 left-8 hidden sm:block"
      >
        <TrustCard
          icon={<Sparkles className="size-5" aria-hidden />}
          title="No crash diets"
          subtitle="Sustainable habits only"
          tone="sage"
        />
      </FadeIn>
    </div>
  );
}

type TrustCardProps = {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  tone: "sage" | "terracotta";
};

const toneStyles: Record<TrustCardProps["tone"], string> = {
  sage: "bg-sage-100 text-sage-600",
  terracotta: "bg-terracotta-100 text-terracotta-600",
};

function TrustCard({ icon, title, subtitle, tone }: TrustCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border/60 bg-card/90 px-4 py-3 shadow-soft backdrop-blur">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${toneStyles[tone]}`}
      >
        {icon}
      </span>
      <div className="leading-tight">
        <p className="text-sm font-semibold">{title}</p>
        <p className="text-xs text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

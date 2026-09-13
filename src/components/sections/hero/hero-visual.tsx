import { CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";

import { DietitianPortrait } from "@/components/brand/dietitian-portrait";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";

/**
 * Sağ taraftaki görsel kompozisyon: diyetisyenin fotoğrafı (veya yer tutucu) +
 * güven veren bilgi kartları.
 */
export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-4/5 w-full max-w-lg overflow-visible lg:max-w-none">
      <div
        aria-hidden
        className="absolute -top-12 -right-6 size-64 rounded-full bg-terracotta-100 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute bottom-4 -left-8 size-72 rounded-full bg-sage-200/70 blur-3xl"
      />

      <FadeIn delay={0.18} distance={28} className="relative h-full">
        <DietitianPortrait priority className="h-full w-full" />
      </FadeIn>

      <Stagger
        delay={0.42}
        stagger={0.16}
        className="pointer-events-none absolute inset-0 z-10"
      >
        <StaggerItem className="absolute top-8 left-2 sm:-left-10">
          <TrustCard
            icon={<CalendarCheck className="size-5" aria-hidden />}
            title="En yakın randevu"
            subtitle="Yarın, 10:30"
            tone="sage"
          />
        </StaggerItem>

        <StaggerItem className="absolute right-2 bottom-16 sm:-right-8">
          <TrustCard
            icon={<HeartHandshake className="size-5" aria-hidden />}
            title="500+ danışan"
            subtitle="Özenle yönlendirildi"
            tone="terracotta"
          />
        </StaggerItem>

        <StaggerItem className="absolute -bottom-4 left-8 hidden sm:block">
          <TrustCard
            icon={<Sparkles className="size-5" aria-hidden />}
            title="Şok diyet yok"
            subtitle="Sadece sürdürülebilir alışkanlıklar"
            tone="sage"
          />
        </StaggerItem>
      </Stagger>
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
    <div className="pointer-events-auto flex items-center gap-3 rounded-2xl border border-border/60 bg-card/90 px-4 py-3 shadow-soft backdrop-blur">
      <span
        className={`grid size-10 shrink-0 place-items-center rounded-xl ${toneStyles[tone]}`}
      >
        {icon}
      </span>
      <div className="leading-tight">
        <p className="text-sm leading-snug font-semibold">{title}</p>
        <p className="text-xs leading-relaxed text-muted-foreground">{subtitle}</p>
      </div>
    </div>
  );
}

import { CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";
import { cn } from "cn";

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
        {/* Mobilde portre kartı dar olduğu için üst kart, saç çizgisinin
            üstünde kalacak şekilde küçültülüp yukarı taşınır; yüz her zaman
            açıkta kalır. sm ve üstünde orijinal, daha büyük yerleşim döner. */}
        <StaggerItem className="absolute top-1 left-1 sm:top-8 sm:-left-10">
          <TrustCard
            icon={<CalendarCheck className="size-4 sm:size-5" aria-hidden />}
            title="En yakın randevu"
            subtitle="Yarın, 10:30"
            tone="sage"
            compact
          />
        </StaggerItem>

        <StaggerItem className="absolute right-1 bottom-3 sm:right-2 sm:bottom-16 sm:-right-8">
          <TrustCard
            icon={<HeartHandshake className="size-4 sm:size-5" aria-hidden />}
            title="500+ danışan"
            subtitle="Özenle yönlendirildi"
            tone="terracotta"
            compact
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
  /** Mobilde daha küçük dolgu/tipografi — portredeki yüz alanını korur. */
  compact?: boolean;
};

const toneStyles: Record<TrustCardProps["tone"], string> = {
  sage: "bg-sage-100 text-sage-600",
  terracotta: "bg-terracotta-100 text-terracotta-600",
};

function TrustCard({ icon, title, subtitle, tone, compact = false }: TrustCardProps) {
  return (
    <div
      className={cn(
        "pointer-events-auto flex items-center rounded-2xl border border-border/60 bg-card/90 shadow-soft backdrop-blur",
        compact ? "gap-2 px-2.5 py-1.5 sm:gap-3 sm:px-4 sm:py-3" : "gap-3 px-4 py-3",
      )}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-xl",
          compact ? "size-7 sm:size-10" : "size-10",
          toneStyles[tone],
        )}
      >
        {icon}
      </span>
      <div className="leading-tight">
        <p
          className={cn(
            "font-semibold",
            compact ? "text-[0.7rem] leading-snug sm:text-sm" : "text-sm leading-snug",
          )}
        >
          {title}
        </p>
        <p
          className={cn(
            "text-muted-foreground",
            compact
              ? "text-[0.6rem] leading-tight sm:text-xs sm:leading-relaxed"
              : "text-xs leading-relaxed",
          )}
        >
          {subtitle}
        </p>
      </div>
    </div>
  );
}

import fs from "node:fs";
import path from "node:path";

import Image from "next/image";
import { Camera, CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";

/**
 * Selin'in profesyonel fotoğrafı buraya eklenecek.
 * Dosyayı `public/images/selin-uzun.jpg` (veya .jpeg / .png) olarak
 * eklediğinde bu bileşen otomatik olarak gerçek fotoğrafı gösterir —
 * kod değişikliği gerekmez.
 */
const PORTRAIT_CANDIDATES = [
  "selin-uzun.jpg",
  "selin-uzun.jpeg",
  "selin-uzun.png",
  "selin-uzun.webp",
];

function findPortraitSrc(): string | null {
  for (const filename of PORTRAIT_CANDIDATES) {
    const absolutePath = path.join(process.cwd(), "public", "images", filename);
    if (fs.existsSync(absolutePath)) {
      return `/images/${filename}`;
    }
  }
  return null;
}

/**
 * Sağ taraftaki görsel kompozisyon: diyetisyenin fotoğrafı (veya yer tutucu) +
 * güven veren bilgi kartları.
 */
export function HeroVisual() {
  const portraitSrc = findPortraitSrc();

  return (
    <div className="relative mx-auto aspect-4/5 w-full max-w-md lg:max-w-none">
      {/* Işıltılı arka plan lekeleri */}
      <div
        aria-hidden
        className="absolute -top-8 -right-8 size-56 rounded-full bg-terracotta-100 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-10 -left-10 size-64 rounded-full bg-sage-200/70 blur-3xl"
      />

      <FadeIn delay={0.2} distance={24} className="relative h-full">
        <div className="relative h-full w-full overflow-hidden rounded-[3rem_5rem_3rem_5rem] shadow-soft-lg">
          {portraitSrc ? (
            <Image
              src={portraitSrc}
              alt="Diyetisyen Selin Uzun"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-5 bg-linear-to-br from-sage-200 via-cream-200 to-terracotta-100 p-10 text-center">
              <span className="grid size-16 place-items-center rounded-full bg-cream-50/80 text-sage-600 shadow-soft">
                <Camera className="size-7" aria-hidden />
              </span>
              <p className="max-w-xs font-heading text-2xl leading-snug text-sage-700/80 italic sm:text-3xl">
                &ldquo;Beslenme; kontrol değil, şefkat olmalı.&rdquo;
              </p>
              <p className="text-xs font-medium tracking-wide text-sage-700/60 uppercase">
                Selin Uzun&apos;un fotoğrafı yakında burada
              </p>
            </div>
          )}
        </div>
      </FadeIn>

      {/* Yüzen bilgi kartları */}
      <FadeIn delay={0.5} distance={20} className="absolute top-8 left-2 sm:-left-10">
        <TrustCard
          icon={<CalendarCheck className="size-5" aria-hidden />}
          title="En yakın randevu"
          subtitle="Yarın, 10:30"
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
          title="500+ danışan"
          subtitle="Özenle yönlendirildi"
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
          title="Şok diyet yok"
          subtitle="Sadece sürdürülebilir alışkanlıklar"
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

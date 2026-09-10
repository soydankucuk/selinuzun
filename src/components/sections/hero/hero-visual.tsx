import fs from "node:fs";
import path from "node:path";

import Image from "next/image";
import { Camera, CalendarCheck, HeartHandshake, Sparkles } from "lucide-react";

import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";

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
        <div className="relative h-full w-full overflow-hidden rounded-[3rem_5rem_3rem_5rem] shadow-soft-lg ring-1 ring-cream-50/70">
          {portraitSrc ? (
            <Image
              src={portraitSrc}
              alt="Diyetisyen Selin Uzun"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top"
            />
          ) : (
            <div className="relative flex h-full min-h-[28rem] items-center justify-center bg-linear-to-br from-sage-200 via-cream-200 to-terracotta-100 px-12 py-28 text-center sm:px-16 sm:py-32">
              <div className="absolute top-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2">
                <span className="grid size-12 place-items-center rounded-full bg-cream-50/80 text-sage-600 shadow-soft">
                  <Camera className="size-5" aria-hidden />
                </span>
                <p className="text-[0.65rem] font-medium tracking-[0.16em] text-sage-700/55 uppercase">
                  Portre yakında
                </p>
              </div>
              <blockquote className="max-w-[16ch]">
                <p className="font-heading text-2xl leading-[1.45] text-sage-700/85 italic sm:text-3xl sm:leading-[1.4]">
                  &ldquo;Beslenme; kontrol değil, şefkat olmalı.&rdquo;
                </p>
              </blockquote>
            </div>
          )}
        </div>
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

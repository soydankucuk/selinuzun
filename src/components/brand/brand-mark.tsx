"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

import { LotusIcon } from "./lotus-icon";

type BrandMarkProps = {
  /** `stacked`: büyük, ortalanmış (Hero için). `horizontal`: kompakt, tek satır (Header için). */
  variant?: "stacked" | "horizontal";
  size?: "sm" | "md" | "lg";
  /** İmza altındaki dekoratif kıvrım çizgisini göster/gizle. */
  showFlourish?: boolean;
  className?: string;
};

const SIZES = {
  stacked: {
    sm: { icon: "size-10", script: "text-3xl", caps: "text-[0.65rem]", gap: "gap-2" },
    md: { icon: "size-14", script: "text-4xl sm:text-5xl", caps: "text-xs", gap: "gap-3" },
    lg: { icon: "size-16 sm:size-20", script: "text-5xl sm:text-6xl lg:text-7xl", caps: "text-sm", gap: "gap-4" },
  },
  horizontal: {
    sm: { icon: "size-8", script: "text-xl", caps: "text-[0.5rem]", gap: "" },
    md: { icon: "size-9", script: "text-2xl", caps: "text-[0.55rem]", gap: "" },
    lg: { icon: "size-11", script: "text-3xl", caps: "text-[0.6rem]", gap: "" },
  },
} as const;

/**
 * Marka imzası: lotus ikonu + el yazısı isim + serif alt başlık.
 *
 * Orijinal PNG logonun beyaz arka planlı, düz yerleştirilmiş halinin yerini
 * alır. Tüm parçalar (ikon, tipografi, kıvrım çizgisi) koddan üretildiği için
 * sitenin arka plan rengiyle sorunsuz kaynaşır ve her boyutta net kalır.
 */
export function BrandMark({
  variant = "stacked",
  size = "md",
  showFlourish = variant === "stacked",
  className,
}: BrandMarkProps) {
  const shouldReduceMotion = useReducedMotion();
  const s = SIZES[variant][size];

  if (variant === "horizontal") {
    return (
      <span className={cn("inline-flex items-center gap-2.5", className)}>
        <LotusIcon className={cn(s.icon, "shrink-0 text-sage-500")} />
        <span className="flex flex-col leading-none">
          <span className={cn("font-script leading-none text-terracotta-600", s.script)}>
            Selin Uzun
          </span>
          <span
            className={cn(
              "font-heading leading-none font-medium tracking-[0.22em] text-terracotta-500/80 uppercase",
              s.caps,
            )}
          >
            Diyetisyen
          </span>
        </span>
      </span>
    );
  }

  return (
    <span
      className={cn(
        "relative inline-flex flex-col items-center text-center",
        s.gap,
        className,
      )}
    >
      <LotusIcon className={cn(s.icon, "text-sage-500")} />
      <span className={cn("font-script leading-none text-terracotta-600", s.script)}>
        Selin Uzun
      </span>
      <span
        className={cn(
          "font-heading leading-none font-medium tracking-[0.4em] text-terracotta-600/85 uppercase",
          s.caps,
        )}
      >
        Diyetisyen
      </span>

      {showFlourish && (
        <svg
          viewBox="0 0 320 36"
          className="mt-1 h-6 w-48 text-terracotta-500 sm:w-64"
          fill="none"
          aria-hidden
        >
          <motion.path
            d="M4 6C40 24 78 24 108 10C146 -8 186 28 224 18C250 11 272 22 298 13C306 10 312 12 316 17"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            initial={shouldReduceMotion ? undefined : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.3, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
      )}
    </span>
  );
}

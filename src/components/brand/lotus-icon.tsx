import type { SVGProps } from "react";

/**
 * Geometrik lotus/nilüfer ikonu.
 *
 * Orijinal logodaki çizgisel çiçek motifinin kod tabanlı (SVG) yeniden
 * yorumudur — bir raster görüntü değildir, dolayısıyla her boyutta net
 * kalır ve `currentColor` ile (örn. `text-sage-500`) renklendirilebilir.
 */
export function LotusIcon({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      {/* Taban yaprakları */}
      <path
        d="M50 84C39 83 29 75 25 63C37 64 47 71 51 82Z"
        fill="currentColor"
        opacity="0.45"
      />
      <path
        d="M50 84C61 83 71 75 75 63C63 64 53 71 49 82Z"
        fill="currentColor"
        opacity="0.45"
      />

      {/* Dış taç yaprakları — yuvarlak, iç bükey "petal" formu, 6 yönde döndürülmüş */}
      {[30, 90, 150, 210, 270, 330].map((angle, i) => (
        <path
          key={angle}
          d="M50 62C36 50 34 32 50 14C66 32 64 50 50 62Z"
          fill="currentColor"
          opacity={i % 2 === 0 ? 0.55 : 0.4}
          transform={`rotate(${angle} 50 62)`}
        />
      ))}

      {/* İç taç yaprakları — daha küçük, daha koyu, öne çıkan katman */}
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path
          key={angle}
          d="M50 62C41 53 40 40 50 26C60 40 59 53 50 62Z"
          fill="currentColor"
          opacity="0.9"
          transform={`rotate(${angle} 50 62)`}
        />
      ))}

      {/* Merkez */}
      <circle cx="50" cy="62" r="3" fill="currentColor" />
    </svg>
  );
}

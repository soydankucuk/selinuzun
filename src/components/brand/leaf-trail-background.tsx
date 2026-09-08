const LEAF_PATH = "M0 13C1 5 7 0 16 0C12 7 6 12 0 13Z";

type Leaf = { x: number; y: number; rotate: number; scale: number; opacity: number };

/**
 * Hero arka planı için soyut, dağınık yaprak izleri.
 *
 * `BrandMark`'ın imza altındaki kıvrım çizgisinin doğal bir devamı gibi
 * hissettirmesi için sage yeşili, düşük opaklıklı ve tamamen dekoratiftir
 * (`aria-hidden`, `pointer-events-none`).
 */
const LEAVES: Leaf[] = [
  { x: 90, y: 40, rotate: -15, scale: 1.4, opacity: 0.16 },
  { x: 180, y: 20, rotate: 25, scale: 1, opacity: 0.14 },
  { x: 260, y: 70, rotate: -40, scale: 1.2, opacity: 0.12 },
  { x: 60, y: 130, rotate: 60, scale: 0.9, opacity: 0.1 },
  { x: 1000, y: 60, rotate: 200, scale: 1.3, opacity: 0.14 },
  { x: 1080, y: 140, rotate: 140, scale: 1, opacity: 0.12 },
  { x: 950, y: 190, rotate: 260, scale: 0.8, opacity: 0.1 },
  { x: 140, y: 560, rotate: 100, scale: 1.1, opacity: 0.12 },
  { x: 1050, y: 580, rotate: -60, scale: 1.2, opacity: 0.12 },
  { x: 640, y: 610, rotate: 20, scale: 0.9, opacity: 0.1 },
];

export function LeafTrailBackground() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1200 700"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-sage-500"
    >
      <path
        d="M-50 90C150 30 320 150 520 85C720 20 900 40 1250 100"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.16"
      />
      <path
        d="M-50 560C220 500 400 610 640 540C880 470 1000 520 1250 580"
        stroke="currentColor"
        strokeWidth="1.5"
        fill="none"
        opacity="0.14"
      />

      {LEAVES.map((leaf, index) => (
        <path
          key={index}
          d={LEAF_PATH}
          fill="currentColor"
          opacity={leaf.opacity}
          transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.scale})`}
        />
      ))}
    </svg>
  );
}

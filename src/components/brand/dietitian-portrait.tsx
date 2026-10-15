import Image from "next/image";
import { cn } from "cn";

/**
 * Organik çerçeveli klinik fotoğrafı. Çerçeve 4:5, kaynak 3:4 olduğu için
 * kenarlardan hafif kırpılır; yüz ortada kalır.
 */
export function DietitianPortrait({
  priority = false,
  sizes = "(min-width: 1024px) 36vw, 90vw",
  className,
}: {
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[3rem_5rem_3rem_5rem] bg-linear-to-br from-sage-200 via-cream-200 to-terracotta-100 shadow-soft-lg ring-1 ring-cream-50/70",
        className,
      )}
    >
      <Image
        src="/images/selin-uzun.jpg"
        alt="Diyetisyen Selin Uzun"
        fill
        priority={priority}
        sizes={sizes}
        className="object-cover object-center"
      />
    </div>
  );
}

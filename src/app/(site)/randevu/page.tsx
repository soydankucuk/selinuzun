import type { Metadata } from "next";

import { BookingForm } from "@/components/booking/booking-form";
import { FadeIn } from "@/components/motion/fade-in";
import { getBookingServices } from "@/lib/booking/services";

export const metadata: Metadata = {
  title: "Randevu Al",
  description:
    "Diyetisyen Selin Uzun ile online veya yüz yüze randevu talebinizi birkaç adımda oluşturun.",
};

export default async function RandevuPage() {
  const services = await getBookingServices();

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_0%,var(--color-sage-50),transparent_70%)]"
      />

      <div className="container-page relative flex flex-col gap-10">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h1 className="text-3xl font-medium sm:text-4xl">
            Randevunuzu Oluşturun
          </h1>
          <p className="mt-3 text-lg leading-relaxed text-muted-foreground">
            Üç adımda hizmetinizi, tarihinizi ve bilgilerinizi paylaşın;
            talebiniz en kısa sürede onaylansın.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          {services.length > 0 ? (
            <BookingForm services={services} />
          ) : (
            <p className="mx-auto max-w-md rounded-2xl bg-muted/50 px-6 py-10 text-center text-sm text-muted-foreground">
              Şu anda randevu alınabilecek bir hizmet bulunmuyor. Lütfen daha
              sonra tekrar deneyin.
            </p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}

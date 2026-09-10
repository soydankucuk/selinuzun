import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { Button } from "@/components/ui/button";

export function SuccessStep({ message }: { message?: string }) {
  return (
    <FadeIn className="mx-auto flex max-w-md flex-col items-center gap-4 rounded-3xl border border-sage-200 bg-sage-50 px-8 py-12 text-center">
      <span className="flex size-14 items-center justify-center rounded-full bg-sage-500 text-cream-50">
        <CheckCircle2 className="size-7" aria-hidden />
      </span>
      <h2 className="font-heading text-2xl font-medium text-foreground">
        Talebiniz alındı!
      </h2>
      <p className="text-muted-foreground">
        {message ?? "Randevu talebiniz alındı, en kısa sürede onaylanacaktır."}
      </p>
      <p className="text-sm text-muted-foreground">
        Onaylandığında bildirdiğiniz telefon numarası üzerinden size dönüş
        yapılacaktır.
      </p>
      <Button asChild variant="outline" size="lg" className="mt-2">
        <Link href="/">Anasayfaya Dön</Link>
      </Button>
    </FadeIn>
  );
}

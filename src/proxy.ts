import { type NextRequest } from "next/server";

import { updateSession } from "@/lib/supabase/middleware";

/**
 * Next.js 16'da `middleware.ts` yerine proje kökünde (veya `src/` altında)
 * `proxy.ts` kullanılır — davranış aynıdır, sadece isim değişti.
 * (bkz. node_modules/next/dist/docs/01-app/01-getting-started/16-proxy.md)
 *
 * Her istekte çalışır ve Supabase Auth oturumunu tazeler; bu olmadan
 * Server Component'lerdeki oturumlar rastgele süresi dolabilir.
 */
export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Şunlar HARİÇ tüm istek yollarında çalış:
     * - _next/static (statik dosyalar)
     * - _next/image (görsel optimizasyonu)
     * - favicon.ico, sitemap.xml, robots.txt
     * - resim uzantılı public dosyalar (.svg, .png, .jpg, .jpeg, .gif, .webp)
     */
    "/((?!_next/static|_next/image|favicon\\.ico|sitemap\\.xml|robots\\.txt|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};

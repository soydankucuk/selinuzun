import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * `src/proxy.ts` tarafından her istekte çağrılır.
 *
 * Görevi:
 * 1. Supabase Auth token'ını yeniler (gerekirse) — `getClaims()` ile.
 * 2. Yenilenmiş çerezleri hem gelen `request`'e hem de dönen `response`'a yazar,
 *    böylece Server Component'ler eski/süresi dolmuş bir token okumaz.
 * 3. Basit "optimistic" rota koruması yapar: `/admin` altındaki yönetici
 *    sayfalarına oturumu olmayan kullanıcıları `/login` sayfasına yönlendirir.
 *
 * Not: Bu sadece "optimistic" bir kontroldür (hızlı, DB'ye gitmez). Gerçek
 * yetki kontrolü — bir kullanıcının admin olup olmadığı — RLS politikaları ve
 * her Server Action/Route Handler içinde ayrıca yapılmalıdır. Proxy tek
 * savunma hattı DEĞİLDİR.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value),
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options),
          );
        },
      },
    },
  );

  // ÖNEMLİ: `createServerClient` ile `getClaims()` arasında kod çalıştırma.
  // Basit bir hata, kullanıcıların rastgele oturumdan atılması gibi
  // debug'ı çok zor sorunlara yol açabilir.
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  const { pathname } = request.nextUrl;
  const isAdminRoute = pathname.startsWith("/admin");
  const isAuthRoute = pathname.startsWith("/login");

  if (isAdminRoute && !user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (isAuthRoute && user) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // ÖNEMLİ: `supabaseResponse` nesnesini olduğu gibi döndür.
  // Yeni bir `NextResponse.next()`/`NextResponse.redirect()` oluşturursan
  // yenilenmiş çerezleri kaybedersin ve kullanıcılar oturumdan atılabilir.
  return supabaseResponse;
}

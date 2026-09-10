import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server Component'ler, Server Action'lar ve Route Handler'larda kullanılacak
 * Supabase istemcisi.
 *
 * Her istek için yeniden oluşturulmalıdır (bu yüzden bir fonksiyon olarak
 * tanımlı, singleton değildir) — çünkü her isteğin kendi çerezlerini (auth
 * oturumunu) okuması gerekir.
 *
 * Next.js 16'da `cookies()` asenkron olduğu için bu fonksiyon da `async`.
 *
 * Server Component'ler çerez YAZAMAZ (Next.js kısıtlaması); bu yüzden
 * `setAll` bir `try/catch` içine alınmıştır. Oturum yenileme (token refresh)
 * asıl olarak `proxy.ts` tarafından, her istekte, yapılır — bu client sadece
 * o yenilenmiş çerezleri okur.
 *
 * Kullanım:
 * ```ts
 * import { createClient } from "@/lib/supabase/server";
 *
 * export default async function Page() {
 *   const supabase = await createClient();
 *   const { data } = await supabase.from("services").select("*");
 *   // ...
 * }
 * ```
 */
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // `setAll` bir Server Component içinden çağrıldı.
            // Oturum yenilemesini `proxy.ts` zaten yaptığı için bu güvenle
            // yok sayılabilir.
          }
        },
      },
    },
  );
}

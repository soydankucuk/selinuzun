import { createBrowserClient } from "@supabase/ssr";

/**
 * Client Component'lerde kullanılacak Supabase istemcisi.
 *
 * `createBrowserClient` singleton'dır — bu fonksiyonu kaç kez çağırırsan
 * çağır, tarayıcıda tek bir bağlantı örneği kullanılır. Her component'te
 * ihtiyaç oldukça çağırmak güvenlidir.
 *
 * Kullanım:
 * ```ts
 * "use client";
 * import { createClient } from "@/lib/supabase/client";
 *
 * const supabase = createClient();
 * const { data } = await supabase.from("services").select("*");
 * ```
 */
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}

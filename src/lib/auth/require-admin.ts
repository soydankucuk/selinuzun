import "server-only";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type AdminProfile = {
  id: string;
  fullName: string | null;
  role: string;
};

/**
 * `/admin` altındaki tüm sayfaların gerçek (RLS-ötesi) yetki kontrolü.
 *
 * `proxy.ts`'deki kontrol yalnızca "optimistic" bir kısayoldur (oturum var
 * mı?, DB'ye gitmez). Bu fonksiyon ise `profiles.role`'ü veritabanından
 * okuyarak kullanıcının GERÇEKTEN admin olup olmadığını doğrular — herhangi
 * bir kayıtlı kullanıcı (örn. ileride hesaplı randevu alan bir danışan)
 * `/admin`'e sızamaz.
 *
 * `src/app/admin/layout.tsx` içinde çağrılır; admin değilse `/login`'e
 * yönlendirir.
 */
export async function requireAdmin(): Promise<AdminProfile> {
  const supabase = await createClient();
  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;

  if (!userId) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .eq("id", userId)
    .single();

  if (!profile || profile.role !== "admin") {
    redirect("/login");
  }

  return {
    id: profile.id as string,
    fullName: profile.full_name as string | null,
    role: profile.role as string,
  };
}

"use server";

import { redirect } from "next/navigation";

import { createClient } from "@/lib/supabase/server";

export type LoginFormState = {
  status: "idle" | "error";
  message?: string;
};

const INVALID_CREDENTIALS_MESSAGE = "E-posta veya şifre hatalı.";

/**
 * `/login` sayfasındaki `LoginForm` tarafından `useActionState` ile çağrılır.
 * Supabase Auth (e-posta/şifre) ile oturum açar; oturum çerezleri bu Server
 * Action içinde yazılabilir (Next.js kısıtlaması Server Component'lerde
 * geçerlidir, Server Action'larda değil).
 *
 * Not: Bu fonksiyon sadece "kimlik doğrulama" yapar (bu bir Supabase
 * kullanıcısı mı?). "Yetkilendirme" (bu kullanıcı admin mi?) ayrıca
 * `requireAdmin()` içinde, `/admin` layout'unda kontrol edilir.
 */
export async function login(
  _prevState: LoginFormState,
  formData: FormData,
): Promise<LoginFormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { status: "error", message: "E-posta ve şifre gereklidir." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { status: "error", message: INVALID_CREDENTIALS_MESSAGE };
  }

  redirect("/admin");
}

/** Admin panelindeki "Çıkış Yap" butonu tarafından çağrılır (bkz. AdminNav). */
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { LoginForm } from "@/components/auth/login-form";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Yönetici Girişi",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="relative flex min-h-full flex-1 items-center justify-center overflow-hidden bg-cream-50 px-4 py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,var(--color-sage-100),transparent_70%)]"
      />

      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex flex-col items-center gap-3 text-center">
          <Link href="/" className="inline-flex rounded-lg bg-cream-50 px-2 py-1">
            <Image
              src={siteConfig.logo.src}
              alt={siteConfig.logo.alt}
              width={siteConfig.logo.width}
              height={siteConfig.logo.height}
              className="h-14 w-auto mix-blend-multiply"
              priority
            />
          </Link>
          <div>
            <h1 className="font-heading text-2xl font-medium">Yönetici Girişi</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Randevuları yönetmek için giriş yapın.
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-card p-6 ring-1 ring-foreground/10 shadow-soft-lg sm:p-8">
          <LoginForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="underline-offset-4 hover:underline">
            ← Anasayfaya dön
          </Link>
        </p>
      </div>
    </div>
  );
}

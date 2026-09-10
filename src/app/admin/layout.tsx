import type { Metadata } from "next";

import { AdminNav } from "@/components/admin/admin-nav";
import { Toaster } from "@/components/ui/sonner";
import { requireAdmin } from "@/lib/auth/require-admin";

export const metadata: Metadata = {
  title: {
    default: "Yönetim Paneli",
    template: "%s | Yönetim Paneli",
  },
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await requireAdmin();

  return (
    <div className="flex min-h-full flex-1 flex-col bg-cream-50">
      <AdminNav adminName={admin.fullName} />
      <main className="flex-1">
        <div className="container-page py-8 sm:py-10">{children}</div>
      </main>
      <Toaster position="top-center" richColors />
    </div>
  );
}

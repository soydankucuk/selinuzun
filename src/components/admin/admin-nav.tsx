"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "cn";
import { logout } from "@/lib/actions/auth";

const NAV_ITEMS = [
  { label: "Panel", href: "/admin" },
  { label: "Randevular", href: "/admin/appointments" },
  { label: "Hizmetler", href: "/admin/services" },
] as const;

export function AdminNav({ adminName }: { adminName: string | null }) {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-cream-50/90 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <Link href="/admin" className="font-heading text-lg font-medium">
            Yönetim Paneli
          </Link>
          <nav aria-label="Yönetim menüsü" className="hidden sm:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={cn(
                        "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        isActive
                          ? "bg-sage-100 text-sage-700"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {adminName && (
            <span className="hidden text-sm text-muted-foreground sm:inline">
              {adminName}
            </span>
          )}
          <form action={logout}>
            <button
              type="submit"
              className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Çıkış Yap
            </button>
          </form>
        </div>
      </div>

      <nav aria-label="Yönetim menüsü (mobil)" className="border-t border-border/60 sm:hidden">
        <ul className="container-page flex items-center gap-1 overflow-x-auto py-2">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);

            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sage-100 text-sage-700"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

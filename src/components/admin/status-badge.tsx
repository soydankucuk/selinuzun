import { cn } from "cn";

import type { AppointmentStatus } from "@/lib/data/appointments";

const STATUS_META: Record<AppointmentStatus, { label: string; className: string }> = {
  pending: { label: "Bekliyor", className: "bg-terracotta-100 text-terracotta-600" },
  approved: { label: "Onaylandı", className: "bg-sage-100 text-sage-700" },
  completed: { label: "Tamamlandı", className: "bg-muted text-foreground/70" },
  rejected: { label: "Reddedildi", className: "bg-destructive/10 text-destructive" },
};

export function StatusBadge({ status }: { status: AppointmentStatus }) {
  const meta = STATUS_META[status];

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap",
        meta.className,
      )}
    >
      {meta.label}
    </span>
  );
}

"use client";

import { useTransition } from "react";
import { format, parseISO } from "date-fns";
import { tr } from "date-fns/locale";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { updateAppointmentStatus } from "@/lib/actions/appointment-status";
import type { AdminAppointment } from "@/lib/data/appointments";

import { StatusBadge } from "./status-badge";

const currencyFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export function AppointmentCard({ appointment }: { appointment: AdminAppointment }) {
  const [isPending, startTransition] = useTransition();

  function handleStatusChange(status: "approved" | "rejected" | "completed") {
    startTransition(async () => {
      const result = await updateAppointmentStatus(appointment.id, status);
      if (result.success) {
        toast.success(result.message);
      } else {
        toast.error(result.message);
      }
    });
  }

  const dateLabel = format(parseISO(appointment.appointmentDate), "d MMMM yyyy, EEEE", {
    locale: tr,
  });
  const timeLabel = appointment.startTime.slice(0, 5);

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-heading text-base font-medium">{appointment.clientName}</p>
          <StatusBadge status={appointment.status} />
        </div>
        <p className="text-sm text-muted-foreground">
          {appointment.service?.title ?? "Silinmiş hizmet"} · {dateLabel}, {timeLabel}
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          {appointment.clientPhone && (
            <a href={`tel:${appointment.clientPhone}`} className="underline-offset-4 hover:underline">
              {appointment.clientPhone}
            </a>
          )}
          {appointment.service && (
            <span>{currencyFormatter.format(appointment.service.price)}</span>
          )}
        </div>
        {appointment.notes && (
          <p className="mt-1 max-w-md rounded-lg bg-muted/70 px-3 py-2 text-sm text-foreground/80">
            “{appointment.notes}”
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:self-start">
        {appointment.status === "pending" && (
          <>
            <Button
              size="sm"
              disabled={isPending}
              onClick={() => handleStatusChange("approved")}
            >
              Onayla
            </Button>
            <Button
              size="sm"
              variant="destructive"
              disabled={isPending}
              onClick={() => handleStatusChange("rejected")}
            >
              Reddet
            </Button>
          </>
        )}
        {appointment.status === "approved" && (
          <Button
            size="sm"
            variant="outline"
            disabled={isPending}
            onClick={() => handleStatusChange("completed")}
          >
            Tamamlandı Olarak İşaretle
          </Button>
        )}
      </div>
    </div>
  );
}

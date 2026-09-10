import type { Metadata } from "next";
import Link from "next/link";

import { AppointmentCard } from "@/components/admin/appointment-card";
import { Button } from "@/components/ui/button";
import { getAllAppointments } from "@/lib/data/appointments";

export const metadata: Metadata = { title: "Panel" };

const STAT_CARDS = [
  { key: "pending", label: "Bekleyen Talep" },
  { key: "approved", label: "Onaylanan" },
  { key: "completed", label: "Tamamlanan" },
] as const;

export default async function AdminDashboardPage() {
  const appointments = await getAllAppointments();

  const counts = {
    pending: appointments.filter((a) => a.status === "pending").length,
    approved: appointments.filter((a) => a.status === "approved").length,
    completed: appointments.filter((a) => a.status === "completed").length,
  };

  const recentPending = appointments.filter((a) => a.status === "pending").slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-heading text-2xl font-medium">Panel</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Randevu durumunuza genel bir bakış.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {STAT_CARDS.map((card) => (
          <div
            key={card.key}
            className="rounded-2xl bg-card p-5 ring-1 ring-foreground/10"
          >
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="mt-2 font-heading text-3xl font-medium">{counts[card.key]}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-heading text-lg font-medium">Onay Bekleyen Talepler</h2>
          {appointments.some((a) => a.status === "pending") && (
            <Button asChild variant="outline" size="sm">
              <Link href="/admin/appointments">Tümünü Gör</Link>
            </Button>
          )}
        </div>

        {recentPending.length === 0 ? (
          <p className="rounded-2xl bg-muted/50 px-5 py-8 text-center text-sm text-muted-foreground">
            Şu anda onay bekleyen randevu talebi yok.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            {recentPending.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

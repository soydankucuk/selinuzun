import type { Metadata } from "next";

import { AppointmentsBoard } from "@/components/admin/appointments-board";
import { getAllAppointments } from "@/lib/data/appointments";

export const metadata: Metadata = { title: "Randevular" };

export default async function AdminAppointmentsPage() {
  const appointments = await getAllAppointments();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-medium">Randevular</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Tüm randevu taleplerini görüntüleyin, onaylayın veya reddedin.
        </p>
      </div>

      <AppointmentsBoard appointments={appointments} />
    </div>
  );
}

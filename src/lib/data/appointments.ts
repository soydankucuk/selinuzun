import "server-only";

import { createClient } from "@/lib/supabase/server";

export type AppointmentStatus = "pending" | "approved" | "rejected" | "completed";

export type AdminAppointment = {
  id: string;
  appointmentDate: string; // YYYY-MM-DD
  startTime: string; // HH:MM:SS
  status: AppointmentStatus;
  notes: string | null;
  createdAt: string;
  clientName: string;
  clientPhone: string | null;
  service: {
    id: string;
    title: string;
    price: number;
    durationMinutes: number;
  } | null;
};

type AppointmentRow = {
  id: string;
  appointment_date: string;
  start_time: string;
  status: AppointmentStatus;
  notes: string | null;
  guest_name: string | null;
  guest_phone: string | null;
  created_at: string;
  service: {
    id: string;
    title: string;
    price: number;
    duration_minutes: number;
  } | null;
  client: {
    id: string;
    full_name: string | null;
    phone: string | null;
  } | null;
};

/**
 * Admin panosu için TÜM randevuları (misafir + hesaplı) `services` ve
 * `profiles` ile birleştirerek çeker. Sadece `role = 'admin'` olan bir
 * kullanıcının oturumuyla çağrıldığında RLS bütün satırları döndürür
 * (bkz. `appointments_select_own_or_admin` politikası, supabase/schema.sql).
 */
export async function getAllAppointments(): Promise<AdminAppointment[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("appointments")
    .select(
      `id, appointment_date, start_time, status, notes, guest_name, guest_phone, created_at,
       service:services(id, title, price, duration_minutes),
       client:profiles(id, full_name, phone)`,
    )
    .order("appointment_date", { ascending: true })
    .order("start_time", { ascending: true });

  if (error || !data) return [];

  return (data as unknown as AppointmentRow[]).map((row) => ({
    id: row.id,
    appointmentDate: row.appointment_date,
    startTime: row.start_time,
    status: row.status,
    notes: row.notes,
    createdAt: row.created_at,
    clientName: row.guest_name ?? row.client?.full_name ?? "İsimsiz",
    clientPhone: row.guest_phone ?? row.client?.phone ?? null,
    service: row.service
      ? {
          id: row.service.id,
          title: row.service.title,
          price: row.service.price,
          durationMinutes: row.service.duration_minutes,
        }
      : null,
  }));
}

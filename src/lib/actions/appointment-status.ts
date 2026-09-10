"use server";

import { revalidatePath } from "next/cache";

import { createClient } from "@/lib/supabase/server";

export type UpdateAppointmentStatusResult = {
  success: boolean;
  message: string;
};

const STATUS_LABELS: Record<string, string> = {
  approved: "onaylandı",
  rejected: "reddedildi",
  completed: "tamamlandı olarak işaretlendi",
};

/**
 * Admin panosundaki "Onayla"/"Reddet"/"Tamamlandı" butonlarından çağrılır.
 * Güncelleme, çağıran kullanıcının kendi oturum çerezleriyle yapılır; bu
 * yüzden asıl yetki kontrolü RLS'deki `appointments_update_admin_only`
 * politikasına dayanır — `is_admin()` doğrulanamazsa Supabase satırı
 * güncellemez ve `error` döner.
 */
export async function updateAppointmentStatus(
  appointmentId: string,
  status: "approved" | "rejected" | "completed",
): Promise<UpdateAppointmentStatusResult> {
  const supabase = await createClient();

  const { error } = await supabase
    .from("appointments")
    .update({ status })
    .eq("id", appointmentId);

  if (error) {
    return {
      success: false,
      message: "Durum güncellenirken bir hata oluştu. Lütfen tekrar deneyin.",
    };
  }

  revalidatePath("/admin");
  revalidatePath("/admin/appointments");

  return {
    success: true,
    message: `Randevu ${STATUS_LABELS[status] ?? "güncellendi"}.`,
  };
}

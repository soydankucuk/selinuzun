"use server";

import { createClient } from "@/lib/supabase/server";
import { PHONE_FORMAT_ERROR } from "@/lib/phone";

export type AppointmentFieldErrors = Partial<
  Record<"serviceId" | "date" | "time" | "guestName" | "guestPhone", string>
>;

export type AppointmentFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: AppointmentFieldErrors;
};

/** Ham (boşluksuz) telefon: opsiyonel +90/0 öneki + 5 ile başlayan 10 hane. */
const TURKISH_PHONE_REGEX = /^(?:\+90|0)?5\d{9}$/;

function todayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * `BookingForm`'un son adımında `useActionState` ile çağrılır. Misafir
 * (hesapsız) randevu talebi oluşturur — `client_id` boş bırakılır,
 * `guest_name`/`guest_phone` doldurulur. RLS, bunun sadece `status = 'pending'`
 * olarak eklenmesine izin verir (bkz. supabase/schema.sql).
 */
export async function submitAppointment(
  _prevState: AppointmentFormState,
  formData: FormData,
): Promise<AppointmentFormState> {
  const serviceId = String(formData.get("serviceId") ?? "").trim();
  const appointmentDate = String(formData.get("appointmentDate") ?? "").trim();
  const startTime = String(formData.get("startTime") ?? "").trim();
  const guestName = String(formData.get("guestName") ?? "").trim();
  const guestPhoneRaw = String(formData.get("guestPhone") ?? "").trim();
  const guestPhone = guestPhoneRaw.replace(/[\s()-]/g, "");
  const notes = String(formData.get("notes") ?? "").trim();

  const fieldErrors: AppointmentFieldErrors = {};

  if (!serviceId) fieldErrors.serviceId = "Lütfen bir hizmet seçin.";
  if (!appointmentDate) fieldErrors.date = "Lütfen bir tarih seçin.";
  else if (appointmentDate < todayIsoDate())
    fieldErrors.date = "Geçmiş bir tarih seçilemez.";
  if (!startTime) fieldErrors.time = "Lütfen bir saat seçin.";
  if (guestName.length < 1) fieldErrors.guestName = "Lütfen adınızı girin.";
  if (!TURKISH_PHONE_REGEX.test(guestPhone)) fieldErrors.guestPhone = PHONE_FORMAT_ERROR;

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, message: "Lütfen formu kontrol edin." };
  }

  const supabase = await createClient();

  const { data: activeService } = await supabase
    .from("services")
    .select("id")
    .eq("id", serviceId)
    .eq("is_active", true)
    .maybeSingle();

  if (!activeService) {
    return {
      status: "error",
      message:
        "Seçilen hizmet artık müsait değil. Lütfen başka bir hizmet seçin.",
    };
  }

  const { error } = await supabase.from("appointments").insert({
    service_id: serviceId,
    appointment_date: appointmentDate,
    start_time: startTime,
    guest_name: guestName,
    guest_phone: guestPhone,
    notes: notes || null,
    status: "pending",
  });

  if (error) {
    console.error("[submitAppointment] insert failed:", error);

    // appointments_no_double_booking_idx ihlali: bu saat az önce dolmuş.
    if (error.code === "23505") {
      return {
        status: "error",
        message:
          "Üzgünüz, bu saat az önce başka biri tarafından alındı. Lütfen başka bir saat seçin.",
      };
    }

    return {
      status: "error",
      message: "Randevu oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.",
    };
  }

  return {
    status: "success",
    message: "Randevu talebiniz alındı, en kısa sürede onaylanacaktır.",
  };
}

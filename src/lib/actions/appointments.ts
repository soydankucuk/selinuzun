"use server";

import { createClient } from "@/lib/supabase/server";
import { PHONE_FORMAT_ERROR } from "@/lib/phone";

const POST_BOOKING_FORM_URL = "https://forms.gle/rSSZBxdXvkvRQGLP9";

export type AppointmentFieldErrors = Partial<
  Record<"serviceId" | "date" | "time" | "firstName" | "lastName" | "guestPhone", string>
>;

export type AppointmentFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  redirectUrl?: string;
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

function cleanName(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

function slotTakenMessage() {
  return {
    status: "error" as const,
    message:
      "Üzgünüz, bu saat az önce başka biri tarafından alındı. Lütfen başka bir saat seçin.",
  };
}

/**
 * `BookingForm`'un son adımında `useActionState` ile çağrılır. Misafir
 * (hesapsız) randevu talebi oluşturur — `client_id` boş bırakılır,
 * isim ve soyisim `guest_name` alanında birleştirilir. RLS, eklemenin sadece
 * `status = 'pending'` olmasına izin verir (bkz. supabase/schema.sql).
 */
export async function submitAppointment(
  _prevState: AppointmentFormState,
  formData: FormData,
): Promise<AppointmentFormState> {
  const serviceId = String(formData.get("serviceId") ?? "").trim();
  const appointmentDate = String(formData.get("appointmentDate") ?? "").trim();
  const startTime = String(formData.get("startTime") ?? "").trim();
  const firstName = cleanName(String(formData.get("firstName") ?? ""));
  const lastName = cleanName(String(formData.get("lastName") ?? ""));
  const guestPhoneRaw = String(formData.get("guestPhone") ?? "").trim();
  const guestPhone = guestPhoneRaw.replace(/[\s()-]/g, "");

  const fieldErrors: AppointmentFieldErrors = {};

  if (!serviceId) fieldErrors.serviceId = "Lütfen bir görüşme türü seçin.";
  if (!appointmentDate) fieldErrors.date = "Lütfen bir tarih seçin.";
  else if (appointmentDate < todayIsoDate())
    fieldErrors.date = "Geçmiş bir tarih seçilemez.";
  if (!startTime) fieldErrors.time = "Lütfen bir saat seçin.";
  if (firstName.length < 1) fieldErrors.firstName = "Lütfen isminizi girin.";
  if (lastName.length < 1) fieldErrors.lastName = "Lütfen soyisminizi girin.";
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
        "Seçilen görüşme türü artık müsait değil. Lütfen başka bir tür seçin.",
    };
  }

  const { data: activeServices } = await supabase
    .from("services")
    .select("id")
    .eq("is_active", true);

  const slotChecks = await Promise.all(
    (activeServices ?? []).map((service) =>
      supabase.rpc("get_taken_slots", {
        p_service_id: service.id,
        p_date: appointmentDate,
      }),
    ),
  );
  const slotIsTaken = slotChecks.some(({ data }) =>
    (data ?? []).some(
      (row: { start_time: string }) => String(row.start_time).slice(0, 5) === startTime,
    ),
  );
  if (slotIsTaken) return slotTakenMessage();

  const { error } = await supabase.from("appointments").insert({
    service_id: serviceId,
    appointment_date: appointmentDate,
    start_time: startTime,
    guest_name: `${firstName} ${lastName}`,
    guest_phone: guestPhone,
    status: "pending",
  });

  if (error) {
    console.error("[submitAppointment] insert failed:", error);

    // appointments_no_double_booking_idx ihlali: bu saat az önce dolmuş.
    if (error.code === "23505") return slotTakenMessage();

    return {
      status: "error",
      message: "Randevu oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.",
    };
  }

  return {
    status: "success",
    redirectUrl: POST_BOOKING_FORM_URL,
  };
}

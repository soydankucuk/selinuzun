"use server";

import { revalidatePath } from "next/cache";

import { requireAdmin } from "@/lib/auth/require-admin";
import { createClient } from "@/lib/supabase/server";

export type ServiceFieldErrors = Partial<
  Record<"title" | "durationMinutes" | "price", string>
>;

export type ServiceFormState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: ServiceFieldErrors;
};

export type SimpleActionResult = { success: boolean; message: string };

function parseServiceForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const durationMinutes = Number.parseInt(
    String(formData.get("durationMinutes") ?? ""),
    10,
  );
  const price = Number(formData.get("price"));

  const fieldErrors: ServiceFieldErrors = {};
  if (title.length < 3) fieldErrors.title = "Başlık en az 3 karakter olmalı.";
  if (!Number.isInteger(durationMinutes) || durationMinutes <= 0)
    fieldErrors.durationMinutes = "Geçerli bir süre (dakika) girin.";
  if (!Number.isFinite(price) || price < 0)
    fieldErrors.price = "Geçerli bir ücret girin.";

  return { title, description, durationMinutes, price, fieldErrors };
}

function revalidateServicePaths() {
  revalidatePath("/admin/services");
  revalidatePath("/randevu");
}

/** `ServiceFormDialog`'da "Yeni Hizmet Ekle" formu tarafından `useActionState` ile çağrılır. */
export async function createService(
  _prevState: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  const { title, description, durationMinutes, price, fieldErrors } =
    parseServiceForm(formData);

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, message: "Lütfen formu kontrol edin." };
  }

  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("services").insert({
    title,
    description: description || null,
    duration_minutes: durationMinutes,
    price,
    is_active: true,
  });

  if (error) {
    return { status: "error", message: "Hizmet eklenirken bir hata oluştu." };
  }

  revalidateServicePaths();
  return { status: "success", message: "Hizmet eklendi." };
}

/**
 * Düzenleme formu tarafından çağrılır. `serviceId`, client component'te
 * `updateService.bind(null, service.id)` ile `useActionState`'e bağlanır.
 */
export async function updateService(
  serviceId: string,
  _prevState: ServiceFormState,
  formData: FormData,
): Promise<ServiceFormState> {
  const { title, description, durationMinutes, price, fieldErrors } =
    parseServiceForm(formData);

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", fieldErrors, message: "Lütfen formu kontrol edin." };
  }

  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("services")
    .update({
      title,
      description: description || null,
      duration_minutes: durationMinutes,
      price,
    })
    .eq("id", serviceId);

  if (error) {
    return { status: "error", message: "Hizmet güncellenirken bir hata oluştu." };
  }

  revalidateServicePaths();
  return { status: "success", message: "Hizmet güncellendi." };
}

/** Servis kartındaki aktif/pasif anahtarından (Switch) imperatif olarak çağrılır. */
export async function toggleServiceActive(
  serviceId: string,
  isActive: boolean,
): Promise<SimpleActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase
    .from("services")
    .update({ is_active: isActive })
    .eq("id", serviceId);

  if (error) {
    return { success: false, message: "Durum güncellenirken bir hata oluştu." };
  }

  revalidateServicePaths();
  return {
    success: true,
    message: isActive ? "Hizmet aktifleştirildi." : "Hizmet pasifleştirildi.",
  };
}

/**
 * `services.id`, `appointments.service_id` tarafından `on delete restrict`
 * ile referans alınır — bağlı randevusu olan bir hizmet silinemez (Postgres
 * hata kodu 23503). Bu durumda kullanıcıya pasif hale getirmesi önerilir.
 */
export async function deleteService(serviceId: string): Promise<SimpleActionResult> {
  await requireAdmin();
  const supabase = await createClient();
  const { error } = await supabase.from("services").delete().eq("id", serviceId);

  if (error) {
    if (error.code === "23503") {
      return {
        success: false,
        message:
          "Bu hizmete bağlı randevular olduğu için silinemiyor. Bunun yerine pasif hale getirebilirsiniz.",
      };
    }
    return { success: false, message: "Hizmet silinirken bir hata oluştu." };
  }

  revalidateServicePaths();
  return { success: true, message: "Hizmet silindi." };
}

import "server-only";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";

import { getActiveServices } from "@/lib/data/services";
import type { Service } from "@/lib/services/types";

const bookingOptions = [
  {
    title: "Yüz Yüze Beslenme Danışmanlığı",
    description: "Detaylı vücut analizi yapılarak düzenli takip",
    durationMinutes: 40,
    price: 1000,
  },
  {
    title: "Online Beslenme Danışmanlığı",
    description: "Görüntülü görüşme ile düzenli takip",
    durationMinutes: 30,
    price: 800,
  },
] as const;

function orderedBookingServices(services: Service[]) {
  const byTitle = new Map(services.map((service) => [service.title, service]));
  return bookingOptions.flatMap((option) => {
    const service = byTitle.get(option.title);
    return service ? [service] : [];
  });
}

async function insertMissingBookingServices(
  missing: (typeof bookingOptions)[number][],
) {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!serviceRoleKey || !url) return;

  const admin = createSupabaseClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { error } = await admin.from("services").insert(
    missing.map((option) => ({
      title: option.title,
      description: option.description,
      duration_minutes: option.durationMinutes,
      price: option.price,
      is_active: true,
    })),
  );

  if (error) console.error("[getBookingServices] insert failed:", error);
}

/** Randevu formundaki iki görüşme seçeneği. Eksik olan kayıt oluşturulur. */
export async function getBookingServices(): Promise<Service[]> {
  let services = await getActiveServices();
  const missing = bookingOptions.filter(
    (option) => !services.some((service) => service.title === option.title),
  );

  if (missing.length > 0) {
    await insertMissingBookingServices(missing);
    services = await getActiveServices();
  }

  return orderedBookingServices(services);
}

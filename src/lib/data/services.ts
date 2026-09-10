import { createClient } from "@/lib/supabase/server";
import type { Service } from "@/lib/services/types";

export type { Service } from "@/lib/services/types";

/**
 * Aktif hizmetleri Supabase'den çeker. `services` tablosu boşsa boş dizi
 * döner — `/randevu` sayfası bu durumda kullanıcıya "şu an hizmet yok"
 * mesajı gösterir. Admin panelinden (`/admin/services`) eklenen her hizmet
 * burada gerçek zamanlı görünür.
 */
export async function getActiveServices(): Promise<Service[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, title, description, duration_minutes, price")
    .eq("is_active", true)
    .order("price", { ascending: true });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id as string,
    title: row.title as string,
    description: row.description as string | null,
    durationMinutes: row.duration_minutes as number,
    price: Number(row.price),
  }));
}

export type AdminService = Service & { isActive: boolean };

/**
 * Admin panosu için TÜM hizmetleri (aktif + pasif) çeker.
 */
export async function getAllServicesForAdmin(): Promise<AdminService[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("services")
    .select("id, title, description, duration_minutes, price, is_active")
    .order("created_at", { ascending: false });

  if (error || !data) return [];

  return data.map((row) => ({
    id: row.id as string,
    title: row.title as string,
    description: row.description as string | null,
    durationMinutes: row.duration_minutes as number,
    price: Number(row.price),
    isActive: row.is_active as boolean,
  }));
}

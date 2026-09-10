import type { Metadata } from "next";

import { ServicesManager } from "@/components/admin/services-manager";
import { getAllServicesForAdmin } from "@/lib/data/services";

export const metadata: Metadata = { title: "Hizmetler" };

export default async function AdminServicesPage() {
  const services = await getAllServicesForAdmin();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="font-heading text-2xl font-medium">Hizmetler</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Randevu sayfasında gösterilen hizmetleri ekleyin, düzenleyin veya pasif
          hale getirin.
        </p>
      </div>

      <ServicesManager services={services} />
    </div>
  );
}

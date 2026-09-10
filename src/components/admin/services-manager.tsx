"use client";

import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { AdminService } from "@/lib/data/services";

import { ServiceFormDialog } from "./service-form-dialog";
import { ServiceRow } from "./service-row";

export function ServicesManager({ services }: { services: AdminService[] }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-end">
        <ServiceFormDialog
          trigger={
            <Button>
              <Plus data-icon="inline-start" />
              Yeni Hizmet Ekle
            </Button>
          }
        />
      </div>

      {services.length === 0 ? (
        <p className="rounded-2xl bg-muted/50 px-5 py-8 text-center text-sm text-muted-foreground">
          Henüz bir hizmet eklenmedi. Başlamak için “Yeni Hizmet Ekle”ye tıklayın.
        </p>
      ) : (
        <div className="flex flex-col gap-3">
          {services.map((service) => (
            <ServiceRow key={service.id} service={service} />
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { deleteService, toggleServiceActive } from "@/lib/actions/services";
import type { AdminService } from "@/lib/data/services";

import { ServiceFormDialog } from "./service-form-dialog";

const currencyFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export function ServiceRow({ service }: { service: AdminService }) {
  const [isPending, startTransition] = useTransition();
  const [isActive, setIsActive] = useState(service.isActive);

  function handleToggle(checked: boolean) {
    const previous = isActive;
    setIsActive(checked);
    startTransition(async () => {
      const result = await toggleServiceActive(service.id, checked);
      if (result.success) toast.success(result.message);
      else {
        setIsActive(previous);
        toast.error(result.message);
      }
    });
  }

  function handleDelete() {
    startTransition(async () => {
      const result = await deleteService(service.id);
      if (result.success) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-card p-5 ring-1 ring-foreground/10 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-heading text-base font-medium">{service.title}</p>
          {!isActive && (
            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
              Pasif
            </span>
          )}
        </div>
        {service.description && (
          <p className="mt-1 max-w-md text-sm text-muted-foreground">
            {service.description}
          </p>
        )}
        <div className="mt-1.5 flex items-center gap-4 text-sm text-muted-foreground">
          <span>{service.durationMinutes} dk</span>
          <span className="font-medium text-foreground">
            {currencyFormatter.format(service.price)}
          </span>
        </div>
      </div>

      <div className="flex shrink-0 flex-wrap items-center gap-3 sm:gap-4">
        <Label className="flex items-center gap-2 text-sm text-muted-foreground">
          Aktif
          <Switch
            checked={isActive}
            onCheckedChange={handleToggle}
            disabled={isPending}
          />
        </Label>

        <ServiceFormDialog
          service={service}
          trigger={
            <Button size="sm" variant="outline">
              Düzenle
            </Button>
          }
        />

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button size="sm" variant="destructive">
              Sil
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Hizmeti sil</AlertDialogTitle>
              <AlertDialogDescription>
                “{service.title}” hizmetini silmek istediğinize emin misiniz? Bu
                işlem geri alınamaz.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Vazgeç</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} disabled={isPending}>
                Sil
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}

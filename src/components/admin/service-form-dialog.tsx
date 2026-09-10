"use client";

import { useActionState, useEffect, useId, useRef, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  createService,
  updateService,
  type ServiceFormState,
} from "@/lib/actions/services";
import type { AdminService } from "@/lib/data/services";

const INITIAL_STATE: ServiceFormState = { status: "idle" };

/**
 * Hem "Yeni Hizmet Ekle" hem "Düzenle" için kullanılan tek dialog.
 * `service` verilirse düzenleme moduna geçer (`updateService.bind(null, id)`).
 */
export function ServiceFormDialog({
  service,
  trigger,
}: {
  service?: AdminService;
  trigger: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{service ? "Hizmeti Düzenle" : "Yeni Hizmet Ekle"}</DialogTitle>
          <DialogDescription>
            {service
              ? "Hizmet bilgilerini güncelleyin."
              : "Randevu sayfasında görünecek yeni bir hizmet oluşturun."}
          </DialogDescription>
        </DialogHeader>

        {open && <ServiceForm service={service} onClose={() => setOpen(false)} />}
      </DialogContent>
    </Dialog>
  );
}

function ServiceForm({
  service,
  onClose,
}: {
  service?: AdminService;
  onClose: () => void;
}) {
  const formId = useId();
  const action = service ? updateService.bind(null, service.id) : createService;
  const [state, formAction, isPending] = useActionState(action, INITIAL_STATE);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status !== "success") {
      if (state.status === "error" && !state.fieldErrors && state.message) {
        toast.error(state.message);
      }
      return;
    }

    toast.success(state.message);
    formRef.current?.reset();
    onClose();
  }, [state, onClose]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-title`}>Başlık</Label>
        <Input
          id={`${formId}-title`}
          name="title"
          defaultValue={service?.title}
          placeholder="Online Beslenme Danışmanlığı"
          required
          aria-invalid={Boolean(state.fieldErrors?.title)}
        />
        {state.fieldErrors?.title && (
          <p className="text-xs text-destructive">{state.fieldErrors.title}</p>
        )}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${formId}-description`}>Açıklama (opsiyonel)</Label>
        <Textarea
          id={`${formId}-description`}
          name="description"
          defaultValue={service?.description ?? ""}
          rows={3}
          placeholder="Hizmet hakkında kısa bir açıklama…"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-duration`}>Süre (dk)</Label>
          <Input
            id={`${formId}-duration`}
            name="durationMinutes"
            type="number"
            min={1}
            step={1}
            defaultValue={service?.durationMinutes}
            required
            aria-invalid={Boolean(state.fieldErrors?.durationMinutes)}
          />
          {state.fieldErrors?.durationMinutes && (
            <p className="text-xs text-destructive">
              {state.fieldErrors.durationMinutes}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor={`${formId}-price`}>Ücret (₺)</Label>
          <Input
            id={`${formId}-price`}
            name="price"
            type="number"
            min={0}
            step="0.01"
            defaultValue={service?.price}
            required
            aria-invalid={Boolean(state.fieldErrors?.price)}
          />
          {state.fieldErrors?.price && (
            <p className="text-xs text-destructive">{state.fieldErrors.price}</p>
          )}
        </div>
      </div>

      <DialogFooter>
        <DialogClose asChild>
          <Button type="button" variant="outline">
            Vazgeç
          </Button>
        </DialogClose>
        <Button type="submit" disabled={isPending}>
          {isPending ? "Kaydediliyor…" : service ? "Güncelle" : "Ekle"}
        </Button>
      </DialogFooter>
    </form>
  );
}

"use client";

import { format } from "date-fns";
import { tr } from "date-fns/locale";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { AppointmentFieldErrors } from "@/lib/actions/appointments";
import type { Service } from "@/lib/data/services";
import { formatPhoneInput } from "@/lib/phone";

const currencyFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export function DetailsStep({
  service,
  date,
  time,
  guestName,
  guestPhone,
  notes,
  onGuestNameChange,
  onGuestPhoneChange,
  onNotesChange,
  fieldErrors,
}: {
  service: Service | null;
  date: Date | undefined;
  time: string | null;
  guestName: string;
  guestPhone: string;
  notes: string;
  onGuestNameChange: (value: string) => void;
  onGuestPhoneChange: (value: string) => void;
  onNotesChange: (value: string) => void;
  fieldErrors?: AppointmentFieldErrors;
}) {
  return (
    <div className="flex flex-col gap-6">
      {service && date && time && (
        <div className="rounded-2xl border border-sage-200 bg-sage-50 px-5 py-4">
          <p className="font-heading text-sm font-medium text-sage-700">
            Randevu özeti
          </p>
          <dl className="mt-2 grid gap-1 text-sm text-sage-700/90">
            <div className="flex justify-between gap-4">
              <dt>Hizmet</dt>
              <dd className="font-medium">{service.title}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Tarih</dt>
              <dd className="font-medium">
                {format(date, "d MMMM yyyy, EEEE", { locale: tr })}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Saat</dt>
              <dd className="font-medium">{time}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt>Ücret</dt>
              <dd className="font-medium">
                {currencyFormatter.format(service.price)}
              </dd>
            </div>
          </dl>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="guestName">Ad Soyad</Label>
          <Input
            id="guestName"
            name="guestName"
            placeholder="Ayşe Yılmaz"
            autoComplete="name"
            value={guestName}
            onChange={(event) => onGuestNameChange(event.target.value)}
            aria-invalid={Boolean(fieldErrors?.guestName)}
            required
          />
          {fieldErrors?.guestName && (
            <p className="text-xs text-destructive">{fieldErrors.guestName}</p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Label htmlFor="guestPhone">Telefon</Label>
          <Input
            id="guestPhone"
            name="guestPhone"
            type="tel"
            inputMode="numeric"
            placeholder="5xx xxx xx xx"
            autoComplete="tel"
            maxLength={13}
            value={guestPhone}
            onChange={(event) => onGuestPhoneChange(formatPhoneInput(event.target.value))}
            aria-invalid={Boolean(fieldErrors?.guestPhone)}
            required
          />
          {fieldErrors?.guestPhone && (
            <p className="text-xs text-destructive">{fieldErrors.guestPhone}</p>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="notes">Eklemek istediğiniz bir not var mı? (opsiyonel)</Label>
        <Textarea
          id="notes"
          name="notes"
          placeholder="Örn. hedefleriniz veya sağlık durumunuz hakkında kısa bilgi…"
          rows={3}
          value={notes}
          onChange={(event) => onNotesChange(event.target.value)}
        />
      </div>
    </div>
  );
}

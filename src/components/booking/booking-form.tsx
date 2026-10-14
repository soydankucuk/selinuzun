"use client";

import { useActionState, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import { Button } from "@/components/ui/button";
import {
  submitAppointment,
  type AppointmentFormState,
} from "@/lib/actions/appointments";
import type { Service } from "@/lib/data/services";

import { StepIndicator } from "./step-indicator";
import { DateTimeStep } from "./steps/datetime-step";
import { DetailsStep } from "./steps/details-step";
import { ServiceStep } from "./steps/service-step";

const INITIAL_STATE: AppointmentFormState = { status: "idle" };
const STEP_TRANSITION = { duration: 0.3, ease: [0.22, 1, 0.36, 1] as const };

/** Yerel tarihi YYYY-MM-DD'ye çevirir. `toISOString` UTC'ye kaydırdığı için kullanılmaz. */
function toDateInputValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function BookingForm({ services }: { services: Service[] }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState<string | null>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");

  const [state, formAction, isPending] = useActionState(
    submitAppointment,
    INITIAL_STATE,
  );

  useEffect(() => {
    if (state.status === "success" && state.redirectUrl) {
      window.location.assign(state.redirectUrl);
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <p className="mx-auto max-w-md rounded-2xl bg-sage-50 px-6 py-10 text-center text-sage-700">
        Randevunuz alındı. Formu doldurmanız için yönlendiriliyorsunuz…
      </p>
    );
  }

  const selectedService = services.find((s) => s.id === serviceId) ?? null;
  const canGoToStep2 = Boolean(serviceId);
  const canGoToStep3 = Boolean(serviceId && date && time);
  const genericError = state.status === "error" && !state.fieldErrors ? state.message : null;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8">
      <StepIndicator currentStep={step} />

      <form action={formAction} className="flex flex-col gap-8">
        {/* Adım 1-2'de seçilenler bu gizli alanlarla forma taşınır. */}
        <input type="hidden" name="serviceId" value={serviceId ?? ""} />
        <input
          type="hidden"
          name="appointmentDate"
          value={date ? toDateInputValue(date) : ""}
        />
        <input type="hidden" name="startTime" value={time ?? ""} />

        <AnimatePresence mode="wait" initial={false}>
          {step === 1 && (
            <motion.div
              key="step-1"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={STEP_TRANSITION}
            >
              <ServiceStep
                services={services}
                selectedId={serviceId}
                onSelect={(id) => {
                  setServiceId(id);
                  setDate(undefined);
                  setTime(null);
                }}
              />
            </motion.div>
          )}

          {step === 2 && serviceId && (
            <motion.div
              key="step-2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={STEP_TRANSITION}
            >
              <DateTimeStep
                serviceIds={services.map((service) => service.id)}
                date={date}
                time={time}
                onDateChange={(nextDate) => {
                  setDate(nextDate);
                  setTime(null);
                }}
                onTimeChange={setTime}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step-3"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={STEP_TRANSITION}
            >
              <DetailsStep
                service={selectedService}
                date={date}
                time={time}
                firstName={firstName}
                lastName={lastName}
                guestPhone={guestPhone}
                onFirstNameChange={setFirstName}
                onLastNameChange={setLastName}
                onGuestPhoneChange={setGuestPhone}
                fieldErrors={state.fieldErrors}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {genericError && (
          <p
            role="alert"
            className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {genericError}
          </p>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-border pt-6">
          <Button
            type="button"
            variant="outline"
            size="lg"
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2) : s))}
            className={step === 1 ? "invisible" : undefined}
          >
            Geri
          </Button>

          {step < 3 ? (
            <Button
              type="button"
              size="lg"
              disabled={step === 1 ? !canGoToStep2 : !canGoToStep3}
              onClick={() => setStep((s) => (s < 3 ? ((s + 1) as 2 | 3) : s))}
            >
              Devam Et
            </Button>
          ) : (
            <Button type="submit" size="lg" disabled={isPending}>
              {isPending ? "Gönderiliyor…" : "Randevu Talebini Gönder"}
            </Button>
          )}
        </div>
      </form>
    </div>
  );
}

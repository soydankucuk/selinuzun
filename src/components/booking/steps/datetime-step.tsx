"use client";

import { useEffect, useMemo, useState } from "react";
import { format, startOfToday } from "date-fns";
import { tr } from "date-fns/locale";
import { cn } from "cn";

import { Calendar } from "@/components/ui/calendar";
import { createClient } from "@/lib/supabase/client";

const TIME_SLOTS = ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];

export function DateTimeStep({
  serviceIds,
  date,
  time,
  onDateChange,
  onTimeChange,
}: {
  serviceIds: string[];
  date: Date | undefined;
  time: string | null;
  onDateChange: (date: Date | undefined) => void;
  onTimeChange: (time: string) => void;
}) {
  const [takenSlots, setTakenSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);
  const today = useMemo(() => startOfToday(), []);
  const serviceIdKey = serviceIds.join(",");

  useEffect(() => {
    let cancelled = false;

    if (!date) {
      // Tarih henüz seçilmemişken önceki hizmetten kalmış dolu-saat verisini
      // temizle (aksi halde stale veri yanlışlıkla "dolu" gösterebilir).
      // eslint-disable-next-line react-hooks/set-state-in-effect -- senkron reset, sonsuz render döngüsü yok
      setTakenSlots([]);
      return;
    }

    setIsLoadingSlots(true);

    async function loadTakenSlots() {
      const supabase = createClient();
      const appointmentDate = format(date as Date, "yyyy-MM-dd");
      const results = await Promise.all(
        serviceIdKey.split(",").filter(Boolean).map((serviceId) =>
          supabase.rpc("get_taken_slots", {
            p_service_id: serviceId,
            p_date: appointmentDate,
          }),
        ),
      );

      if (cancelled) return;
      const taken = results.flatMap(({ data, error }) =>
        error || !data
          ? []
          : (data as { start_time: string }[]).map((row) => row.start_time.slice(0, 5)),
      );
      setTakenSlots([...new Set(taken)]);
      setIsLoadingSlots(false);
    }

    void loadTakenSlots();

    return () => {
      cancelled = true;
    };
  }, [date, serviceIdKey]);

  return (
    <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
      <Calendar
        mode="single"
        locale={tr}
        selected={date}
        onSelect={onDateChange}
        disabled={[{ before: today }, { dayOfWeek: [0] }]}
        className="rounded-2xl border border-border shadow-soft"
      />

      <div className="flex flex-col gap-3">
        <h3 className="font-heading text-sm font-medium text-muted-foreground">
          {date
            ? format(date, "d MMMM yyyy, EEEE", { locale: tr })
            : "Önce bir tarih seçin"}
        </h3>

        {date ? (
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
            {isLoadingSlots
              ? TIME_SLOTS.map((slot) => (
                  <div
                    key={slot}
                    className="h-10 animate-pulse rounded-xl bg-muted"
                  />
                ))
              : TIME_SLOTS.map((slot) => {
                  const isTaken = takenSlots.includes(slot);
                  const isSelected = time === slot;

                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isTaken}
                      aria-pressed={isSelected}
                      onClick={() => onTimeChange(slot)}
                      className={cn(
                        "rounded-xl border px-3 py-2.5 text-sm font-medium transition-all duration-200",
                        isSelected
                          ? "border-sage-500 bg-sage-500 text-cream-50 shadow-cta"
                          : "border-border bg-background hover:border-sage-300 hover:bg-sage-50",
                        isTaken &&
                          "cursor-not-allowed border-border/50 bg-muted text-muted-foreground line-through opacity-50 hover:border-border/50 hover:bg-muted",
                      )}
                    >
                      {slot}
                    </button>
                  );
                })}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">
            Uygun saatleri görmek için takvimden bir gün seçin.
          </p>
        )}
      </div>
    </div>
  );
}

"use client";

import { Check, Clock } from "lucide-react";
import { cn } from "cn";

import type { Service } from "@/lib/data/services";

const currencyFormatter = new Intl.NumberFormat("tr-TR", {
  style: "currency",
  currency: "TRY",
  maximumFractionDigits: 0,
});

export function ServiceStep({
  services,
  selectedId,
  onSelect,
}: {
  services: Service[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {services.map((service) => {
        const isSelected = service.id === selectedId;

        return (
          <button
            key={service.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(service.id)}
            className={cn(
              "group relative flex flex-col gap-3 rounded-2xl border bg-card p-5 text-left shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-soft-lg",
              isSelected
                ? "border-terracotta-500 ring-2 ring-terracotta-500/25"
                : "border-border",
            )}
          >
            {isSelected && (
              <span className="absolute top-4 right-4 flex size-6 items-center justify-center rounded-full bg-terracotta-500 text-cream-50">
                <Check className="size-3.5" aria-hidden />
              </span>
            )}

            <div className="flex items-start justify-between gap-2 pr-8">
              <h3 className="font-heading text-lg font-medium text-foreground">
                {service.title}
              </h3>
            </div>

            {service.description && (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between gap-2 pt-2 text-sm">
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Clock className="size-3.5" aria-hidden />
                {service.durationMinutes} dk
              </span>
              <div className="flex items-center gap-2">
                <span className="font-heading text-base font-semibold text-sage-600">
                  {currencyFormatter.format(service.price)}
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}

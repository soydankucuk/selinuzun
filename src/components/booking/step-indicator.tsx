import { Check } from "lucide-react";
import { cn } from "cn";

const STEPS = ["Hizmet", "Tarih & Saat", "Bilgileriniz"] as const;

export function StepIndicator({ currentStep }: { currentStep: 1 | 2 | 3 }) {
  return (
    <ol
      aria-label="Randevu adımları"
      className="flex items-center gap-2 sm:gap-4"
    >
      {STEPS.map((label, index) => {
        const step = (index + 1) as 1 | 2 | 3;
        const isComplete = step < currentStep;
        const isActive = step === currentStep;

        return (
          <li key={label} className="flex flex-1 items-center gap-2 last:flex-none sm:gap-4">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors duration-300",
                  (isComplete || isActive) && "bg-sage-500 text-cream-50",
                  isActive && "ring-4 ring-sage-100",
                  !isComplete && !isActive && "bg-muted text-muted-foreground",
                )}
              >
                {isComplete ? <Check className="size-4" /> : step}
              </span>
              <span
                className={cn(
                  "hidden text-sm font-medium transition-colors sm:inline",
                  isActive ? "text-foreground" : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </div>
            {index < STEPS.length - 1 && (
              <span
                aria-hidden
                className={cn(
                  "h-px flex-1 rounded-full transition-colors duration-300",
                  isComplete ? "bg-sage-500" : "bg-border",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

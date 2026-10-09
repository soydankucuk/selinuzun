"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  bmiCategories,
  calculateBmi,
  formatBmi,
  formatKg,
  type BmiResult,
} from "@/lib/bmi";
import { siteConfig } from "@/lib/site-config";
import { cn } from "cn";

export function BmiCalculator() {
  const [heightCm, setHeightCm] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [result, setResult] = useState<BmiResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const outcome = calculateBmi(heightCm, weightKg);

    if (!outcome.ok) {
      setResult(null);
      setError(outcome.error);
      return;
    }

    setError(null);
    setResult(outcome.result);
  }

  return (
    <div className="rounded-[2rem] border border-border/60 bg-card p-6 shadow-soft sm:p-8">
      <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="bmi-height">Boy (cm)</Label>
          <Input
            id="bmi-height"
            name="height"
            inputMode="decimal"
            autoComplete="off"
            placeholder="170"
            value={heightCm}
            onChange={(event) => setHeightCm(event.target.value)}
            aria-invalid={error ? true : undefined}
            className="h-11 rounded-xl bg-background px-3.5"
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="bmi-weight">Kilo (kg)</Label>
          <Input
            id="bmi-weight"
            name="weight"
            inputMode="decimal"
            autoComplete="off"
            placeholder="70"
            value={weightKg}
            onChange={(event) => setWeightKg(event.target.value)}
            aria-invalid={error ? true : undefined}
            className="h-11 rounded-xl bg-background px-3.5"
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" size="xl" variant="accent" className="w-full sm:w-auto">
            Hesapla
          </Button>
          {error ? (
            <p role="alert" className="mt-3 text-sm text-terracotta-600">
              {error}
            </p>
          ) : null}
        </div>
      </form>

      <div aria-live="polite" className="mt-8">
        {result ? <BmiResultPanel result={result} /> : <BmiScale activeId={null} />}
      </div>
    </div>
  );
}

function BmiResultPanel({ result }: { result: BmiResult }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
            BKİ
          </p>
          <p className="mt-1 font-heading text-5xl font-medium tracking-tight">
            {formatBmi(result.bmi)}
          </p>
        </div>
        <p className="rounded-full bg-sage-100 px-4 py-2 text-sm font-medium text-sage-700">
          {result.category.label}
        </p>
      </div>

      <BmiScale activeId={result.category.id} />

      <p className="text-sm leading-relaxed text-muted-foreground">{result.category.note}</p>
      <p className="text-sm leading-relaxed text-foreground">
        Bu boy için sık kullanılan sağlıklı kilo aralığı{" "}
        <span className="font-medium">
          {formatKg(result.healthyMinKg)}–{formatKg(result.healthyMaxKg)} kg
        </span>
        .
      </p>

      <Button asChild variant="outline" size="lg" className="w-fit rounded-xl">
        <Link href={siteConfig.cta.primary.href}>
          Randevu Al
          <ArrowRight data-icon="inline-end" aria-hidden />
        </Link>
      </Button>
    </div>
  );
}

function BmiScale({ activeId }: { activeId: BmiResult["category"]["id"] | null }) {
  return (
    <ol className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
      {bmiCategories.map((category) => {
        const active = category.id === activeId;
        return (
          <li
            key={category.id}
            className={cn(
              "rounded-xl px-1 py-2 text-center text-[0.65rem] leading-tight font-medium sm:text-xs",
              active
                ? "bg-sage-600 text-white"
                : "bg-sage-50 text-muted-foreground",
            )}
          >
            {category.label}
          </li>
        );
      })}
    </ol>
  );
}

export type BmiCategoryId =
  | "underweight"
  | "normal"
  | "overweight"
  | "obese-1"
  | "obese-2"
  | "obese-3";

export type BmiCategory = {
  id: BmiCategoryId;
  label: string;
  /** Alt sınır dahil. */
  min: number;
  /** Üst sınır hariç. Son kategori için `Infinity`. */
  max: number;
  note: string;
};

/** DSÖ yetişkin BKİ aralıkları. 18 yaş altı için kullanılmaz. */
export const bmiCategories: readonly BmiCategory[] = [
  {
    id: "underweight",
    label: "Zayıf",
    min: 0,
    max: 18.5,
    note: "Öğünler enerji olarak yetersiz kalıyor olabilir. Birlikte bakmak iyi olur.",
  },
  {
    id: "normal",
    label: "Normal",
    min: 18.5,
    max: 25,
    note: "Çoğu yetişkin için dengeli kabul edilen aralık. Enerji ve kan değerleri sayıyı tamamlar.",
  },
  {
    id: "overweight",
    label: "Fazla kilolu",
    min: 25,
    max: 30,
    note: "Tek başına bir hüküm değil. Günlük ritimle bu aralık yumuşayabilir.",
  },
  {
    id: "obese-1",
    label: "1. derece obezite",
    min: 30,
    max: 35,
    note: "Sayı bir başlangıç. Kısıtlama yerine size uygun, sürdürülebilir bir plan kurabiliriz.",
  },
  {
    id: "obese-2",
    label: "2. derece obezite",
    min: 35,
    max: 40,
    note: "Sayı bir başlangıç. Kısıtlama yerine size uygun, sürdürülebilir bir plan kurabiliriz.",
  },
  {
    id: "obese-3",
    label: "3. derece obezite",
    min: 40,
    max: Number.POSITIVE_INFINITY,
    note: "Sayı bir başlangıç. Kısıtlama yerine size uygun, sürdürülebilir bir plan kurabiliriz.",
  },
];

export type BmiResult = {
  bmi: number;
  category: BmiCategory;
  healthyMinKg: number;
  healthyMaxKg: number;
};

export type BmiOutcome =
  | { ok: true; result: BmiResult }
  | { ok: false; error: string };

const HEIGHT_MIN_CM = 100;
const HEIGHT_MAX_CM = 250;
const WEIGHT_MIN_KG = 30;
const WEIGHT_MAX_KG = 300;

function parseDecimal(value: string): number | null {
  const normalized = value.trim().replace(",", ".");
  if (!normalized || !/^\d+(\.\d+)?$/.test(normalized)) return null;
  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

export function categoryForBmi(bmi: number): BmiCategory {
  return (
    bmiCategories.find((category) => bmi >= category.min && bmi < category.max) ??
    bmiCategories[bmiCategories.length - 1]
  );
}

export function calculateBmi(heightCmInput: string, weightKgInput: string): BmiOutcome {
  const heightCm = parseDecimal(heightCmInput);
  const weightKg = parseDecimal(weightKgInput);

  if (heightCm === null || weightKg === null) {
    return { ok: false, error: "Boyu santimetre, kiloyu kilogram olarak girin." };
  }

  if (
    heightCm < HEIGHT_MIN_CM ||
    heightCm > HEIGHT_MAX_CM ||
    weightKg < WEIGHT_MIN_KG ||
    weightKg > WEIGHT_MAX_KG
  ) {
    return {
      ok: false,
      error: "Boy 100–250 cm, kilo 30–300 kg aralığında olmalı.",
    };
  }

  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);

  return {
    ok: true,
    result: {
      bmi,
      category: categoryForBmi(bmi),
      healthyMinKg: 18.5 * heightM * heightM,
      healthyMaxKg: 24.9 * heightM * heightM,
    },
  };
}

export function formatBmi(value: number): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  });
}

export function formatKg(value: number): string {
  return value.toLocaleString("tr-TR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
  });
}

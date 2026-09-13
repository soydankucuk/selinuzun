/**
 * Türkiye cep telefonu girişi için maskeleme ve doğrulama yardımcıları.
 * Görünen format: "5XX XXX XX XX" (10 hane, boşluklu gruplar: 3-3-2-2).
 */

/** Kullanıcı yazarken çağrılır; ham girişi "5XX XXX XX XX" formatına döker. */
export function formatPhoneInput(rawValue: string): string {
  let digits = rawValue.replace(/\D/g, "");
  // Yapıştırılan "+90 5xx..." veya "05xx..." öneklerini temizle.
  if (digits.length > 10 && digits.startsWith("90")) digits = digits.slice(2);
  else if (digits.length > 10 && digits.startsWith("0")) digits = digits.slice(1);
  digits = digits.slice(0, 10);

  const groups = [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6, 8), digits.slice(8, 10)];
  return groups.filter(Boolean).join(" ");
}

/** Gösterim formatındaki (boşluklu) numarayı doğrular: 5XX XXX XX XX. */
export const PHONE_DISPLAY_REGEX = /^5\d{2} \d{3} \d{2} \d{2}$/;

export const PHONE_FORMAT_ERROR =
  "Lütfen telefon numaranızı '5xx xxx xx xx' formatında giriniz.";

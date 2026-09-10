/**
 * Sunucu bağımlılığı OLMAYAN paylaşılan hizmet tipleri.
 *
 * `@/lib/data/services.ts` (server-only, `next/headers` içerir) yerine
 * Client Component'ler bu dosyadan import etmeli — aksi halde bundler,
 * server-only kodu tarayıcı paketine sızdırmaya çalışıp hataya düşer.
 */
export type Service = {
  id: string;
  title: string;
  description: string | null;
  durationMinutes: number;
  price: number;
};

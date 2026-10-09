import { getMapEmbedUrl, getMapUrl, siteConfig } from "@/lib/site-config";

export function LocationSection() {
  return (
    <section id="iletisim" aria-labelledby="konum-heading" className="bg-cream-50">
      <div className="container-page py-20 sm:py-24 lg:py-32">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-sage-600 uppercase">
              Konum
            </p>
            <h2
              id="konum-heading"
              className="mt-3 text-3xl font-medium sm:text-4xl"
            >
              Kliniğe nasıl gelirsiniz
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {siteConfig.contact.address}
            </p>
          </div>
          <a
            href={getMapUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-sm font-medium text-sage-700 underline-offset-4 hover:underline"
          >
            Google Haritalar&apos;da aç
          </a>
        </div>

        <div className="overflow-hidden rounded-3xl border border-border/60 bg-card shadow-soft">
          <iframe
            title={`${siteConfig.map.title} konumu`}
            src={getMapEmbedUrl()}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="aspect-[16/9] min-h-72 w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}

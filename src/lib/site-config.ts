/**
 * Marka/site meta bilgileri için tek referans nokta.
 * İsim, açıklama veya CTA metinlerini değiştirmek için burayı düzenleyin.
 */
export const siteConfig = {
  name: "Selin Uzun",
  fullName: "Diyetisyen Selin Uzun",
  tagline: "Yaşamınıza özel, bütünsel beslenme danışmanlığı",
  description:
    "Gerçek hayata uygun, kişiye özel beslenme koçluğu. Uzman diyetisyen Selin Uzun ile online veya yüz yüze randevu alın.",
  url: "https://example.com",
  locale: "tr",
  logo: {
    src: "/images/logo.jpg",
    alt: "Diyetisyen Selin Uzun logosu",
  },
  nav: [
    { label: "Hizmetler", href: "/#hizmetler" },
    { label: "Hakkımda", href: "/#hakkimda" },
    { label: "Yaklaşımım", href: "/#yaklasim" },
    { label: "SSS", href: "/#sss" },
  ],
  cta: {
    primary: { label: "Randevu Al", href: "/randevu" },
    secondary: { label: "Hizmetleri Keşfet", href: "/#hizmetler" },
  },
} as const;

export type SiteConfig = typeof siteConfig;

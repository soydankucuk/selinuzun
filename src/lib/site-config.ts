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
  /** Orijinal logo görseli — beyaz zemini kaldırmak için `mix-blend-multiply` ile render edilir. */
  logo: {
    src: "/images/logo.png",
    alt: "Diyetisyen Selin Uzun logosu",
    width: 899,
    height: 479,
  },
  nav: [
    { label: "Anasayfa", href: "/" },
    { label: "Hizmetler", href: "/#hizmetler" },
    { label: "Hakkımda", href: "/#hakkimda" },
    { label: "Blog", href: "/#blog" },
    { label: "İletişim", href: "/#iletisim" },
  ],
  cta: {
    primary: { label: "Randevu Al", href: "/randevu" },
    hero: { label: "Hemen Randevu Al", href: "/randevu" },
    secondary: { label: "Hizmetleri Keşfet", href: "/#hizmetler" },
  },
  contact: {
    /** E.164, + ve boşluksuz. Gerçek numarayı buraya yazın. */
    whatsappPhone: "905550000000",
    whatsappGreeting:
      "Merhaba Selin Hanım, randevu hakkında bilgi almak istiyorum.",
    email: "merhaba@selinuzun.com",
    address: "Bağdat Caddesi No: 00, Kadıköy / İstanbul",
    instagram: {
      handle: "@dyt.selinuzun",
      href: "https://instagram.com/dyt.selinuzun",
    },
  },
} as const;

export function getWhatsAppUrl() {
  const phone = siteConfig.contact.whatsappPhone.replace(/\D/g, "");
  const text = encodeURIComponent(siteConfig.contact.whatsappGreeting);
  return `https://wa.me/${phone}?text=${text}`;
}

export type SiteConfig = typeof siteConfig;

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
    { label: "Hakkımda", href: "/#hakkimda" },
    { label: "Hizmetler", href: "/#hizmetler" },
    { label: "Blog", href: "/#blog" },
    { label: "BKİ", href: "/#bki" },
    { label: "İletişim", href: "/#iletisim" },
  ],
  cta: {
    primary: { label: "Randevu Al", href: "/randevu" },
    hero: { label: "Hemen Randevu Al", href: "/randevu" },
    secondary: { label: "Hizmetleri Keşfet", href: "/#hizmetler" },
  },
  contact: {
    /** E.164, + ve boşluksuz. WhatsApp butonu bu numaraya yazar. */
    whatsappPhone: "905459857606",
    phoneDisplay: "0545 985 76 06",
    whatsappGreeting:
      "Merhaba Selin Hanım, randevu hakkında bilgi almak istiyorum.",
    email: "seelinkucuk@gmail.com",
    address:
      "Rumeli Mahallesi, Birim Sokak No: 2, Uysal Boulevard A Blok Daire No: 58, Çorlu / Tekirdağ",
    instagram: {
      handle: "@diyetisyenselinuzun",
      href: "https://instagram.com/diyetisyenselinuzun",
    },
  },
  /**
   * Google Haritalar işletme kaydı (Çorlu kliniği).
   * `cid`, ekrandaki “Diyetisyen Selin Uzun” kaydının kimliğidir.
   */
  map: {
    title: "Diyetisyen Selin Uzun",
    cid: "11180677230581451208",
    latitude: 41.1466747,
    longitude: 27.8188574,
    zoom: 16,
  },
} as const;

export function getWhatsAppUrl() {
  const phone = siteConfig.contact.whatsappPhone.replace(/\D/g, "");
  const text = encodeURIComponent(siteConfig.contact.whatsappGreeting);
  return `https://wa.me/${phone}?text=${text}`;
}

export function getMapUrl() {
  return `https://www.google.com/maps?cid=${siteConfig.map.cid}&hl=${siteConfig.locale}`;
}

export function getMapEmbedUrl() {
  const { cid, latitude, longitude, zoom } = siteConfig.map;
  const params = new URLSearchParams({
    cid,
    ll: `${latitude},${longitude}`,
    z: String(zoom),
    hl: siteConfig.locale,
    output: "embed",
  });
  return `https://maps.google.com/maps?${params.toString()}`;
}

export type SiteConfig = typeof siteConfig;

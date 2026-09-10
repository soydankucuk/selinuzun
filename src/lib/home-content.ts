/**
 * Anasayfa bölüm içerikleri. Metinler şimdilik yer tutucu;
 * gerçek kopya geldiğinde yalnızca bu dosyayı güncelleyin.
 */
export const homeServices = [
  {
    slug: "kilo-yonetimi",
    title: "Kilo Yönetimi",
    eyebrow: "Kişiye özel plan",
    description:
      "Kısıtlama değil, ritim. Metabolizmanıza, yaşam temposunuza ve damak tadınıza uygun sürdürülebilir bir denge kuruyoruz.",
    href: "/randevu",
  },
  {
    slug: "butunsel-beslenme",
    title: "Bütünsel Beslenme",
    eyebrow: "Zihin & beden",
    description:
      "Uyku, stres ve duygusal yeme döngülerini birlikte okuyoruz. Tabaktaki seçimler, günlük hayatınızın doğal bir uzantısı olsun.",
    href: "/randevu",
  },
  {
    slug: "online-danismanlik",
    title: "Online Danışmanlık",
    eyebrow: "Nerede olursanız",
    description:
      "Görüntülü seanslarla aynı yakınlık, evinizden. Takip, ölçüm ve menü düzenlemeleri tek bir net akışta ilerler.",
    href: "/randevu",
  },
] as const;

export const homeAbout = {
  heading: "Selin Uzun: Felsefem ve Yolculuğum",
  eyebrow: "Hakkımda",
  paragraphs: [
    "Beslenmeyi bir yasaklar listesi olarak değil, bedeninizle kurduğunuz dil olarak görüyorum. Her danışanımın hikâyesi farklı; bu yüzden kopyala-yapıştır listeler yerine sizi dinleyerek başlıyorum.",
    "Klinik temelli yaklaşımı, günlük hayatın gerçekliğiyle birleştiriyorum: sosyal yemekler, seyahat, yoğun tempo. Amaç kısa süreli bir sonuç değil; yıllarca taşıyabileceğiniz bir şefkat pratiği.",
    "Yolculuğum, bilimsel literatürü sadeleştirip masanıza indirmek. Kontrol değil, merak. Suçluluk değil, farkındalık.",
  ],
} as const;

export const homeArticles = [
  {
    slug: "duygusal-yeme",
    title: "Duygusal Yeme ile Başa Çıkmak",
    date: "2026-03-12",
    displayDate: "12 Mart 2026",
    excerpt:
      "Acıkmadığınız halde dolaba yönelmek bir irade sorunu değil; çoğu zaman düzenlenmemiş bir duygunun sesi. İlk adım, o sesi yargılamadan duymak.",
  },
  {
    slug: "su-tuketimi",
    title: "Su Tüketiminin Önemi",
    date: "2026-02-28",
    displayDate: "28 Şubat 2026",
    excerpt:
      "Enerji düşüklüğü, baş ağrısı ve atıştırma isteği sıkça susuzlukla karışır. Günün ritmine yayılmış, zorlamasız bir hidrasyon önerisi.",
  },
  {
    slug: "ogun-ritmi",
    title: "Öğün Ritmini Yeniden Kurmak",
    date: "2026-02-09",
    displayDate: "9 Şubat 2026",
    excerpt:
      "Atlanan kahvaltılar ve geceye yığılan öğünler kan şekerini sarsar. Küçük, tekrarlanabilir bir ritim çoğu diyetten daha dönüştürücüdür.",
  },
] as const;

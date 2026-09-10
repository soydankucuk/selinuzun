import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppFab } from "@/components/layout/whatsapp-fab";
import { Toaster } from "@/components/ui/sonner";

/**
 * Halka açık pazarlama sayfaları (anasayfa, /randevu, vb.) için ortak kabuk.
 * `/admin` ve `/login` bu grubun DIŞINDA olduğu için genel header/footer'ı
 * miras almaz — yönetici arayüzü kendi sade kabuğunu kullanır.
 */
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFab />
      <Toaster position="top-center" />
    </div>
  );
}

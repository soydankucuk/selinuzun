import { Mail, MapPin, Phone } from "lucide-react";

import { FadeIn } from "@/components/motion/fade-in";
import { InquiryForm } from "@/components/sections/inquiry-form";
import { SectionHeading } from "@/components/sections/section-heading";
import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

export function ContactSection() {
  return (
    <section
      id="iletisim"
      aria-labelledby="iletisim-heading"
      className="relative bg-cream-50"
    >
      <div className="container-page grid gap-14 py-20 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20 lg:py-32">
        <FadeIn inView>
          <SectionHeading
            id="iletisim-heading"
            eyebrow="İletişim"
            title="Bir soru, bir merhaba"
            description="Randevu dışı merak ettikleriniz için bu formu kullanın. Genellikle birkaç iş günü içinde dönüş yaparım."
          />
          <div className="mt-10">
            <InquiryForm />
          </div>
        </FadeIn>

        <FadeIn
          inView
          delay={0.12}
          className="flex flex-col justify-center gap-8 rounded-[2rem] border border-border/50 bg-card p-8 shadow-soft sm:p-10"
        >
          <ContactRow
            icon={<MapPin className="size-5" aria-hidden />}
            label="Adres"
            value={siteConfig.contact.address}
          />
          <ContactRow
            icon={<Phone className="size-5" aria-hidden />}
            label="Telefon"
            value={siteConfig.contact.phoneDisplay}
            href={`tel:+${siteConfig.contact.whatsappPhone}`}
          />
          <ContactRow
            icon={<Mail className="size-5" aria-hidden />}
            label="E-posta"
            value={siteConfig.contact.email}
            href={`mailto:${siteConfig.contact.email}`}
          />
          <ContactRow
            icon={<InstagramIcon className="size-5" />}
            label="Instagram"
            value={siteConfig.contact.instagram.handle}
            href={siteConfig.contact.instagram.href}
          />
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-sage-700 underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            WhatsApp ile yazın
          </a>
        </FadeIn>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const content = href ? (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="text-foreground transition-colors hover:text-sage-700"
    >
      {value}
    </a>
  ) : (
    <p className="text-foreground">{value}</p>
  );

  return (
    <div className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sage-100 text-sage-600">
        {icon}
      </span>
      <div>
        <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
          {label}
        </p>
        <div className="mt-1 text-[0.95rem] leading-relaxed">{content}</div>
      </div>
    </div>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="3.75" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="16.75" cy="7.25" r="0.9" fill="currentColor" />
    </svg>
  );
}

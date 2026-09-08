/**
 * Single source of truth for brand/site metadata.
 * Swap these values once the dietitian's real details are available.
 */
export const siteConfig = {
  name: "Nourish",
  tagline: "Holistic nutrition, tailored to your life",
  description:
    "Personalised nutrition coaching that fits real life. Book an online or in-person consultation with a registered dietitian.",
  url: "https://example.com",
  locale: "en",
  nav: [
    { label: "Services", href: "/#services" },
    { label: "About", href: "/#about" },
    { label: "Approach", href: "/#approach" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: {
    primary: { label: "Book a consultation", href: "/book" },
    secondary: { label: "Explore services", href: "/#services" },
  },
} as const;

export type SiteConfig = typeof siteConfig;

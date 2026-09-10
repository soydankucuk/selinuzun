import { getWhatsAppUrl, siteConfig } from "@/lib/site-config";

/**
 * Sabit WhatsApp iletişim butonu. Pulse halkası `prefers-reduced-motion`
 * ile kapatılır; tooltip klavye odağında da görünür.
 */
export function WhatsAppFab() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${siteConfig.name} WhatsApp — Bize Ulaşın`}
      style={{
        right: "max(1.25rem, env(safe-area-inset-right))",
        bottom: "max(1.25rem, env(safe-area-inset-bottom))",
      }}
      className="group/fab fixed z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-soft-lg outline-none transition-transform duration-300 ease-[var(--ease-out-soft)] hover:scale-[1.06] hover:bg-[#1ebe5d] focus-visible:ring-3 focus-visible:ring-sage-400/70"
    >
      <span
        aria-hidden
        className="animate-whatsapp-pulse pointer-events-none absolute inset-0 rounded-full bg-[#25D366]"
      />
      <WhatsAppIcon className="relative size-7" />
      <span className="pointer-events-none absolute right-full mr-3 rounded-full border border-border/60 bg-card/95 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground opacity-0 shadow-soft backdrop-blur transition-opacity duration-200 group-hover/fab:opacity-100 group-focus-visible/fab:opacity-100">
        Bize Ulaşın
      </span>
    </a>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
      className={className}
    >
      <path d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.55 2 2.08 6.46 2.08 11.94c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.49 0 9.96-4.46 9.96-9.94a9.86 9.86 0 0 0-2.96-7zm-7 15.27h-.01a8.24 8.24 0 0 1-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.42 5.83c.01 4.55-3.7 8.25-8.23 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.16.25-.64.8-.79.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74 1.49.64 1.89.7 2.57.59.39-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.10-.23-.16-.48-.29z" />
    </svg>
  );
}

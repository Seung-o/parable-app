"use client";

import { LOCALE_COOKIE, type Locale } from "@/lib/i18n";

/** Plain link to the other language; remembers the choice so `/` sends the visitor back to it. */
export default function LangSwitch({ to, label, className }: { to: Locale; label: string; className?: string }) {
  return (
    <a
      href={`/${to}`}
      hrefLang={to}
      lang={to}
      className={className}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`;
      }}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
      </svg>
      {label}
    </a>
  );
}

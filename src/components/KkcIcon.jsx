/**
 * Unified Duotone SVG Icon System for Thisiskkc (Zero OS Emojis).
 * Primary shapes use `currentColor` (Deep Navy #12315B in Light Mode -> Crisp Slate-100 in Dark Mode)
 * Accent shapes use KKC Vibrant Orange (#EB6B26)
 */
export default function KkcIcon({ name, className = "w-6 h-6" }) {
  const base = `shrink-0 text-kkc-navy dark:text-slate-100 ${className}`;
  const O = "var(--color-kkc-orange, #EB6B26)";

  switch (name) {
    case "home":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M5 10.5V20a1 1 0 0 0 1 1h4v-5.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V21h4a1 1 0 0 0 1-1v-9.5L12 5 5 10.5Z" fill="currentColor" />
          <path d="M2.5 11.2 11.3 3.4a1.1 1.1 0 0 1 1.4 0l8.8 7.8a1 1 0 0 1-1.3 1.5L12 5.4 3.8 12.7a1 1 0 0 1-1.3-1.5Z" fill={O} />
        </svg>
      );
    case "bed":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <circle cx="7.2" cy="11.2" r="2.2" fill={O} />
          <path d="M2.5 7.5a1.2 1.2 0 0 1 2.4 0V14h15.6a1.5 1.5 0 0 1 1.5 1.5V19a1.1 1.1 0 0 1-2.2 0v-1.5H4.9V19a1.1 1.1 0 0 1-2.4 0V7.5Z" fill="currentColor" />
          <path d="M10.5 10h7.8a3.2 3.2 0 0 1 3.2 3.2v.3H10.5V10Z" fill="currentColor" />
        </svg>
      );
    case "briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M8.5 6.5V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5h3A2.5 2.5 0 0 1 21 9v3.5H3V9a2.5 2.5 0 0 1 2.5-2.5h3Zm2-1.5v1.5h3V5h-3Z" fill="currentColor" />
          <path d="M3 13.8h18v5.2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 19v-5.2Z" fill="currentColor" />
          <rect x="9.5" y="11.2" width="5" height="3.2" rx="1" fill={O} />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M7 2.5a1.1 1.1 0 0 1 1.1 1.1V5h7.8V3.6a1.1 1.1 0 1 1 2.2 0V5h.9A2.5 2.5 0 0 1 21.5 7.5v12A2.5 2.5 0 0 1 19 22H5a2.5 2.5 0 0 1-2.5-2.5v-12A2.5 2.5 0 0 1 5 5h.9V3.6A1.1 1.1 0 0 1 7 2.5ZM5 9.5v10h14v-10H5Z" fill="currentColor" />
          <rect x="7" y="11.5" width="2.6" height="2.4" rx=".6" fill={O} />
          <rect x="10.7" y="11.5" width="2.6" height="2.4" rx=".6" fill={O} />
          <rect x="14.4" y="11.5" width="2.6" height="2.4" rx=".6" fill={O} />
          <rect x="7" y="15.1" width="2.6" height="2.4" rx=".6" fill={O} />
          <rect x="10.7" y="15.1" width="2.6" height="2.4" rx=".6" fill={O} />
        </svg>
      );
    case "food":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M6.2 3v5.2a2.8 2.8 0 0 0 2 2.7V20a1.3 1.3 0 1 0 2.6 0v-9.1a2.8 2.8 0 0 0 2-2.7V3h-1.6v4.5h-1V3H8.8v4.5h-1V3H6.2Z" fill="currentColor" />
          <path d="M17.5 3c-1.8 0-3 1.8-3 4.1 0 1.8.8 3.2 1.9 3.7V20a1.3 1.3 0 1 0 2.6 0v-9.2c1.1-.5 1.9-1.9 1.9-3.7C20.9 4.8 19.3 3 17.5 3Z" fill={O} />
        </svg>
      );
    case "cafe":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M9.5 4.2c0 1.2-1 1.7-1 2.8M13.5 3.5c0 1.2-1 1.7-1 2.8" stroke={O} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M4.5 9.5h11.5v5.2a4.8 4.8 0 0 1-4.8 4.8H9.3a4.8 4.8 0 0 1-4.8-4.8V9.5Zm11.5 1.5h1.8a2.2 2.2 0 0 1 0 4.4H16v-4.4ZM4 20.5h12.5a1 1 0 1 1 0 2H4a1 1 0 1 1 0-2Z" fill="currentColor" />
        </svg>
      );
    case "map-pin":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5c0 4.6 5.4 9.5 6.1 10.1a.6.6 0 0 0 .8 0c.7-.6 6.1-5.5 6.1-10.1A6.5 6.5 0 0 0 12 2.5Zm0 8.8a2.3 2.3 0 1 1 0-4.6 2.3 2.3 0 0 1 0 4.6Z" fill="currentColor" />
          <ellipse cx="12" cy="20.2" rx="6.5" ry="1.8" stroke={O} strokeWidth="1.8" />
        </svg>
      );
    case "megaphone":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M15.5 4.5 7.5 8.5H4.8A1.8 1.8 0 0 0 3 10.3v3.4a1.8 1.8 0 0 0 1.8 1.8h1l1.2 4a1.2 1.2 0 0 0 2.3-.7l-.8-3.3 7 3.5V4.5Z" fill="currentColor" />
          <path d="M18.2 8.2 20.5 6.8M18.6 12H21M18.2 15.8l2.3 1.4" stroke={O} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "wallet":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M5 6.5 16.5 4a1.5 1.5 0 0 1 1.8 1.4V7H5v-.5Z" fill={O} />
          <rect x="3" y="7" width="18" height="13" rx="2.5" fill="currentColor" />
          <rect x="14.5" y="11.5" width="6.5" height="4" rx="1.5" fill={O} />
          <circle cx="17" cy="13.5" r="1" fill="#fff" />
        </svg>
      );
    case "plane":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M21 3.5 14.5 10l3.2 9.2-2.2 1.3-4.6-6.8-3.7 3.7.5 2.8-1.8 1.1-2-3.4-3.4-2 1.1-1.8 2.8.5 3.7-3.7L1.3 6.3 2.6 4.1 11.8 7.3 18.3.8A1.9 1.9 0 0 1 21 3.5Z" fill="currentColor" />
          <circle cx="17.5" cy="6.5" r="1.4" fill={O} />
        </svg>
      );
    case "bus":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <rect x="4" y="3" width="16" height="15.5" rx="3" fill="currentColor" />
          <rect x="6.5" y="6" width="11" height="5.5" rx="1" fill="#fff" fillOpacity=".9" />
          <circle cx="8" cy="15" r="1.3" fill={O} />
          <circle cx="16" cy="15" r="1.3" fill={O} />
          <path d="M6.5 18.5V21M17.5 18.5V21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case "car":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M5.5 10 7.4 5.6A2.2 2.2 0 0 1 9.4 4.3h5.2a2.2 2.2 0 0 1 2 1.3L18.5 10H20a1.5 1.5 0 0 1 1.5 1.5V17a1.5 1.5 0 0 1-1.5 1.5h-1v1.2a1.3 1.3 0 1 1-2.6 0v-1.2H7.6v1.2a1.3 1.3 0 1 1-2.6 0v-1.2H4A1.5 1.5 0 0 1 2.5 17v-5.5A1.5 1.5 0 0 1 4 10h1.5Z" fill="currentColor" />
          <circle cx="6.8" cy="14" r="1.3" fill={O} />
          <circle cx="17.2" cy="14" r="1.3" fill={O} />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="currentColor" />
          <path d="M12 7v5l3.5 2" stroke={O} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "fuel":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M4.5 5A2 2 0 0 1 6.5 3h7a2 2 0 0 1 2 2v16h-11V5Z" fill="currentColor" />
          <path d="M15.5 8h1.5a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V9.5l-2.2-2.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M10 11.5c1.4 1.8 2 2.9 2 3.8a2 2 0 1 1-4 0c0-.9.6-2 2-3.8Z" fill={O} />
        </svg>
      );
    case "ticket":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M3 7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2.5a2.5 2.5 0 0 0 0-5V7Z" fill="currentColor" />
          <path d="M12 8.5 13 10.6l2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3 1-2.1Z" fill={O} />
        </svg>
      );
    case "weather":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={`shrink-0 text-white ${className}`} aria-hidden="true">
          <circle cx="15.5" cy="9" r="3.4" fill={O} />
          <path d="M15.5 3.2v1.4M21.3 9h-1.4M19.6 4.9l-1 1M11.4 4.9l1 1" stroke={O} strokeWidth="1.7" strokeLinecap="round" />
          <path d="M7.5 19.5h9.2a3.8 3.8 0 0 0 .5-7.6 5.2 5.2 0 0 0-10-1.2A4.2 4.2 0 0 0 7.5 19.5Z" fill="currentColor" />
        </svg>
      );
    case "moon":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z" fill="currentColor" />
          <circle cx="17" cy="6.5" r="1.4" fill={O} />
        </svg>
      );
    case "sun":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" fill={O} />
          <path d="M12 2.8v2.2M12 19v2.2M2.8 12H5M19 12h2.2M5.5 5.5l1.6 1.6M16.9 16.9l1.6 1.6M18.5 5.5l-1.6 1.6M7.1 16.9l-1.6 1.6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "menu":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M4 7h16M4 12h16" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M4 17h10" stroke={O} strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case "close":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
      );
    case "star":
      return (
        <svg viewBox="0 0 24 24" fill={O} className={`shrink-0 ${className}`} aria-hidden="true">
          <path d="M12 2.8l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.34l-5.7 3 1.09-6.35-4.61-4.49 6.37-.93L12 2.8Z" />
        </svg>
      );
    case "user":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <circle cx="11.5" cy="8" r="4" fill="currentColor" />
          <path d="M4.5 19.5c0-3.3 3.1-5.5 7-5.5s7 2.2 7 5.5v.5h-14v-.5Z" fill="currentColor" />
          <circle cx="18.5" cy="17.5" r="3.2" fill={O} />
        </svg>
      );
    case "search":
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={base} aria-hidden="true">
          <circle cx="11" cy="11" r="6.8" stroke="currentColor" strokeWidth="2.4" />
          <path d="M16.2 16.2 20.5 20.5" stroke={O} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
  }
}

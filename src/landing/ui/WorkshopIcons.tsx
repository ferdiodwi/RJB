"use client";

import {
  glyphFlagsFromBlock,
  glyphFlagsFromItem,
  svgRoundStrokeProps,
  type LandingBlock,
  type LandingItem,
} from "../lib/helpers";

export function WhatsAppIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.03 2C6.51 2 2.04 6.47 2.04 11.99c0 1.76.46 3.48 1.33 4.99L2 22l5.16-1.35a9.95 9.95 0 0 0 4.87 1.25h.01c5.52 0 9.99-4.47 9.99-9.99S17.55 2 12.03 2Zm5.8 14.12c-.24.68-1.42 1.3-1.96 1.38-.51.08-1.15.11-1.85-.11-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05s.76-2.16 1.03-2.46c.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.59.83 2.04.9 2.19.08.15.13.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.17.3.78 1.28 1.67 2.08 1.15 1.02 2.11 1.34 2.41 1.49.3.15.48.13.66-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.5.22.57.34.08.13.08.73-.17 1.41Z" />
    </svg>
  );
}

export function ArrowRightIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      {...svgRoundStrokeProps()}
      aria-hidden="true"
      className={className}
    >
      <path d="M4 10h12M11.5 5.5 16 10l-4.5 4.5" />
    </svg>
  );
}

export function CheckBadgeIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      width={20}
      height={20}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      {...svgRoundStrokeProps()}
      aria-hidden="true"
      className={className}
    >
      <path d="M4.5 10.5 8.2 14.2 15.8 6.2" />
    </svg>
  );
}

export function StarIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 20 20" width={15} height={15} fill="currentColor" aria-hidden="true" className={className}>
      <path d="M10 1.8l2.47 5.01 5.53.8-4 3.9.94 5.51L10 14.42l-4.94 2.6.94-5.51-4-3.9 5.53-.8L10 1.8Z" />
    </svg>
  );
}

export function StatGlyph({ item, className }: { item: LandingItem; className: string }) {
  const flags = glyphFlagsFromItem(item);

  if (flags.isCalendar) {
    return (
      <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
        <path d="M8 3.2v3.6M16 3.2v3.6M3.5 9.5h17M8 13.5h2M12 13.5h2M16 13.5h1M8 17h2M12 17h2" />
      </svg>
    );
  }

  if (flags.isBike) {
    return (
      <svg viewBox="0 0 28 24" width={30} height={26} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <circle cx="6.5" cy="17.5" r="4" />
        <circle cx="21.5" cy="17.5" r="4" />
        <path d="M6.5 17.5 11.5 10h6l3.5 7.5M10 7.5h4.5M17.5 10l2-4h3" />
      </svg>
    );
  }

  if (flags.isFlag) {
    return (
      <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <path d="M5 20V5M5 5.5c3-1.5 6 1.5 9 0 2.5-1.2 4.5-.5 5.5.3v7.4c-1-.8-3-1.5-5.5-.3-3 1.5-6-1.5-9 0" />
        <path d="M8.5 5.5v7.2M12.5 5.7v7.2M16 5.2v7.2M5 9h14.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
      <path d="M4.5 17.5a8.5 8.5 0 1 1 15 0" />
      <path d="M12 15l4-4.5M6.5 10.5l1.3.8M12 7.5V9M17.5 10.5l-1.3.8" />
      <circle cx="12" cy="15.5" r="1.4" fill="currentColor" />
    </svg>
  );
}

export function ServiceGlyph({ block, className }: { block: LandingBlock; className: string }) {
  const flags = glyphFlagsFromBlock(block);

  if (flags.isEngine) {
    return (
      <svg viewBox="0 0 36 36" width={36} height={36} fill="none" stroke="currentColor" strokeWidth="2.1" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <path d="M11 10h12v4l4 2.5v8l-4 2.5H13l-4-3v-10l2-4Z" />
        <path d="M14 7h6M17 7v3M6 16h3M6 21h3M27 18h4M29 14v8" />
      </svg>
    );
  }

  if (flags.isEcu) {
    return (
      <svg viewBox="0 0 36 36" width={36} height={36} fill="none" stroke="currentColor" strokeWidth="2.1" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <rect x="10" y="10" width="16" height="16" rx="2" />
        <rect x="14" y="14" width="8" height="8" rx="1" />
        <path d="M14 6v4M18 6v4M22 6v4M14 26v4M18 26v4M22 26v4M6 14h4M6 18h4M6 22h4M26 14h4M26 18h4M26 22h4" />
      </svg>
    );
  }

  if (flags.isPiston) {
    return (
      <svg viewBox="0 0 36 36" width={36} height={36} fill="none" stroke="currentColor" strokeWidth="2.1" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <path d="M13 8h10l2 3v9H11v-9l2-3Z" />
        <path d="M11 13h14M11 16.5h14M18 20v9M15 29h6" />
      </svg>
    );
  }

  if (flags.isDyno) {
    return (
      <svg viewBox="0 0 36 36" width={36} height={36} fill="none" stroke="currentColor" strokeWidth="2.1" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <path d="M6.5 24.5a12.5 12.5 0 1 1 23 0" />
        <path d="M18 22l5.8-6.4M9.5 15l2 1.2M18 11v2.2M26.5 15l-2 1.2" />
        <circle cx="18" cy="22.5" r="1.8" fill="currentColor" />
      </svg>
    );
  }

  if (flags.isRacing) {
    return (
      <svg viewBox="0 0 36 36" width={36} height={36} fill="none" stroke="currentColor" strokeWidth="2.1" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <path d="M7 29V9M7 9.5c4-2 7.5 2 11.5 0 3.2-1.6 5.5-.6 7.5.5v9c-2-1.1-4.3-2.1-7.5-.5-4 2-7.5-2-11.5 0" />
        <path d="M11.5 9v9.5M16 9.5v9.5M20.5 9v9.5M7 14h19" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" width={36} height={36} fill="none" stroke="currentColor" strokeWidth="2.1" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
      <path d="M23.5 7.5a5.5 5.5 0 0 0-7.2 7.2L8.2 22.8a2.3 2.3 0 1 0 3.2 3.2l8.1-8.1a5.5 5.5 0 0 0 7.2-7.2l-3.1 3.1-3.2-.6-.6-3.2 3.7-2.5Z" />
    </svg>
  );
}

export function ContactGlyph({ item, className }: { item: LandingItem; className: string }) {
  const flags = glyphFlagsFromItem(item);

  if (flags.isMail) {
    return (
      <svg viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <rect x="2.5" y="4.5" width="15" height="11" rx="1.8" />
        <path d="m3 5.5 7 5 7-5" />
      </svg>
    );
  }

  if (flags.isClock) {
    return (
      <svg viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <circle cx="10" cy="10" r="7.2" />
        <path d="M10 6v4.2l2.8 1.6" />
      </svg>
    );
  }

  if (flags.isPin) {
    return (
      <svg viewBox="0 0 20 20" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <path d="M10 17.2s5.2-4.6 5.2-8.7a5.2 5.2 0 1 0-10.4 0c0 4.1 5.2 8.7 5.2 8.7Z" />
        <circle cx="10" cy="8.5" r="1.8" />
      </svg>
    );
  }

  return <WhatsAppIcon className={className} />;
}

export function SocialGlyph({ item, className }: { item: LandingItem; className: string }) {
  const flags = glyphFlagsFromItem(item);

  if (flags.isTikTok) {
    return (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="currentColor" aria-hidden="true" className={className}>
        <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
      </svg>
    );
  }

  if (flags.isYouTube) {
    return (
      <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.9" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
        <rect x="2.5" y="5.5" width="19" height="13" rx="3.5" />
        <path d="M10.2 9.2 15 12l-4.8 2.8V9.2Z" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="1.9" {...svgRoundStrokeProps()} aria-hidden="true" className={className}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

// All custom 2D minimal SVG illustrations + UI icons
// Tri-color palette: teal (primary), coral (accent), cream (background), ink (text)

import type { SVGProps } from "react";

export function ToothMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 48 48" fill="none" {...props}>
      <path
        d="M14 6c-4.4 0-8 3.4-8 7.6 0 2.4.6 4 1.2 5.6.7 1.7 1.4 3.6 1.6 6.4.2 2.7.5 6.2 1.4 9.6.6 2.4 1.6 4.8 3 6 .8.7 1.7 1 2.6.8 1.6-.4 2.2-2.1 2.4-3.7.3-2.2.5-4.5 1-6.6.4-1.7 1.3-3.7 3.2-3.7h.4c1.9 0 2.8 2 3.2 3.7.5 2.1.7 4.4 1 6.6.2 1.6.8 3.3 2.4 3.7.9.2 1.8-.1 2.6-.8 1.4-1.2 2.4-3.6 3-6 .9-3.4 1.2-6.9 1.4-9.6.2-2.8.9-4.7 1.6-6.4.6-1.6 1.2-3.2 1.2-5.6C40 9.4 36.4 6 32 6c-2.6 0-4.4 1.2-6 2.2-1.2.8-2.2 1.4-3.4 1.4-1.2 0-2.2-.6-3.4-1.4-1.6-1-3.4-2.2-6-2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

export function ToothHero(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 360 360" fill="none" {...props}>
      {/* outer ring */}
      <circle cx="180" cy="180" r="170" stroke="currentColor" strokeOpacity="0.15" strokeDasharray="2 6" />
      <circle cx="180" cy="180" r="140" stroke="currentColor" strokeOpacity="0.2" />

      {/* tooth */}
      <g transform="translate(70 60)">
        <path
          d="M28 12c-8.8 0-16 6.8-16 15.2 0 4.8 1.2 8 2.4 11.2 1.4 3.4 2.8 7.2 3.2 12.8.4 5.4 1 12.4 2.8 19.2 1.2 4.8 3.2 9.6 6 12 1.6 1.4 3.4 2 5.2 1.6 3.2-.8 4.4-4.2 4.8-7.4.6-4.4 1-9 2-13.2.8-3.4 2.6-7.4 6.4-7.4h.8c3.8 0 5.6 4 6.4 7.4 1 4.2 1.4 8.8 2 13.2.4 3.2 1.6 6.6 4.8 7.4 1.8.4 3.6-.2 5.2-1.6 2.8-2.4 4.8-7.2 6-12 1.8-6.8 2.4-13.8 2.8-19.2.4-5.6 1.8-9.4 3.2-12.8 1.2-3.2 2.4-6.4 2.4-11.2C76 18.8 68.8 12 60 12c-5.2 0-8.8 2.4-12 4.4-2.4 1.6-4.4 2.8-6.8 2.8-2.4 0-4.4-1.2-6.8-2.8C31.2 14.4 27.6 12 22.4 12"
          fill="currentColor"
          fillOpacity="0.12"
          stroke="currentColor"
          strokeWidth="2.5"
        />
        {/* highlight */}
        <path
          d="M30 26c-2.6 1.4-4 4-3.6 7.2"
          stroke="currentColor"
          strokeOpacity="0.5"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* sparkles */}
      <g className="text-[var(--color-coral-500)]">
        <path d="M70 80l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="currentColor" />
        <circle cx="290" cy="120" r="4" fill="currentColor" />
        <path d="M300 250l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="currentColor" />
        <circle cx="80" cy="260" r="3" fill="currentColor" />
      </g>
    </svg>
  );
}

export function IconImplant(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M16 3c-3.3 0-6 2.7-6 6v4c0 2-1 3-2 4-1.5 1.5-2 3-2 5 0 4 2 7 4 7 1 0 1.6-1 2-3l1-6c.2-1.2.7-2 1.5-2.7.7-.7 1-1.3 1-2.3v-2c0-1 .8-2 1.5-2s1.5 1 1.5 2v2c0 1 .3 1.6 1 2.3.8.7 1.3 1.5 1.5 2.7l1 6c.4 2 1 3 2 3 2 0 4-3 4-7 0-2-.5-3.5-2-5-1-1-2-2-2-4V9c0-3.3-2.7-6-6-6z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M11 9h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconRootCanal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M16 3c-4.4 0-8 3-8 7 0 2 .4 3.4 1 5 .6 1.5 1.2 3.2 1.4 5.6.2 2.4.5 5.5 1.2 8.5.5 2 1.4 4 2.6 5 .7.6 1.4.8 2.2.6 1.4-.4 1.9-1.8 2-3.2.2-1.9.4-3.9.8-5.7.4-1.4 1-3 2.6-3h.4c1.6 0 2.2 1.6 2.6 3 .4 1.8.6 3.8.8 5.7.1 1.4.6 2.8 2 3.2.8.2 1.5 0 2.2-.6 1.2-1 2.1-3 2.6-5 .7-3 1-6.1 1.2-8.5.2-2.4.8-4.1 1.4-5.6.6-1.6 1-3 1-5 0-4-3.6-7-8-7-2.2 0-3.7 1-5 1.8-1 .6-1.8 1.2-2.8 1.2s-1.8-.6-2.8-1.2C19.7 4 18.2 3 16 3z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M14 18l2 4 2-4M13 23l3 5 3-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSmile(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <circle cx="16" cy="16" r="12" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="11.5" cy="13" r="1.2" fill="currentColor" />
      <circle cx="20.5" cy="13" r="1.2" fill="currentColor" />
      <path d="M10 19c1.4 2.4 3.6 4 6 4s4.6-1.6 6-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconShield(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M16 3l11 4v8c0 7-4.6 12.4-11 14-6.4-1.6-11-7-11-14V7l11-4z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M11 16l3.5 3.5L21 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconHeart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <path d="M16 27s-9-5.4-9-13c0-3.6 2.6-6 5.8-6 1.9 0 3.4 1 4.2 2.4C17.6 9 19.1 8 21 8c3.2 0 5.8 2.4 5.8 6 0 7.6-9 13-9 13" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

export function IconChild(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" {...props}>
      <circle cx="16" cy="9" r="5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M7 27c0-5 4-9 9-9s9 4 9 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="13.5" cy="9" r="0.9" fill="currentColor" />
      <circle cx="18.5" cy="9" r="0.9" fill="currentColor" />
      <path d="M14 11.5c.6.5 1.3.8 2 .8s1.4-.3 2-.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconSparkle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6L12 3z" fill="currentColor" />
    </svg>
  );
}

export function IconStar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l2.9 6.6 7.1.7-5.4 4.8 1.7 7-6.3-3.7-6.3 3.7 1.7-7L2 9.3l7.1-.7L12 2z" />
    </svg>
  );
}

export function IconPhone(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

export function IconPin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function IconClock(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

export function IconMail(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

export function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export function IconArrow(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconMenu(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...props}>
      <path d="M6 6l12 12M6 18L18 6" />
    </svg>
  );
}

// Abstract clinic interior 2D illustration
export function ClinicScene(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 600 480" fill="none" {...props}>
      {/* floor */}
      <rect x="0" y="380" width="600" height="100" fill="var(--color-teal-100)" />
      <line x1="0" y1="380" x2="600" y2="380" stroke="var(--color-teal-200)" />

      {/* wall art frame */}
      <rect x="60" y="60" width="120" height="160" rx="6" fill="var(--color-cream-100)" stroke="var(--color-teal-200)" />
      <circle cx="120" cy="120" r="22" fill="var(--color-coral-400)" fillOpacity="0.4" />
      <rect x="80" y="160" width="80" height="40" rx="4" fill="var(--color-teal-400)" fillOpacity="0.3" />

      {/* plant */}
      <g>
        <rect x="450" y="320" width="40" height="50" rx="4" fill="var(--color-coral-500)" />
        <path d="M470 320c-30-10-30-50 0-60 30 10 30 50 0 60z" fill="var(--color-teal-500)" />
        <path d="M470 320c-20-30-10-70 10-80" stroke="var(--color-teal-500)" strokeWidth="3" strokeLinecap="round" fill="none" />
      </g>

      {/* dental chair */}
      <g transform="translate(220 200)">
        {/* base */}
        <ellipse cx="80" cy="180" rx="60" ry="10" fill="var(--color-ink-300)" />
        <rect x="60" y="160" width="40" height="20" rx="4" fill="var(--color-ink-700)" />
        {/* seat */}
        <rect x="20" y="80" width="140" height="80" rx="20" fill="var(--color-teal-500)" />
        <rect x="20" y="80" width="140" height="20" rx="10" fill="var(--color-teal-600)" />
        {/* backrest */}
        <rect x="20" y="0" width="40" height="90" rx="16" fill="var(--color-teal-500)" />
        {/* lamp */}
        <path d="M170 60 Q200 30 230 60" stroke="var(--color-ink-700)" strokeWidth="4" fill="none" />
        <circle cx="232" cy="62" r="14" fill="var(--color-coral-400)" />
        <line x1="232" y1="76" x2="232" y2="100" stroke="var(--color-coral-500)" strokeWidth="2" strokeDasharray="3 3" />
      </g>

      {/* small table */}
      <g transform="translate(400 320)">
        <rect x="0" y="0" width="80" height="50" rx="4" fill="var(--color-cream-200)" />
        <rect x="10" y="10" width="22" height="30" rx="2" fill="var(--color-teal-400)" />
        <rect x="38" y="14" width="32" height="6" rx="2" fill="var(--color-coral-400)" />
      </g>
    </svg>
  );
}

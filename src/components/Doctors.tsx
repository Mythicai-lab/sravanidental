import { useReveal } from "../hooks/useReveal";
import { ToothMark } from "./icons";

const doctors = [
  {
    name: "Dr. Sravani",
    role: "Founder, Chief Dental Surgeon",
    qual: "BDS, MDS (Endodontics)",
    bio: "Specialist in endodontic surgery and painless single-visit root canals. Over twelve years of experience in restorative and emergency dental care.",
    color: "#0f5e5a",
    accent: "#c7553a",
    initials: "DS",
  },
  {
    name: "Dr. Rajvardhan",
    role: "Implantologist, Prosthodontist",
    qual: "BDS, MDS (Prosthodontics)",
    bio: "Focused on full-mouth implants, fixed prosthetics, and cosmetic restorations. Manages complex rehabilitation cases with a measured, evidence-based approach.",
    color: "#c7553a",
    accent: "#2a9d96",
    initials: "DR",
  },
];

function DoctorPortrait({
  color,
  accent,
  initials,
}: {
  color: string;
  accent: string;
  initials: string;
}) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--color-cream-soft)] to-white sm:rounded-3xl">
      <svg viewBox="0 0 300 375" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id={`dots-${initials}`} x="0" y="0" width="22" height="22" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={color} fillOpacity="0.15" />
          </pattern>
        </defs>
        <rect width="300" height="375" fill={`url(#dots-${initials})`} />
        <circle cx="150" cy="160" r="110" fill={accent} fillOpacity="0.18" />
        <circle cx="150" cy="160" r="80" fill={color} fillOpacity="0.12" />
        <path d="M40 375 C 40 290, 100 270, 150 270 C 200 270, 260 290, 260 375 Z" fill={color} />
        <path d="M150 270 L150 320" stroke="white" strokeWidth="2" />
        <circle cx="150" cy="335" r="4" fill={accent} />
        <rect x="135" y="240" width="30" height="40" fill="#e8c8a8" />
        <path d="M135 270 Q 150 280 165 270" fill={color} fillOpacity="0.4" />
        <ellipse cx="150" cy="190" rx="55" ry="65" fill="#f0d4b4" />
        <path d="M95 175 C 95 120, 205 120, 205 175 C 205 150, 195 130, 150 125 C 105 130, 95 150, 95 175 Z" fill="#1a1a1a" />
        <circle cx="132" cy="190" r="10" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
        <circle cx="168" cy="190" r="10" fill="none" stroke="#1a1a1a" strokeWidth="1.5" />
        <line x1="142" y1="190" x2="158" y2="190" stroke="#1a1a1a" strokeWidth="1.5" />
        <path d="M138 215 Q 150 225 162 215" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <g transform="translate(195 290)">
          <rect x="0" y="0" width="50" height="30" rx="6" fill="white" stroke={color} />
          <text x="25" y="20" textAnchor="middle" fontSize="10" fill={color} fontFamily="Inter, sans-serif" fontWeight="700">
            {initials}
          </text>
        </g>
      </svg>
    </div>
  );
}

export default function Doctors() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="doctors" className="relative bg-[var(--color-cream)] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div ref={ref} className="reveal mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-teal-200)] bg-white/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-teal-600)] sm:text-xs sm:tracking-[0.2em]">
            <ToothMark className="h-3.5 w-3.5" />
            The team
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:mt-6 sm:text-4xl lg:text-5xl">
            Specialist clinicians.{" "}
            <span className="text-[var(--color-teal-600)]">Considered care.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-3)] sm:mt-4 sm:text-base">
            Two experienced practitioners with postgraduate training, working to a single
            standard: treat every patient the way we would want our own family to be treated.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2">
          {doctors.map((d, i) => (
            <DoctorCard key={d.name} index={i} {...d} />
          ))}
        </div>
      </div>
    </section>
  );
}

function DoctorCard({
  name,
  role,
  qual,
  bio,
  color,
  accent,
  initials,
  index,
}: typeof doctors[number] & { index: number }) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      className="reveal lift group relative overflow-hidden rounded-2xl border border-[var(--color-teal-100)] bg-white p-4 sm:rounded-3xl sm:p-5"
    >
      <div className="grid gap-4 sm:grid-cols-5 sm:gap-6">
        <div className="sm:col-span-2">
          <DoctorPortrait color={color} accent={accent} initials={initials} />
        </div>
        <div className="sm:col-span-3 sm:py-2">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--color-coral-500)] sm:text-xs">
            {qual}
          </div>
          <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[var(--color-ink)] sm:mt-2 sm:text-2xl">
            {name}
          </h3>
          <div className="mt-0.5 text-sm font-medium text-[var(--color-teal-600)] sm:mt-1">{role}</div>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-3)] sm:mt-4">{bio}</p>
          <div className="mt-4 flex flex-wrap gap-1.5 sm:mt-5 sm:gap-2">
            {["Endodontics", "Implants", "Prosthodontics"].map((t) => (
              <span
                key={t}
                className="rounded-full bg-[var(--color-cream-soft)] px-2.5 py-1 text-[11px] font-medium text-[var(--color-ink-2)] sm:text-xs"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useReveal } from "../hooks/useReveal";

const steps = [
  {
    n: "01",
    title: "Book in under a minute",
    desc: "Call, message on WhatsApp, or use the form. Same-day appointments are often available.",
  },
  {
    n: "02",
    title: "Consultation and diagnosis",
    desc: "A relaxed exam, digital X-rays, and a written treatment plan with itemised pricing.",
  },
  {
    n: "03",
    title: "Treatment in a single visit",
    desc: "Most procedures completed in one sitting using modern, gentle technology.",
  },
  {
    n: "04",
    title: "Follow-up and prevention",
    desc: "Post-treatment check-in, written care instructions, and reminders for your next visit.",
  },
];

export default function Process() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="relative overflow-hidden bg-[var(--color-ink)] py-20 text-white sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute inset-0 opacity-25">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="dotgrid" x="0" y="0" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="1" cy="1" r="1" fill="white" fillOpacity="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dotgrid)" />
        </svg>
      </div>
      <div ref={ref} className="reveal relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-coral-300)] sm:text-xs sm:tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral-300)]" />
              How it works
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:mt-6 sm:text-4xl lg:text-5xl">
              From first call to{" "}
              <span className="text-[var(--color-coral-300)]">final visit,</span> in four steps.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:mt-5 sm:text-base">
              We attend to the details that matter: short waiting times, gentle anaesthesia,
              soothing music, and a team that explains every step before it happens.
            </p>
            <a
              href="https://wa.me/919492404250?text=Hello%20Sravani%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noreferrer"
              className="press mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--color-coral-500)] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[var(--color-coral-300)] sm:mt-8 sm:px-6 sm:py-3.5"
            >
              Book an appointment
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="relative grid gap-3 sm:grid-cols-2 sm:gap-4">
              <div className="pointer-events-none absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-white/20 to-transparent sm:block" />
              {steps.map((s, i) => (
                <div
                  key={s.n}
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className="reveal group relative rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-all hover:border-[var(--color-coral-300)]/40 hover:bg-white/[0.06] sm:p-6"
                >
                  <div className="font-display text-2xl font-semibold text-[var(--color-coral-300)] sm:text-3xl">
                    {s.n}
                  </div>
                  <h3 className="mt-2 font-display text-base font-semibold sm:mt-3 sm:text-lg">
                    {s.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/60">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

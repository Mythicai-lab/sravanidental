import { useState } from "react";
import { IconPhone, IconPin, IconClock, IconMail, IconArrow, IconCheck } from "./icons";
import { useReveal } from "../hooks/useReveal";
import { WhatsAppIcon, waLink } from "./WhatsAppFab";

export default function Contact() {
  const ref = useReveal<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4500);
  }

  return (
    <section id="contact" className="relative bg-[var(--color-cream)] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div ref={ref} className="reveal grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--color-teal-100)] bg-[var(--color-ink)] p-6 text-white sm:p-8">
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-[var(--color-coral-500)]/30 blur-2xl" />
              <div className="pointer-events-none absolute -bottom-16 -left-12 h-44 w-44 rounded-full bg-[var(--color-teal-500)]/30 blur-2xl" />

              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-coral-300)] sm:text-xs sm:tracking-[0.2em]">
                  Visit the clinic
                </div>
                <h2 className="mt-4 font-display text-2xl font-semibold leading-tight sm:mt-5 sm:text-3xl lg:text-4xl">
                  We would be glad to see you.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-white/70 sm:mt-3">
                  Walk-ins are welcome. A quick call ahead helps us prepare for your visit and
                  keep waiting times short.
                </p>

                <div className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
                  <InfoRow
                    icon={<IconPin className="h-4 w-4" />}
                    label="Address"
                    value="First Floor, Assisi Towers, Plot No 11, beside St John The Baptist Church, Lakshmipuram Colony, AS Rao Nagar, Hyderabad 500062"
                  />
                  <InfoRow
                    icon={<IconPhone className="h-4 w-4" />}
                    label="Phone"
                    value={
                      <a href="tel:09492404250" className="hover:text-[var(--color-coral-300)]">
                        094924 04250
                      </a>
                    }
                  />
                  <InfoRow
                    icon={<IconClock className="h-4 w-4" />}
                    label="Hours"
                    value="Mon – Sun · 9:00 AM – 9:00 PM"
                  />
                  <InfoRow
                    icon={<IconMail className="h-4 w-4" />}
                    label="Email"
                    value={
                      <a
                        href="mailto:hello@sravanidentalcare.in"
                        className="hover:text-[var(--color-coral-300)]"
                      >
                        hello@sravanidentalcare.in
                      </a>
                    }
                  />
                </div>

                <div className="relative mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row">
                  <a
                    href="https://maps.google.com/?q=AS+Rao+Nagar+Hyderabad"
                    target="_blank"
                    rel="noreferrer"
                    className="press inline-flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-semibold text-[var(--color-ink)] transition-all hover:-translate-y-0.5"
                  >
                    Get directions
                    <IconArrow className="h-4 w-4" />
                  </a>
                  <a
                    href={waLink()}
                    target="_blank"
                    rel="noreferrer"
                    className="press inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    WhatsApp us
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-[var(--color-teal-100)] bg-white sm:mt-5 sm:rounded-3xl">
              <div className="relative aspect-[4/3] w-full">
                <svg viewBox="0 0 400 300" className="h-full w-full">
                  <rect width="400" height="300" fill="var(--color-cream)" />
                  <path d="M0 150 L400 150" stroke="white" strokeWidth="14" />
                  <path d="M200 0 L200 300" stroke="white" strokeWidth="14" />
                  <path d="M0 60 L400 60" stroke="white" strokeWidth="6" />
                  <path d="M0 240 L400 240" stroke="white" strokeWidth="6" />
                  <path d="M80 0 L80 300" stroke="white" strokeWidth="6" />
                  <path d="M320 0 L320 300" stroke="white" strokeWidth="6" />
                  <rect x="20" y="80" width="40" height="50" fill="var(--color-teal-100)" />
                  <rect x="110" y="20" width="60" height="30" fill="var(--color-teal-100)" />
                  <rect x="240" y="170" width="60" height="50" fill="var(--color-teal-100)" />
                  <rect x="340" y="20" width="40" height="30" fill="var(--color-teal-100)" />
                  <rect x="20" y="170" width="50" height="50" fill="var(--color-coral-100)" />
                  <g transform="translate(180 110)">
                    <circle r="20" fill="var(--color-coral-500)" fillOpacity="0.2">
                      <animate attributeName="r" values="14;28;14" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="fill-opacity" values="0.4;0;0.4" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                    <path
                      d="M0 -12c-5 0-9 4-9 9 0 7 9 16 9 16s9-9 9-16c0-5-4-9-9-9z"
                      fill="var(--color-coral-500)"
                    />
                    <circle r="3.5" cy="-3" fill="white" />
                  </g>
                  <text
                    x="210"
                    y="115"
                    fontSize="11"
                    fontWeight="600"
                    fill="var(--color-ink)"
                    fontFamily="Inter"
                  >
                    Sravani Dental Care
                  </text>
                </svg>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[var(--color-teal-100)] bg-white p-5 sm:rounded-3xl sm:p-8 lg:p-10">
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-2xl lg:text-3xl">
                Request an appointment
              </h3>
              <p className="mt-1.5 text-sm text-[var(--color-ink-3)] sm:mt-2">
                Share a few details and we will confirm your slot within 30 minutes during
                clinic hours.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:mt-8 sm:gap-5 sm:grid-cols-2">
                <Field label="Full name" placeholder="e.g. Priya Sharma" required />
                <Field label="Phone" placeholder="+91 98765 43210" type="tel" required />
                <Field
                  label="Email"
                  placeholder="you@example.com"
                  type="email"
                  className="sm:col-span-2"
                />

                <div className="sm:col-span-2">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-ink-2)] sm:text-xs">
                    Treatment
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {["Root Canal", "Implants", "Cleaning", "Cosmetic", "Kids", "Other"].map(
                      (t, i) => (
                        <label key={t} className="chip relative">
                          <input
                            type="radio"
                            name="treatment"
                            defaultChecked={i === 0}
                          />
                          {t}
                        </label>
                      )
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-ink-2)] sm:text-xs">
                    Notes
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Briefly describe your concern, preferred time, or any specific requirements."
                    className="mt-2 w-full resize-none rounded-2xl border border-[var(--color-teal-100)] bg-[var(--color-cream)] px-4 py-3 text-sm text-[var(--color-ink)] transition-all focus:border-[var(--color-teal-400)] focus:bg-white focus:ring-2 focus:ring-[var(--color-teal-100)]"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col items-stretch justify-between gap-3 pt-1 sm:flex-row sm:items-center sm:gap-4 sm:pt-2">
                  <p className="text-[11px] text-[var(--color-ink-3)] sm:text-xs">
                    Your details are used only to confirm this appointment.
                  </p>
                  <button
                    type="submit"
                    className="press group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-teal-600)] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--color-teal-400)]/20 transition-all hover:-translate-y-0.5 hover:bg-[var(--color-teal-700)]"
                  >
                    {submitted ? "Request received" : "Request appointment"}
                    {!submitted && (
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-coral-500)] transition-transform group-hover:translate-x-0.5">
                        <IconArrow className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </button>
                </div>

                {submitted && (
                  <div className="sm:col-span-2 flex items-start gap-2 rounded-2xl border border-[var(--color-teal-200)] bg-[var(--color-teal-50)] px-4 py-3 text-sm text-[var(--color-teal-600)]">
                    <IconCheck className="mt-0.5 h-4 w-4 shrink-0" />
                    Thank you. A team member will call you shortly to confirm your appointment.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 text-[var(--color-coral-300)]">
        {icon}
      </div>
      <div>
        <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50 sm:text-[11px]">
          {label}
        </div>
        <div className="mt-0.5 text-sm leading-relaxed text-white/90 sm:mt-1">{value}</div>
      </div>
    </div>
  );
}

function Field({
  label,
  className = "",
  ...rest
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <div className={className}>
      <label className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-ink-2)] sm:text-xs">
        {label}
      </label>
      <input
        {...rest}
        className="mt-2 w-full rounded-2xl border border-[var(--color-teal-100)] bg-[var(--color-cream)] px-4 py-3 text-sm text-[var(--color-ink)] transition-all focus:border-[var(--color-teal-400)] focus:bg-white focus:ring-2 focus:ring-[var(--color-teal-100)]"
      />
    </div>
  );
}

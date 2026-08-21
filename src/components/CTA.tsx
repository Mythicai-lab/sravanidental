import { IconArrow, IconPhone } from "./icons";
import { useReveal } from "../hooks/useReveal";
import { WhatsAppIcon } from "./WhatsAppFab";

export default function CTA() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section className="bg-[var(--color-cream)] py-16 sm:py-20">
      <div ref={ref} className="reveal mx-auto max-w-6xl px-4 sm:px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-3xl border border-[var(--color-teal-100)] bg-gradient-to-br from-white via-[var(--color-cream)] to-[var(--color-coral-50)] p-6 sm:rounded-[2rem] sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-[var(--color-coral-100)] blur-3xl opacity-60" />
          <div className="pointer-events-none absolute -bottom-24 -left-10 h-60 w-60 rounded-full bg-[var(--color-teal-100)] blur-3xl opacity-70" />

          <div className="relative grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-teal-200)] bg-white/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-teal-600)] sm:text-xs sm:tracking-[0.2em]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral-500)]" />
                Same-day appointments available
              </div>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:mt-5 sm:text-4xl lg:text-5xl">
                Schedule a consultation
                <span className="block text-[var(--color-coral-500)]">at your convenience.</span>
              </h2>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-[var(--color-ink-3)] sm:mt-4 sm:text-base">
                A calm, no-pressure first visit. We will examine, explain findings clearly, and
                recommend only what is clinically necessary.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
              <a
                href="https://wa.me/919492404250?text=Hello%20Sravani%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
                target="_blank"
                rel="noreferrer"
                className="press group inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-teal-600)] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[var(--color-teal-400)]/20 transition-all hover:-translate-y-0.5 hover:bg-[var(--color-teal-700)] sm:px-6 sm:py-4"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Book on WhatsApp
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-coral-500)] transition-transform group-hover:translate-x-0.5">
                  <IconArrow className="h-3.5 w-3.5" />
                </span>
              </a>
              <a
                href="tel:09492404250"
                className="press inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-ink)]/15 bg-white px-5 py-3.5 text-sm font-semibold text-[var(--color-ink)] transition-all hover:border-[var(--color-ink)]/40 sm:px-6 sm:py-4"
              >
                <IconPhone className="h-4 w-4 text-[var(--color-coral-500)]" />
                Call 094924 04250
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

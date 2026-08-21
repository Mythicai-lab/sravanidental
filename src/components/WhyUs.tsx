import { IconShield, IconHeart, IconCheck, IconSparkle, ToothMark, ClinicScene } from "./icons";
import { useReveal } from "../hooks/useReveal";

const points = [
  {
    icon: IconShield,
    title: "Hospital-grade sterilisation",
    desc: "Autoclaved instruments, single-use kits, and a hygiene protocol that meets NABH standards.",
  },
  {
    icon: IconHeart,
    title: "Transparent pricing",
    desc: "A written estimate before any treatment begins. No add-ons, no last-minute charges.",
  },
  {
    icon: IconSparkle,
    title: "Modern, gentle equipment",
    desc: "Digital X-rays, rotary endodontics, and laser-assisted procedures for faster, quieter visits.",
  },
  {
    icon: ToothMark,
    title: "Specialists under one roof",
    desc: "Endodontists, implantologists, and prosthodontists collaborating on every complex case.",
  },
];

export default function WhyUs() {
  const ref = useReveal<HTMLDivElement>();
  const ref2 = useReveal<HTMLDivElement>();

  return (
    <section id="why" className="relative bg-white py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div ref={ref} className="reveal lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="relative overflow-hidden rounded-2xl border border-[var(--color-teal-100)] bg-gradient-to-br from-[var(--color-cream)] to-white p-4 sm:rounded-[2rem] sm:p-6">
                <ClinicScene className="h-auto w-full" />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-6">
                <div className="rounded-2xl border border-[var(--color-teal-100)] bg-white p-4 sm:p-5">
                  <div className="font-display text-2xl font-semibold text-[var(--color-teal-600)] sm:text-3xl">
                    100%
                  </div>
                  <div className="mt-1 text-[11px] leading-relaxed text-[var(--color-ink-3)] sm:text-xs">
                    Single-use kits for every patient
                  </div>
                </div>
                <div className="rounded-2xl border border-[var(--color-coral-100)] bg-[var(--color-coral-50)] p-4 sm:p-5">
                  <div className="font-display text-2xl font-semibold text-[var(--color-coral-500)] sm:text-3xl">
                    Zero
                  </div>
                  <div className="mt-1 text-[11px] leading-relaxed text-[var(--color-ink-3)] sm:text-xs">
                    Hidden charges, written estimates
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div ref={ref2} className="reveal lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-coral-100)] bg-[var(--color-coral-50)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-coral-500)] sm:text-xs sm:tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral-500)]" />
              Why choose us
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:mt-6 sm:text-4xl lg:text-5xl">
              A practice built on{" "}
              <span className="text-[var(--color-coral-500)]">rigour, comfort,</span> and craft.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--color-ink-3)] sm:mt-5 sm:text-base">
              A small, women-owned clinic with a single priority: clinical outcomes that hold up
              years after the visit. Every treatment is planned, explained, and documented in
              writing before we begin.
            </p>

            <div className="mt-8 space-y-3 sm:mt-10 sm:space-y-5">
              {points.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    style={{ transitionDelay: `${i * 50}ms` }}
                    className="reveal group flex gap-4 rounded-2xl border border-transparent p-3 transition-all hover:border-[var(--color-teal-100)] hover:bg-[var(--color-cream)] sm:gap-5 sm:p-4"
                  >
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-[var(--color-teal-50)] text-[var(--color-teal-600)] transition-colors group-hover:bg-[var(--color-teal-600)] group-hover:text-white sm:h-12 sm:w-12">
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--color-ink-3)]">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 sm:mt-10">
              {["IDA Member", "Woman-Owned", "LGBTQ+ Friendly", "NABH Standards"].map((b) => (
                <span
                  key={b}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-teal-100)] bg-white px-3 py-1.5 text-[11px] font-medium text-[var(--color-ink-2)] sm:text-xs"
                >
                  <IconCheck className="h-3.5 w-3.5 text-[var(--color-teal-500)]" />
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

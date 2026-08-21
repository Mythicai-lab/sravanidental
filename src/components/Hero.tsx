import { useEffect, useRef, useState } from "react";
import { ToothHero, IconStar, IconCheck, IconArrow, IconSparkle, ToothMark } from "./icons";
import { useReveal } from "../hooks/useReveal";
import { WhatsAppIcon } from "./WhatsAppFab";

function AnimatedCounter({ target, duration = 1400 }: { target: number; duration?: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            const start = performance.now();
            const tick = (t: number) => {
              const p = Math.min(1, (t - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(eased * target));
              if (p < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return <span ref={ref}>{n.toLocaleString()}</span>;
}

export default function Hero() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="top" className="relative overflow-hidden bg-[var(--color-cream)] pt-24 sm:pt-28 lg:pt-32">
      <div className="absolute inset-0 bg-grid opacity-60" aria-hidden />
      <div className="pointer-events-none absolute -left-20 top-24 h-56 w-56 rounded-full bg-[var(--color-coral-50)] blur-3xl opacity-70 sm:h-64 sm:w-64" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-[var(--color-teal-100)] blur-3xl opacity-70 sm:h-80 sm:w-80" />

      <div
        ref={ref}
        className="reveal relative mx-auto grid max-w-7xl gap-10 px-4 pb-16 sm:px-6 sm:pb-20 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pb-28"
      >
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-teal-200)] bg-white/70 px-3 py-1.5 text-xs font-medium text-[var(--color-teal-600)] backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-coral-500)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-coral-500)]" />
            </span>
            Accepting new patients · AS Rao Nagar
          </div>

          <h1 className="mt-5 font-display text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-[var(--color-ink)] sm:mt-6 sm:text-6xl lg:text-[5rem]">
            Honest care for{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10 text-[var(--color-teal-600)]">healthy smiles</span>
              <span
                className="absolute -bottom-1 left-0 h-2.5 w-full rounded-sm bg-[var(--color-coral-100)] sm:-bottom-2 sm:h-3"
                aria-hidden
              />
            </span>
            <br className="hidden sm:block" />
            that last a lifetime.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-ink-3)] sm:mt-6 sm:text-lg">
            A calm, women-owned dental clinic in Hyderabad. Gentle root canals, implants, and
            cosmetic dentistry with transparent pricing and a clinical team that listens.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <a
              href="https://wa.me/919492404250?text=Hello%20Sravani%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
              target="_blank"
              rel="noreferrer"
              className="press group inline-flex items-center gap-2 rounded-full bg-[var(--color-teal-600)] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[var(--color-teal-400)]/20 transition-all hover:-translate-y-0.5 hover:bg-[var(--color-teal-700)] sm:px-6 sm:py-3.5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Book on WhatsApp
              <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-coral-500)] transition-transform group-hover:translate-x-0.5">
                <IconArrow className="h-3.5 w-3.5" />
              </span>
            </a>
            <a
              href="#services"
              className="press inline-flex items-center gap-2 rounded-full border border-[var(--color-ink)]/15 bg-white px-5 py-3 text-sm font-semibold text-[var(--color-ink)] transition-all hover:border-[var(--color-ink)]/40 sm:px-6 sm:py-3.5"
            >
              Explore services
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-[var(--color-teal-100)] pt-7 sm:mt-12 sm:gap-6 sm:pt-8">
            <div>
              <div className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter target={5} />.0
              </div>
              <div className="mt-1 flex items-center gap-0.5 text-[var(--color-coral-500)]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                ))}
              </div>
              <div className="mt-1 text-[11px] text-[var(--color-ink-3)] sm:text-xs">Google rating</div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter target={100} />+
              </div>
              <div className="mt-1 text-[11px] text-[var(--color-ink-3)] sm:text-xs">
                Verified reviews
              </div>
            </div>
            <div>
              <div className="font-display text-2xl font-semibold text-[var(--color-ink)] sm:text-3xl">
                <AnimatedCounter target={12} />+
              </div>
              <div className="mt-1 text-[11px] text-[var(--color-ink-3)] sm:text-xs">
                Years in Hyderabad
              </div>
            </div>
          </div>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto max-w-sm sm:max-w-md">
            <div
              className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[var(--color-coral-100)]/50 via-transparent to-[var(--color-teal-200)]/50 blur-2xl"
              aria-hidden
            />

            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-teal-100)] bg-gradient-to-br from-white to-[var(--color-cream-soft)] p-5 shadow-xl shadow-[var(--color-teal-200)]/30 sm:p-8">
              <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full bg-[var(--color-coral-50)] sm:h-32 sm:w-32" />
              <div className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[var(--color-teal-50)] sm:h-40 sm:w-40" />

              <div className="relative text-[var(--color-teal-600)]">
                <ToothHero className="floaty mx-auto h-56 w-56 sm:h-72 sm:w-72" />
              </div>

              <div className="relative mt-2 rounded-2xl border border-[var(--color-teal-100)] bg-white/85 p-3.5 backdrop-blur sm:p-4">
                <div className="flex items-center gap-3">
                  <div className="pulse-ring relative grid h-10 w-10 place-items-center rounded-full bg-[var(--color-teal-600)] text-white">
                    <ToothMark className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-[var(--color-ink)]">Open today</div>
                    <div className="text-[11px] text-[var(--color-ink-3)] sm:text-xs">
                      9:00 AM – 9:00 PM · Walk-ins welcome
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-10 hidden rounded-2xl border border-[var(--color-teal-100)] bg-white p-3 shadow-lg shadow-[var(--color-teal-200)]/30 sm:flex sm:items-center sm:gap-3">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-[var(--color-coral-50)] text-[var(--color-coral-500)]">
                <IconSparkle className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-1 text-sm font-semibold text-[var(--color-ink)]">
                  4.9 <IconStar className="h-3.5 w-3.5 text-[var(--color-coral-500)]" />
                </div>
                <div className="text-[11px] text-[var(--color-ink-3)]">Patient satisfaction</div>
              </div>
            </div>

            <div className="absolute -right-3 bottom-20 hidden rounded-2xl border border-[var(--color-teal-100)] bg-[var(--color-ink)] p-4 text-white shadow-xl sm:block">
              <div className="text-[10px] font-semibold uppercase tracking-widest text-[var(--color-coral-300)]">
                Our promise
              </div>
              <div className="mt-1.5 text-sm font-medium leading-snug">
                Pain-free · transparent · lifelong.
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-[var(--color-teal-100)] bg-white/50 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="mb-3 text-center text-[10px] font-medium uppercase tracking-[0.3em] text-[var(--color-ink-3)] sm:text-[11px]">
            Trusted by families across Hyderabad
          </div>
          <div className="relative overflow-hidden">
            <div className="marquee-track flex w-max items-center gap-8 text-xs font-medium text-[var(--color-ink-2)] sm:gap-12 sm:text-sm">
              {[
                "IDA Certified",
                "Woman-Owned",
                "LGBTQ+ Friendly",
                "Sterilised Environment",
                "12+ Years Experience",
                "100+ 5-Star Reviews",
                "IDA Certified",
                "Woman-Owned",
                "LGBTQ+ Friendly",
                "Sterilised Environment",
                "12+ Years Experience",
                "100+ 5-Star Reviews",
              ].map((t, i) => (
                <span key={i} className="flex items-center gap-3 whitespace-nowrap">
                  <IconCheck className="h-3.5 w-3.5 text-[var(--color-teal-500)] sm:h-4 sm:w-4" />
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ToothMark, IconPhone, IconPin, IconClock, IconMail } from "./icons";
import { WhatsAppIcon } from "./WhatsAppFab";

const socials = [
  { name: "Facebook", path: "M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z" },
  { name: "Instagram", path: "M16 4H8a4 4 0 00-4 4v8a4 4 0 004 4h8a4 4 0 004-4V8a4 4 0 00-4-4zm-4 11a3 3 0 110-6 3 3 0 010 6zm4.5-7.5a1 1 0 110-2 1 1 0 010 2z" },
  { name: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" },
  { name: "YouTube", path: "M21.6 7.2a2.5 2.5 0 00-1.76-1.77C18.27 5 12 5 12 5s-6.27 0-7.84.43A2.5 2.5 0 002.4 7.2 26.1 26.1 0 002 12a26.1 26.1 0 00.4 4.8 2.5 2.5 0 001.76 1.77C5.73 19 12 19 12 19s6.27 0 7.84-.43a2.5 2.5 0 001.76-1.77A26.1 26.1 0 0022 12a26.1 26.1 0 00-.4-4.8zM10 15V9l5 3-5 3z" },
  { name: "WhatsApp", path: "M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 01-.315-.094c-.74-.37-1.682-.74-2.756-1.557a11.65 11.65 0 01-2.302-2.243 7.61 7.61 0 01-1.358-2.32c-.087-.265-.018-.434.092-.553.1-.108.234-.21.351-.315.097-.087.198-.184.275-.296.087-.125.144-.27.144-.405 0-.148-.058-1.027-.486-2.176-.137-.366-.29-.6-.473-.745-.18-.142-.404-.243-.687-.243-.184 0-.368.012-.55.045a1.49 1.49 0 00-.45.124c-.314.166-.952.715-1.158 1.85-.224 1.234.165 2.78.99 4.474 1.142 2.34 2.91 4.36 5.31 5.65 2.633 1.405 4.917 1.62 5.745 1.62.243 0 .46-.02.66-.054.85-.142 1.58-.554 2.07-1.16.32-.398.51-.866.532-1.378.02-.203-.02-.378-.116-.512-.118-.166-.337-.27-.575-.358z" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[var(--color-ink)] pt-16 text-white sm:pt-20">
      <div className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none font-display text-[18vw] font-semibold leading-none tracking-tighter text-white/[0.04]">
        Sravani
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 pb-10 sm:gap-12 sm:pb-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--color-coral-500)] text-white sm:h-10 sm:w-10">
                <ToothMark className="h-5 w-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-display text-base font-semibold sm:text-lg">
                  Sravani
                </span>
                <span className="block text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--color-coral-300)] sm:text-[10px]">
                  Dental Care
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60 sm:mt-5">
              A women-owned dental clinic in AS Rao Nagar, Hyderabad. Evidence-based care,
              transparent pricing, and durable clinical results.
            </p>

            <div className="mt-5 flex flex-wrap gap-2 sm:mt-6">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href="#"
                  aria-label={s.name}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/70 transition-colors hover:border-[var(--color-coral-300)] hover:text-[var(--color-coral-300)]"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <FooterCol
              title="Clinic"
              items={["About", "Doctors", "Services", "Reviews", "Gallery"]}
            />
            <FooterCol
              title="Treatments"
              items={["Root Canal", "Implants", "Cosmetic", "Paediatric Care", "Gum Therapy"]}
            />
            <div className="col-span-2 sm:col-span-1">
              <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-coral-300)] sm:text-[11px]">
                Visit
              </div>
              <ul className="mt-3 space-y-2.5 text-sm text-white/70 sm:mt-4 sm:space-y-3">
                <li className="flex gap-2">
                  <IconPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-coral-300)]" />
                  AS Rao Nagar, Hyderabad 500062
                </li>
                <li className="flex gap-2">
                  <IconPhone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-coral-300)]" />
                  <a href="tel:09492404250" className="hover:text-white">
                    094924 04250
                  </a>
                </li>
                <li className="flex gap-2">
                  <IconClock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-coral-300)]" />
                  Mon – Sun, 9 AM – 9 PM
                </li>
                <li className="flex gap-2">
                  <IconMail className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-coral-300)]" />
                  <a href="mailto:hello@sravanidentalcare.in" className="hover:text-white">
                    hello@sravanidentalcare.in
                  </a>
                </li>
                <li className="flex gap-2">
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-coral-300)]" />
                  <a
                    href="https://wa.me/919492404250"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 py-5 text-[11px] text-white/50 sm:flex-row sm:items-center sm:gap-4 sm:py-6 sm:text-xs">
          <div>© {new Date().getFullYear()} Sravani Dental Care. AS Rao Nagar, Hyderabad.</div>
          <div className="flex gap-4 sm:gap-5">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <a href="#" className="hover:text-white">
              Terms
            </a>
            <a href="#" className="hover:text-white">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--color-coral-300)] sm:text-[11px]">
        {title}
      </div>
      <ul className="mt-3 space-y-2.5 text-sm text-white/70 sm:mt-4 sm:space-y-3">
        {items.map((it) => (
          <li key={it}>
            <a href="#" className="link-underline hover:text-white">
              {it}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

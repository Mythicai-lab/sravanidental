import { useEffect, useState } from "react";
import { IconPhone, IconMenu, IconClose, ToothMark } from "./icons";
import { WhatsAppIcon } from "./WhatsAppFab";

const links = [
  { href: "#services", label: "Services" },
  { href: "#why", label: "Why Us" },
  { href: "#doctors", label: "Doctors" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-cream)]/85 backdrop-blur-lg border-b border-[var(--color-teal-100)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:h-20 lg:px-10">
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-[var(--color-teal-600)] text-white sm:h-10 sm:w-10">
            <ToothMark className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base font-semibold tracking-tight text-[var(--color-ink)] sm:text-lg">
              Sravani
            </span>
            <span className="block text-[9px] font-medium uppercase tracking-[0.22em] text-[var(--color-teal-500)] sm:text-[10px]">
              Dental Care
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="link-underline text-sm font-medium text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-teal-600)]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <a
            href="tel:09492404250"
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-[var(--color-ink-2)] transition-colors hover:text-[var(--color-teal-600)]"
          >
            <IconPhone className="h-4 w-4" />
            094924 04250
          </a>
          <a
            href="https://wa.me/919492404250?text=Hello%20Sravani%20Dental%20Care%2C%20I%20would%20like%20to%20book%20an%20appointment."
            target="_blank"
            rel="noreferrer"
            className="press inline-flex items-center gap-2 rounded-full bg-[var(--color-teal-600)] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[var(--color-teal-700)]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="tel:09492404250"
            aria-label="Call clinic"
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-teal-100)] bg-white text-[var(--color-teal-600)]"
          >
            <IconPhone className="h-4 w-4" />
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-10 w-10 place-items-center rounded-full border border-[var(--color-teal-100)] bg-white text-[var(--color-ink-2)]"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-16 z-40 border-t border-[var(--color-teal-100)] bg-[var(--color-cream)] sm:top-[72px] lg:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3.5 text-base font-medium text-[var(--color-ink-2)] transition-colors hover:bg-[var(--color-teal-50)]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="tel:09492404250"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full border border-[var(--color-ink)]/15 bg-white px-4 py-3 text-sm font-semibold text-[var(--color-ink)]"
            >
              <IconPhone className="h-4 w-4 text-[var(--color-teal-600)]" />
              Call 094924 04250
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

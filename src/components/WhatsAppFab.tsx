import { useEffect, useRef, useState } from "react";

const PHONE = "919492404250"; // 91 + 094924 04250

export function waLink(message = "Hello Sravani Dental Care, I would like to book an appointment.") {
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

export default function WhatsAppFab() {
  const [open, setOpen] = useState(false);
  const [msg, setMsg] = useState(
    "Hello Sravani Dental Care, I would like to book an appointment for "
  );
  const [showHint, setShowHint] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  // Subtle "new message" hint after 4s of page load
  useEffect(() => {
    const t = setTimeout(() => setShowHint(true), 4000);
    return () => clearTimeout(t);
  }, []);

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        const target = e.target as HTMLElement;
        if (!target.closest("[aria-label='Chat on WhatsApp']")) setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  return (
    <>
      {open && (
        <div
          ref={panelRef}
          className="reveal is-visible fixed inset-x-3 bottom-24 z-40 sm:bottom-28 sm:right-6 sm:left-auto sm:inset-x-auto sm:w-[340px]"
          role="dialog"
          aria-label="WhatsApp chat"
        >
          <div className="overflow-hidden rounded-2xl border border-[var(--color-teal-100)] bg-white shadow-2xl shadow-[var(--color-teal-200)]/40 sm:rounded-3xl">
            <div className="relative bg-[var(--color-teal-600)] px-5 py-4 text-white">
              <div className="flex items-center gap-3">
                <div className="relative grid h-10 w-10 place-items-center rounded-full bg-white/15">
                  <span className="ping-soft" />
                  <span className="relative text-xs font-semibold">SD</span>
                </div>
                <div>
                  <div className="text-sm font-semibold">Sravani Dental Care</div>
                  <div className="flex items-center gap-1.5 text-[11px] text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral-300)]" />
                    Replies within minutes
                  </div>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                aria-label="Close chat"
                className="absolute right-3 top-3 grid h-7 w-7 place-items-center rounded-full bg-white/10 text-base leading-none text-white/80 transition-colors hover:bg-white/20"
              >
                ×
              </button>
            </div>
            <div className="space-y-3 bg-[var(--color-cream)] p-4">
              <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-white px-4 py-3 text-sm leading-relaxed text-[var(--color-ink)] shadow-sm">
                Hello. To book a dental appointment, request a quote, or ask a quick question,
                please send us a message here. We will reply on WhatsApp.
              </div>
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows={3}
                aria-label="Message"
                className="w-full resize-none rounded-2xl border border-[var(--color-teal-100)] bg-white px-4 py-3 text-sm text-[var(--color-ink)] outline-none transition-all focus:border-[var(--color-teal-400)] focus:ring-2 focus:ring-[var(--color-teal-100)]"
              />
              <a
                href={waLink(msg)}
                target="_blank"
                rel="noreferrer"
                className="press group flex items-center justify-center gap-2 rounded-full bg-[var(--color-teal-600)] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[var(--color-teal-700)]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Continue on WhatsApp
              </a>
              <div className="text-center text-[11px] text-[var(--color-ink-3)]">
                Mon – Sun, 9 AM – 9 PM
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
        {/* Tooltip hint */}
        {showHint && !open && (
          <div className="absolute -left-2 top-1/2 -translate-x-full -translate-y-1/2 whitespace-nowrap rounded-full border border-[var(--color-teal-100)] bg-white px-3 py-1.5 text-xs font-medium text-[var(--color-ink-2)] shadow-lg">
            Chat with us
          </div>
        )}

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Chat on WhatsApp"
          className="wa-fab group relative grid h-14 w-14 place-items-center rounded-full bg-[var(--color-teal-600)] text-white sm:h-16 sm:w-16"
        >
          <span className="wa-ping" aria-hidden />
          <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
        </button>
      </div>
    </>
  );
}

export function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" {...props}>
      <path d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 01-.315-.094c-.74-.37-1.682-.74-2.756-1.557a11.65 11.65 0 01-2.302-2.243 7.61 7.61 0 01-1.358-2.32c-.087-.265-.018-.434.092-.553.1-.108.234-.21.351-.315.097-.087.198-.184.275-.296.087-.125.144-.27.144-.405 0-.148-.058-1.027-.486-2.176-.137-.366-.29-.6-.473-.745-.18-.142-.404-.243-.687-.243-.184 0-.368.012-.55.045a1.49 1.49 0 00-.45.124c-.314.166-.952.715-1.158 1.85-.224 1.234.165 2.78.99 4.474 1.142 2.34 2.91 4.36 5.31 5.65 2.633 1.405 4.917 1.62 5.745 1.62.243 0 .46-.02.66-.054.85-.142 1.58-.554 2.07-1.16.32-.398.51-.866.532-1.378.02-.203-.02-.378-.116-.512-.118-.166-.337-.27-.575-.358z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 3C8.82 3 3 8.82 3 16c0 2.382.648 4.598 1.78 6.485L3 29l6.722-1.745A12.95 12.95 0 0016 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.7c-1.97 0-3.84-.53-5.47-1.45l-.39-.23-4.07 1.06 1.08-3.94-.26-.41A10.7 10.7 0 015.3 16C5.3 10.16 10.16 5.3 16 5.3S26.7 10.16 26.7 16 21.84 26.7 16 26.7z"
      />
    </svg>
  );
}

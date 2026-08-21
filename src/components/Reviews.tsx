import { IconStar } from "./icons";
import { useReveal } from "../hooks/useReveal";

const reviews = [
  {
    name: "Venkaiah Karlapudy",
    text: "I had an excellent experience at Sravani Dental Care. The staff were friendly, professional, and made me feel comfortable throughout my visit. The dentist explained everything clearly and provided gentle, high-quality treatment. The clinic was clean and well-organized. I highly recommend this dental clinic.",
    tag: "Local Guide",
  },
  {
    name: "Vijayalakshmi Angajala",
    text: "Friendly staff and caring doctors. I underwent a root canal treatment, and the entire experience was smooth and comfortable. Dr. Sravani explained the procedure clearly beforehand and addressed all my questions. Dr. Rajvardhan performed the procedure with great care.",
    tag: "Root canal",
  },
  {
    name: "Chandana Alwal",
    text: "It was a wonderful experience with the doctor. I have always been scared of having my teeth examined, but the way the doctor and the staff assisted and cared for me was excellent. They completed my root canal without any pain and with great attention.",
    tag: "First-time patient",
  },
];

export default function Reviews() {
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="reviews" className="relative overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[var(--color-coral-50)] blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-20 h-72 w-72 rounded-full bg-[var(--color-teal-50)] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div ref={ref} className="reveal grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-coral-100)] bg-[var(--color-coral-50)] px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-coral-500)] sm:text-xs sm:tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral-500)]" />
              Patient stories
            </div>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:mt-6 sm:text-4xl lg:text-5xl">
              100 five-star reviews.{" "}
              <span className="text-[var(--color-coral-500)]">And counting.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-3)] sm:mt-4 sm:text-base">
              We hold a 5.0 rating on Google, with feedback from over a hundred patients across
              Hyderabad. Here is what a few of them had to say.
            </p>

            <div className="mt-7 rounded-2xl border border-[var(--color-teal-100)] bg-[var(--color-cream)] p-5 sm:mt-8 sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-3">
                <div className="font-display text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
                  5.0
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-[var(--color-coral-500)]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <IconStar key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    ))}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--color-ink-3)] sm:text-xs">
                    Based on 100+ Google reviews
                  </div>
                </div>
              </div>
              <div className="mt-4 space-y-2 sm:mt-5 sm:space-y-2.5">
                {[
                  { label: "Friendly doctors", pct: 100 },
                  { label: "Comfortable care", pct: 99 },
                  { label: "Clear communication", pct: 99 },
                  { label: "Value for money", pct: 97 },
                ].map((r) => (
                  <div key={r.label}>
                    <div className="flex items-center justify-between text-[11px] sm:text-xs">
                      <span className="font-medium text-[var(--color-ink-2)]">{r.label}</span>
                      <span className="text-[var(--color-ink-3)]">{r.pct}%</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-[var(--color-teal-100)]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--color-teal-400)] to-[var(--color-coral-400)]"
                        style={{ width: `${r.pct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {reviews.map((r, i) => (
                <ReviewCard key={r.name} index={i} {...r} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({
  name,
  text,
  tag,
  index,
}: {
  name: string;
  text: string;
  tag: string;
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 70}ms` }}
      className={`reveal lift relative flex flex-col rounded-2xl border border-[var(--color-teal-100)] bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6 ${
        index === 0 ? "sm:translate-y-6" : ""
      }`}
    >
      <div className="absolute -top-3 left-5 grid h-6 place-items-center rounded-full bg-[var(--color-ink)] px-3 text-[10px] font-semibold uppercase tracking-wider text-white sm:left-6">
        {tag}
      </div>
      <div className="flex items-center gap-0.5 text-[var(--color-coral-500)]">
        {Array.from({ length: 5 }).map((_, i) => (
          <IconStar key={i} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        ))}
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-2)] sm:mt-4">"{text}"</p>
      <div className="mt-5 flex items-center gap-3 border-t border-[var(--color-teal-100)] pt-4 sm:mt-6">
        <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[var(--color-teal-400)] to-[var(--color-coral-400)] text-sm font-semibold text-white">
          {name.charAt(0)}
        </div>
        <div>
          <div className="text-sm font-semibold text-[var(--color-ink)]">{name}</div>
          <div className="text-[10px] text-[var(--color-ink-3)] sm:text-[11px]">
            Verified Google review
          </div>
        </div>
      </div>
    </div>
  );
}

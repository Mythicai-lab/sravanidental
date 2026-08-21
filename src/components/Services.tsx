import {
  IconRootCanal,
  IconImplant,
  IconSmile,
  IconShield,
  IconChild,
  IconHeart,
  IconArrow,
} from "./icons";
import { useReveal } from "../hooks/useReveal";

const services = [
  {
    icon: IconRootCanal,
    title: "Root Canal Therapy",
    desc: "Painless single-visit endodontic treatment using rotary instrumentation. Preserve the natural tooth with predictable, long-term results.",
  },
  {
    icon: IconImplant,
    title: "Dental Implants",
    desc: "Premium titanium implants with computer-guided placement. Restorations designed to function and appear indistinguishable from natural dentition.",
  },
  {
    icon: IconSmile,
    title: "Cosmetic Dentistry",
    desc: "Porcelain veneers, in-office whitening, and full smile rehabilitations planned with digital previews before treatment begins.",
  },
  {
    icon: IconShield,
    title: "Crowns and Bridges",
    desc: "Precision-milled zirconia and E-max restorations. Cementation protocols and margin design reviewed at every clinical stage.",
  },
  {
    icon: IconChild,
    title: "Paediatric Dentistry",
    desc: "Behaviour-guided care for children, including sealants, fluoride therapy, and interceptive orthodontic assessments.",
  },
  {
    icon: IconHeart,
    title: "Gum and Preventive Care",
    desc: "Ultrasonic scaling, root planing, and periodontal maintenance, supported by structured recall programmes for long-term health.",
  },
];

export default function Services() {
  const ref = useReveal<HTMLDivElement>();

  return (
    <section id="services" className="relative bg-[var(--color-cream)] py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div ref={ref} className="reveal mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-teal-200)] bg-white/70 px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--color-teal-600)] sm:text-xs sm:tracking-[0.2em]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-coral-500)]" />
            Services
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight text-[var(--color-ink)] sm:mt-6 sm:text-4xl lg:text-5xl">
            Complete dental care,{" "}
            <span className="text-[var(--color-teal-600)]">under one roof.</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-3)] sm:mt-4 sm:text-base">
            From routine scaling to full-mouth rehabilitation, every procedure is planned around
            clinical evidence, patient comfort, and written consent.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} index={i} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
  title: string;
  desc: string;
  index: number;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 60}ms` }}
      className="reveal lift group relative overflow-hidden rounded-2xl border border-[var(--color-teal-100)] bg-white p-6 sm:rounded-3xl sm:p-7"
    >
      <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[var(--color-teal-50)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--color-teal-50)] text-[var(--color-teal-600)] transition-colors group-hover:bg-[var(--color-coral-50)] group-hover:text-[var(--color-coral-500)] sm:h-14 sm:w-14">
          <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
      </div>

      <h3 className="relative mt-5 font-display text-lg font-semibold tracking-tight text-[var(--color-ink)] sm:mt-6 sm:text-xl">
        {title}
      </h3>
      <p className="relative mt-2 text-sm leading-relaxed text-[var(--color-ink-3)]">{desc}</p>

      <div className="relative mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-teal-600)] sm:mt-6">
        Learn more
        <span className="grid h-6 w-6 place-items-center rounded-full bg-[var(--color-teal-50)] text-[var(--color-teal-600)] transition-all group-hover:bg-[var(--color-coral-500)] group-hover:text-white">
          <IconArrow className="h-3.5 w-3.5" />
        </span>
      </div>
    </div>
  );
}

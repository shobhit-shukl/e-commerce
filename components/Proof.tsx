import Image from "next/image";
import { TESTIMONIALS } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import { Star } from "@/components/ui/Icons";

const METRICS = [
  { value: "12,400+", label: "customers dressed" },
  { value: "4.9/5", label: "average from first wear" },
  { value: "57", label: "countries shipped" },
  { value: "96%", label: "reorder within 6 months" },
];

const AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=160&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=160&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=160&auto=format&fit=crop",
];

const TRUST = [
  "30-day easy returns",
  "Free shipping over $60",
  "Carbon-neutral delivery",
  "Wash-50 guarantee",
];

export default function Proof() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32"
    >
      <Reveal>
        <h2
          id="reviews-heading"
          className="max-w-3xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl"
        >
          Twelve thousand fits in the wild.{" "}
          <em className="italic text-accent">Zero washed-out regrets.</em>
        </h2>
      </Reveal>

      <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-y border-line py-10 lg:grid-cols-4">
        {METRICS.map((metric, i) => (
          <Reveal key={metric.label} delay={i * 0.08} className="flex flex-col">
            <dt className="order-2 mt-2 text-sm text-muted">{metric.label}</dt>
            <dd className="order-1 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              {metric.value}
            </dd>
          </Reveal>
        ))}
      </dl>

      <ul className="mt-14 grid gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((t, i) => (
          <Reveal
            as="li"
            key={t.name}
            delay={i * 0.1}
            className="flex flex-col rounded-3xl border border-line bg-paper p-7"
          >
            <div
              className="flex items-center gap-1 text-accent"
              aria-label={`${t.rating} out of 5 stars`}
            >
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} className="h-4 w-4" />
              ))}
            </div>
            <blockquote className="mt-5 flex-1">
              <p className="font-display text-xl font-medium leading-relaxed text-ink">
                “{t.quote}”
              </p>
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-3">
              <Image
                src={AVATARS[i]}
                alt={`Profile photo of ${t.name}`}
                width={160}
                height={160}
                className="h-10 w-10 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-ink">{t.name}</p>
                <p className="text-xs text-muted">{t.role}</p>
              </div>
            </figcaption>
          </Reveal>
        ))}
      </ul>

      <Reveal delay={0.15}>
        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {TRUST.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2 text-sm font-medium text-muted"
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rotate-45 bg-accent"
              />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
import Image from "next/image";
import { PRODUCTS } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/Icons";

export default function Drop() {
  return (
    <section
      id="drop"
      aria-labelledby="drop-heading"
      className="border-t border-line bg-paper/50"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <SectionHeading
          align="center"
          eyebrow="Drop 04 — the offer"
          id="drop-heading"
          title={
            <>
              The rotation, <em className="italic text-accent">finally</em>{" "}
              complete.
            </>
          }
          description="Four pieces, four fits, zero filler. Every drop is produced in short runs — when a batch is gone, it's gone."
        />

        <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRODUCTS.map((product, i) => (
            <Reveal
              as="li"
              key={product.id}
              delay={i * 0.08}
              className="group flex flex-col"
            >
              <a
                href="#order"
                className="block focus-visible:rounded-3xl"
                aria-label={`${product.name} — $${product.price}, add to order`}
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-cream shadow-card">
                  <Image
                    src={product.photo}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {product.badge ? (
                    <span className="absolute left-4 top-4 rounded-full bg-paper px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-ink">
                      {product.badge}
                    </span>
                  ) : null}
                  <div className="absolute inset-x-4 bottom-4 translate-y-2 rounded-2xl bg-ink px-4 py-3 text-sm font-semibold text-paper opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    Add to order
                  </div>
                </div>

                <div className="mt-4 flex items-baseline justify-between gap-3 px-1">
                  <h3 className="font-display text-lg font-medium text-ink">
                    {product.name}
                  </h3>
                  <p className="whitespace-nowrap text-sm text-ink">
                    <span className="font-semibold">${product.price}</span>
                    {product.compareAt ? (
                      <span className="ml-1.5 text-muted line-through">
                        ${product.compareAt}
                      </span>
                    ) : null}
                  </p>
                </div>
                <p className="mt-1 px-1 text-sm leading-relaxed text-muted">
                  {product.blurb}
                </p>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal delay={0.2}>
          <p className="mt-12 flex items-center justify-center gap-2 text-center text-sm text-muted">
            When a batch is gone, it&apos;s gone for good.
            <a
              href="#order"
              className="inline-flex items-center gap-1 font-semibold text-ink underline-offset-4 hover:underline"
            >
              Reserve yours now
              <ArrowRight className="h-4 w-4" />
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
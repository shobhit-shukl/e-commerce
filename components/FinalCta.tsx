import { ButtonLink } from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/Icons";
import Newsletter from "@/components/Newsletter";

export default function FinalCta() {
  return (
    <section
      id="order"
      aria-labelledby="order-heading"
      className="relative overflow-hidden bg-ink text-paper"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none"
      >
        <p className="absolute -bottom-16 left-1/2 -translate-x-1/2 whitespace-nowrap font-display font-semibold tracking-tighter text-paper/[0.03] [font-size:clamp(8rem,24vw,22rem)] leading-none">
          STAPLE
        </p>
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 py-28 text-center sm:px-8 sm:py-40">
        <Reveal>
          <div className="flex justify-center">
            <Eyebrow>Your move</Eyebrow>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h2
            id="order-heading"
            className="mt-6 font-display text-[clamp(2.8rem,7vw,5rem)] font-medium leading-[1.02] tracking-tight text-balance text-paper"
          >
            Your fit era{" "}
            <em className="italic text-accent">starts now.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.18}>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-paper/70 sm:text-xl">
            Join 12,000+ people who stopped shopping for clothes and started
            building a rotation that actually fits them.
          </p>
        </Reveal>

        <Reveal delay={0.24}>
          <div className="mt-10">
            <ButtonLink href="#drop" size="xl" variant="dark">
              Shop the fall drop
              <ArrowUpRight className="h-5 w-5" />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-16 text-xs font-semibold uppercase tracking-[0.22em] text-paper/50">
            Or get first access to Drop 07
          </p>
        </Reveal>

        <Reveal delay={0.36}>
          <Newsletter />
        </Reveal>

        <Reveal delay={0.42}>
          <p className="mt-8 text-xs text-paper/40">
            No spam, ever. Unsubscribe anytime.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
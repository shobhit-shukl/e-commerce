import { METHOD_STEPS } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/Icons";
import { ButtonLink } from "@/components/ui/Button";

export default function Method() {
  return (
    <section
      id="method"
      aria-labelledby="method-heading"
      className="bg-ink text-paper"
    >
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            dark
            eyebrow="The method"
            id="method-heading"
            title={
              <>
                Built slow, worn{" "}
                <em className="italic text-accent">forever.</em>
              </>
            }
            description="Four steps stand between a sketch and your drawer. Nothing ships until every one of them is proven."
          />
          <Reveal delay={0.2} className="shrink-0">
            <ButtonLink
              href="#drop"
              variant="dark"
              className="bg-paper text-ink hover:bg-accent"
            >
              Shop the drop
              <ArrowUpRight className="h-4 w-4" />
            </ButtonLink>
          </Reveal>
        </div>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-4">
          {METHOD_STEPS.map((step, i) => (
            <Reveal
              as="li"
              key={step.index}
              delay={i * 0.1}
              className="group relative flex flex-col bg-ink p-7 transition-colors duration-300 hover:bg-ink-soft sm:p-8"
            >
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-0.5 bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="font-display text-sm font-semibold tracking-[0.18em] text-accent">
                {step.index}
              </span>
              <h3 className="mt-16 font-display text-2xl font-medium leading-tight text-paper">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-paper/65">
                {step.body}
              </p>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.15}>
          <p className="mt-8 text-sm text-paper/50">
            Every drop ships with a “Wash 50” guarantee — if a piece fails
            before fifty washes, we replace it free.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
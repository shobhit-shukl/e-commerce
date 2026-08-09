import { PAIN_POINTS } from "@/lib/site";
import Reveal from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowUpRight } from "@/components/ui/Icons";

export default function Pain() {
  return (
    <section
      id="why"
      aria-labelledby="why-heading"
      className="mx-auto max-w-6xl px-5 pb-24 pt-24 sm:px-8 sm:pb-32 sm:pt-32"
    >
      <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="The problem"
              id="why-heading"
              title={
                <>
                  Your wardrobe is <em className="italic text-accent">talking</em>,
                  and it says nothing about you.
                </>
              }
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                18 to 29 is your one fast, free shot to look like yourself.
                Then fast fashion comes in — washes out the fit, kills the
                piece, and leaves your rotation looking like everyone
                else&apos;s.
              </p>
            </Reveal>
            <Reveal delay={0.28}>
              <p className="mt-6 font-display text-2xl leading-snug text-ink">
                It&apos;s not that you don&apos;t have taste. It&apos;s that
                nobody made clothes for your body.
              </p>
            </Reveal>
          </div>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {PAIN_POINTS.map((point, i) => (
            <Reveal
              key={point.index}
              as="li"
              delay={i * 0.09}
              className="group rounded-3xl border border-line bg-paper p-7 transition-colors hover:border-ink/30"
            >
              <div className="flex items-start justify-between">
                <span className="font-display text-sm font-semibold tracking-wide text-accent">
                  {point.index}
                </span>
              </div>
              <h3 className="mt-9 font-display text-2xl font-medium leading-tight text-ink">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {point.body}
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-ink/45">
                Sound familiar?
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
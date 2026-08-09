import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Check } from "@/components/ui/Icons";

const FEATURES = [
  {
    title: "Cut for real bodies, not mannequins",
    body: "Shoulders, sleeves, hems — engineered from 1,400 fit trials. Longtorso or boxy, there's a cut that's you.",
  },
  {
    title: "240gsm that holds its shape",
    body: "Ring-spun combed cotton, garment-dyed. Heavy enough to drape right, soft enough to live in from day one.",
  },
  {
    title: "Pre-shrunk and wash-50 tested",
    body: "Whatever you wash it in, the size you buy is the fit you keep. White stays white. Seams stay straight.",
  },
  {
    title: "Small batches we stand behind",
    body: "Short runs, fully accountable. When a drop sells out it's gone for good — no landfill backstock, no fast-fashion guilt.",
  },
];

export default function Solution() {
  return (
    <section
      id="fit"
      aria-labelledby="fit-heading"
      className="border-t border-line bg-paper/50"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-24 sm:px-8 sm:py-32 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <div className="relative aspect-[3/4] overflow-hidden rounded-[2rem] bg-cream shadow-card">
                <Image
                  src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=1200&auto=format&fit=crop"
                  alt="A curated rack of STAPLE tees hanging in the studio"
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-6 pt-24">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-paper/80">
                    Studio, Drop 04
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="lg:col-span-7">
          <SectionHeading
            eyebrow="The fix"
            id="fit-heading"
            title={
              <>
                Fewer pieces, better pieces —{" "}
                <em className="italic text-accent">built</em> for your rotation.
              </>
            }
            description="STAPLE makes the handful of things you actually wear, and makes them properly — so every outfit starts with a base that looks deliberate."
          />

          <ul className="mt-12 border-t border-line">
            {FEATURES.map((feature, i) => (
              <Reveal
                as="li"
                key={feature.title}
                delay={i * 0.08}
                className="flex gap-5 border-b border-line py-7"
              >
                <span className="mt-1 hidden h-6 w-6 flex-none items-center justify-center rounded-full bg-ink text-paper sm:flex">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <h3 className="font-display text-xl font-medium leading-snug text-ink sm:text-2xl">
                    {feature.title}
                  </h3>
                  <p className="mt-2 max-w-lg text-[15px] leading-relaxed text-muted">
                    {feature.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
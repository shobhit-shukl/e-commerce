"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRight, Star } from "@/components/ui/Icons";
import { EASE } from "@/components/ui/Reveal";

const AVATARS = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=96&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=96&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=96&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=96&auto=format&fit=crop",
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  const fade = reduce ? {} : { opacity: 0, y: 26 };

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-28 sm:px-8 sm:pt-36 lg:grid-cols-12 lg:items-center lg:gap-10 lg:pb-28 lg:pt-44">
        <motion.div
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
          className="lg:col-span-7"
        >
          <motion.div variants={item}>
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-paper/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Drop 04 — Core Rotation, live now
            </p>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 font-display text-[clamp(2.9rem,7vw,5.25rem)] font-medium leading-[0.98] tracking-tight text-balance text-ink"
          >
            Dress like the{" "}
            <em className="font-display italic text-accent">
              main character.
            </em>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted sm:text-xl"
          >
            Heavyweight tees and essentials cut for real bodies — not mannequins.
            Small batches, wash-50 tested, and built to survive the trend cycle.
            Your rotation, permanently upgraded.
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <ButtonLink href="#drop" size="lg">
              Shop the drop
              <ArrowRight className="h-5 w-5" />
            </ButtonLink>
            <ButtonLink href="#method" size="lg" variant="secondary">
              See the method
            </ButtonLink>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4"
          >
            <div className="flex -space-x-2.5">
              {AVATARS.map((src, i) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={96}
                  height={96}
                  className="h-9 w-9 rounded-full border-2 border-bone object-cover"
                  style={{ zIndex: 4 - i }}
                />
              ))}
            </div>
            <div>
              <div
                className="flex items-center gap-1 text-accent"
                aria-label="Rated 4.9 out of 5"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4" />
                ))}
                <span className="ml-1.5 text-sm font-semibold text-ink">4.9</span>
              </div>
              <p className="mt-0.5 text-sm text-muted">
                from 12,400+ reviews across 57 countries
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={fade}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: EASE }}
          className="relative lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div className="aspect-[4/5] overflow-hidden rounded-[2rem] bg-cream shadow-card">
              <Image
                src="https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop"
                alt="Model wearing the STAPLE oversized white tee"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                priority
                className="object-cover"
              />
            </div>

            <motion.figure
              initial={reduce ? false : { opacity: 0, y: 20, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.55, ease: EASE }}
              className="absolute -bottom-6 -left-4 w-44 rounded-2xl border border-line bg-paper p-4 shadow-card sm:-left-8 sm:w-52"
            >
              <figcaption className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                240 GSM
              </figcaption>
              <p className="mt-1 font-display text-lg leading-snug text-ink">
                Heavyweight. Wash-50 tested.
              </p>
            </motion.figure>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: EASE }}
              className="absolute -right-2 top-8 rounded-full border border-line bg-paper px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ink shadow-card sm:-right-6"
            >
              Batch of 400 — live
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
import Reveal from "@/components/ui/Reveal";

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
      <span aria-hidden="true" className="h-px w-8 bg-accent/70" />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  dark = false,
  align = "left",
  id,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  dark?: boolean;
  align?: "left" | "center";
  id?: string;
  className?: string;
}) {
  const center = align === "center";
  return (
    <div
      className={`${center ? "mx-auto text-center" : "text-left"} ${
        className ?? ""
      }`}
    >
      <Reveal delay={0}>
        <Eyebrow>{eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          id={id}
          className={`mt-5 max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-6xl ${
            center ? "mx-auto" : ""
          } ${dark ? "text-paper" : "text-ink"}`}
        >
          {title}
        </h2>
      </Reveal>
      {description ? (
        <Reveal delay={0.16}>
          <p
            className={`mt-6 max-w-xl text-base leading-relaxed sm:text-lg ${
              center ? "mx-auto" : ""
            } ${dark ? "text-paper/70" : "text-muted"}`}
          >
            {description}
          </p>
        </Reveal>
      ) : null}
    </div>
  );
}
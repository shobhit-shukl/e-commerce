const WORDS = [
  "Heavyweight cotton",
  "Small batches",
  "Wash 50 tested",
  "Fit-first cuts",
  "Drops monthly",
  "Carbon-neutral delivery",
  "30-day returns",
];

function Row() {
  return (
    <div className="flex shrink-0 items-center">
      {WORDS.map((word) => (
        <span
          key={word}
          className="flex items-center whitespace-nowrap text-xs font-semibold uppercase tracking-[0.22em] text-ink/60"
        >
          <span className="px-7">{word}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div
      className="marquee-paused flex overflow-hidden border-y border-line bg-paper/40 py-4"
      aria-hidden="true"
    >
      <div className="animate-marquee flex w-max">
        <Row />
        <Row />
      </div>
    </div>
  );
}
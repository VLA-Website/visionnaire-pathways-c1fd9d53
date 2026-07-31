const INDUSTRIES = [
  "Venture capital",
  "Biotechnology",
  "Manufacturing",
  "Real estate",
];

function Row() {
  return (
    <>
      {INDUSTRIES.map((name) => (
        <span key={name} className="flex shrink-0 items-center gap-8 md:gap-12">
          <span className="whitespace-nowrap text-[18px] text-white md:text-[20px]">{name}</span>
          <span
            aria-hidden
            className="h-[7px] w-[7px] rotate-45 bg-[color:var(--gold)]"
          />
        </span>
      ))}
    </>
  );
}

export function IndustryMarquee() {
  return (
    <section className="border-y border-[color:var(--line-dark)] bg-[color:var(--charcoal-deep)] py-[28px]">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-4 px-6 md:flex-row md:items-center md:gap-10 md:px-12">
        <div className="eyebrow shrink-0 text-[color:var(--text-faint)]">
          Industries we&rsquo;ve worked with
        </div>
        <div
          className="group relative min-w-0 flex-1 overflow-x-auto md:overflow-hidden"
          style={{
            maskImage:
              "linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0, #000 6%, #000 94%, transparent 100%)",
          }}
        >
          <div className="flex w-max animate-marquee-slow items-center gap-8 group-hover:[animation-play-state:paused] md:gap-12">
            <Row />
            <Row />
            <Row />
            <Row />
          </div>
        </div>
      </div>
    </section>
  );
}

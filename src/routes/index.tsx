import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Building2, Users, TrendingUp, Landmark } from "lucide-react";
import statementBg from "@/assets/statement-bg.jpg.asset.json";
import heroBg from "@/assets/hero-bg.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Visionnaire Leadership Academy — Design the system. Form the leader." },
      {
        name: "description",
        content:
          "A leadership advisory and formation firm. We design the system before the training, then form the leaders within it, so change actually lasts.",
      },
      { property: "og:title", content: "Visionnaire Leadership Academy" },
      {
        property: "og:description",
        content:
          "Leadership advisory and formation for corporations, boards, investors, and institutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

/* ------------------------------ Primitives ------------------------------ */

const Container = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1240px] px-6 md:px-12 ${className}`}>{children}</div>
);

const Eyebrow = ({
  children,
  tone = "gold",
}: {
  children: React.ReactNode;
  tone?: "gold" | "faint" | "ink";
}) => (
  <div
    className={`eyebrow ${
      tone === "gold"
        ? "text-[color:var(--gold)]"
        : tone === "ink"
          ? "text-[color:var(--gold-ink)]"
          : "text-[color:var(--text-faint)]"
    }`}
  >
    {children}
  </div>
);

const PrimaryDark = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-2 bg-white px-6 py-[14px] text-[14px] font-medium text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)]"
  >
    {children} <span aria-hidden>↗</span>
  </Link>
);

const SecondaryDark = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link
    to={to}
    className="inline-flex items-center gap-2 border border-[color:var(--line-dark)] px-6 py-[14px] text-[14px] font-medium text-white transition-colors duration-200 hover:border-white hover:bg-white/5"
  >
    {children} <span aria-hidden>↗</span>
  </Link>
);

/* -------------------------------- Hero SVG ------------------------------ */

function HeroObject() {
  // PLACEHOLDER: swap for 3D chrome render later.
  return (
    <svg
      viewBox="0 0 600 600"
      className="h-full w-full [animation:vla-drift_60s_linear_infinite]"
      aria-hidden
    >
      <defs>
        <style>{`@keyframes vla-drift { to { transform: rotate(360deg); transform-origin: 300px 300px; } }`}</style>
      </defs>
      {/* faint crosshair */}
      <line x1="0" y1="300" x2="600" y2="300" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      <line x1="300" y1="0" x2="300" y2="600" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
      {/* outer gold-chrome rings */}
      {[280, 240, 200, 160, 120].map((r, i) => (
        <circle
          key={r}
          cx="300"
          cy="300"
          r={r}
          fill="none"
          stroke="#C9A227"
          strokeWidth="1"
          opacity={0.15 + i * 0.05}
        />
      ))}
      {/* bright inner gold ring */}
      <circle cx="300" cy="300" r="80" fill="none" stroke="#FFCC00" strokeWidth="1.5" opacity="0.9" />
      <circle cx="300" cy="300" r="60" fill="none" stroke="#FFCC00" strokeWidth="0.75" opacity="0.5" />
      {/* center dot */}
      <circle cx="300" cy="300" r="6" fill="#FFCC00" />
    </svg>
  );
}

/* ---------------------------------- Page -------------------------------- */

function Home() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [cursor, setCursor] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <>
      {/* 1. HERO */}
      <section
        ref={heroRef}
        onMouseMove={handleHeroMove}
        onMouseLeave={() => setCursor((c) => ({ ...c, active: false }))}
        className="relative h-[calc(100vh-64px)] min-h-[600px] overflow-hidden bg-[color:var(--vla-black)]"
      >
        {/* Background image — very low opacity, grayscale */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-cover bg-center grayscale opacity-10"
          style={{ backgroundImage: `url(${heroBg.url})` }}
        />
        {/* Mouse-follow soft gradient */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: cursor.active ? 1 : 0,
            background: `radial-gradient(circle 380px at ${cursor.x}% ${cursor.y}%, rgba(201,162,39,0.22), rgba(201,162,39,0.08) 40%, transparent 70%)`,
          }}
        />
        {/* vertical grid lines */}
        <div className="pointer-events-none absolute inset-0">
          <Container className="relative h-full">
            <div className="relative h-full">
              {[25, 50, 75].map((p) => (
                <div
                  key={p}
                  className="absolute top-0 h-full w-px bg-[color:var(--line-dark)]"
                  style={{ left: `${p}%` }}
                />
              ))}
            </div>
          </Container>
        </div>

        <div className="pointer-events-none absolute bottom-6 right-6 hidden md:block">
          <span className="eyebrow text-[color:var(--text-faint)]">Scroll down</span>
        </div>

        {/* Centered hero object — absolute so it sits at the true section center */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="relative h-[220px] w-[220px] md:h-[360px] md:w-[360px]">
            <HeroObject />
          </div>
        </div>

        <Container className="relative flex h-full flex-col justify-between pt-10 pb-8 md:pt-16 md:pb-12">
          {/* Top row: split H1 upper-left + stat callout upper-right */}
          <div className="grid grid-cols-1 items-start gap-10 md:grid-cols-12">
            <h1 className="col-span-12 font-display text-[42px] leading-[0.92] tracking-tight text-white md:col-span-7 md:text-[76px]">
              Design the system<span className="text-[color:var(--gold)]">.</span>
            </h1>
            <div className="col-span-12 md:col-span-4 md:col-start-9 md:text-right">
              <div className="font-display text-[36px] leading-none text-white md:text-[48px]">1,000+</div>
              <div className="mt-2 text-[14px] text-white">Leaders formed</div>
              <div className="mt-1 text-[12px] text-[color:var(--text-faint)]">
                Across corporations, boards, and institutions.
              </div>
            </div>
          </div>

          {/* Middle spacer — hero object is absolutely centered in the section */}
          <div className="relative my-4 flex flex-1 items-end justify-end">
            <h2 className="pointer-events-none text-right font-display text-[38px] leading-[0.92] text-white md:text-[76px]">
              Build the
              <br />
              leader
              <span className="text-[color:var(--gold)]">.</span>
            </h2>
          </div>

          {/* Bottom-left: lead + buttons */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="col-span-12 md:col-span-6">
              <p className="max-w-[520px] text-[15px] leading-[1.6] text-[color:var(--text-dim)] md:text-[16px]">
                We build the leadership a system can hold: designing the system before the training,
                then forming the leaders within it, so change actually lasts.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <PrimaryDark to="/contact">Book a discovery call</PrimaryDark>
                <SecondaryDark to="/offerings">Our offerings</SecondaryDark>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. STATEMENT BAND */}
      <section className="relative overflow-hidden bg-[color:var(--charcoal-deep)] py-[72px] md:py-[130px]">
        {/* Background image — fit to section width */}
        <div
          aria-hidden
          className="absolute inset-0 bg-no-repeat bg-center grayscale opacity-45"
          style={{
            backgroundImage: `url(${statementBg.url})`,
            backgroundSize: "100% auto",
          }}
        />
        {/* Left-side blur + darken for text contrast */}
        <div
          aria-hidden
          className="absolute inset-y-0 left-0 w-full md:w-[70%]"
          style={{
            background:
              "linear-gradient(to right, rgba(20,21,21,0.92) 0%, rgba(20,21,21,0.75) 55%, rgba(20,21,21,0) 100%)",
          }}
        />
        <Container className="relative">
          <Eyebrow>Why sequence matters</Eyebrow>
          <blockquote className="mt-8 max-w-[900px] font-display text-[32px] font-semibold leading-[1.1] text-white md:text-[50px]">
            The individual has changed; the system has not. The system usually wins
            <span className="text-[color:var(--gold)]">.</span>
          </blockquote>
          <p className="mt-10 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)]">
            So we begin with the leadership system itself: how decisions get made, where
            accountability sits, and what the structure quietly rewards.
          </p>
        </Container>
      </section>

      {/* 3. CLIENT LOGOS STRIP */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[100px]">
        <Container>
          <Eyebrow tone="faint">Selected engagements</Eyebrow>
          <div className="mt-10 grid grid-cols-2 items-center gap-10 md:grid-cols-6">
            {["client logo", "client logo", "client logo", "client logo", "client logo", "client logo"].map(
              (label, i) => (
                <div
                  key={i}
                  className="flex h-12 items-center justify-center text-[12px] uppercase tracking-[0.15em] text-white/45 transition-opacity duration-200 hover:text-white"
                >
                  {label}
                </div>
              ),
            )}
          </div>
        </Container>
      </section>

      {/* 4. OFFERINGS BENTO */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <div className="flex flex-col gap-4">
            <Eyebrow>How we engage</Eyebrow>
            <h2 className="max-w-[900px] font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
              Four ways we work
            </h2>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-6 md:grid-rows-[auto_auto]">
            {/* Large tall tile */}
            <article className="group border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] p-8 transition-colors duration-200 hover:bg-[color:var(--gold)] hover:text-[color:var(--charcoal)] md:col-span-3 md:row-span-2">
              <div className="mb-6 aspect-[4/3] w-full border border-[color:var(--line-dark)] bg-[color:var(--charcoal-deep)] p-2 text-[11px] uppercase tracking-[0.15em] text-[color:var(--text-faint)]">
                image placeholder
              </div>
              <h3 className="font-display text-[22px] font-semibold text-white group-hover:text-[color:var(--charcoal)]">
                Transition Leadership Advisory
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)] group-hover:text-[color:var(--charcoal)]">
                Steadying the leadership team through acquisitions, mergers, and post-deal
                integration, when the instability window opens.
              </p>
              <Link
                to="/offerings"
                hash="transition-leadership-advisory"
                className="mt-8 inline-flex items-center gap-2 text-[13px] text-[color:var(--gold)] group-hover:text-[color:var(--charcoal)] hover:underline"
              >
                Learn more →
              </Link>
            </article>

            {/* Gold accent tile — gold on hover only */}
            <article className="group border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] p-8 text-white transition-colors duration-200 hover:bg-[color:var(--gold)] hover:text-[color:var(--charcoal)] md:col-span-3">
              <h3 className="font-display text-[22px] font-semibold">
                Leadership Capability Development
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)] group-hover:text-[color:var(--charcoal)]">
                Anchored by the Visionnaire Leadership Immersion.
              </p>
              <Link
                to="/offerings"
                hash="leadership-capability-development"
                className="mt-8 inline-flex items-center gap-2 text-[13px] font-medium text-[color:var(--gold)] group-hover:text-[color:var(--charcoal)] hover:underline"
              >
                Learn more →
              </Link>
            </article>

            {/* Small tile */}
            <article className="group border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] p-8 transition-colors duration-200 hover:bg-[color:var(--gold)] hover:text-[color:var(--charcoal)] md:col-span-3">
              <h3 className="font-display text-[22px] font-semibold text-white group-hover:text-[color:var(--charcoal)]">
                Strategic Leadership & Culture Transformation
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)] group-hover:text-[color:var(--charcoal)]">
                Organization-wide change, run as one governed, measured mandate.
              </p>
              <Link
                to="/offerings"
                hash="strategic-leadership-culture-transformation"
                className="mt-8 inline-flex items-center gap-2 text-[13px] text-[color:var(--gold)] group-hover:text-[color:var(--charcoal)] hover:underline"
              >
                Learn more →
              </Link>
            </article>

            {/* Wide bottom tile spanning full width */}
            <article className="group border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] p-8 transition-colors duration-200 hover:bg-[color:var(--gold)] hover:text-[color:var(--charcoal)] md:col-span-6">
              <h3 className="font-display text-[22px] font-semibold text-white group-hover:text-[color:var(--charcoal)]">
                Embedded Leadership Advisory Retainer
              </h3>
              <p className="mt-4 max-w-[820px] text-[15px] leading-[1.7] text-[color:var(--text-dim)] group-hover:text-[color:var(--charcoal)]">
                A standing strategic partner to a CEO, CHRO, or board — counsel close enough to be
                useful the moment a decision surfaces.
              </p>
              <Link
                to="/offerings"
                hash="embedded-leadership-advisory-retainer"
                className="mt-8 inline-flex items-center gap-2 text-[13px] text-[color:var(--gold)] group-hover:text-[color:var(--charcoal)] hover:underline"
              >
                Learn more →
              </Link>
            </article>
          </div>
        </Container>
      </section>

      {/* 5. METHODOLOGY */}
      <section className="bg-[color:var(--charcoal-deep)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>Our methodology</Eyebrow>
          <h2 className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
            Structure shapes behaviour. Behaviour follows identity.
          </h2>

          <div className="mt-14 grid grid-cols-1 gap-0 md:grid-cols-5">
            {[
              {
                t: "Systems before training",
                d: "We diagnose the leadership architecture before designing any intervention for the people inside it.",
              },
              {
                t: "Formation over instruction",
                d: "We do not lecture people into change; we work with them until they become leaders.",
              },
              {
                t: "Named, structured frameworks",
                d: "Every engagement runs on a documented method, not personality-led facilitation.",
              },
              {
                t: "Pattern recognition",
                d: "The capacity to see patterns in an organization, a team, and oneself, then act on them.",
              },
              {
                t: "Rigour and accountability",
                d: "Interventions built to be measured, evaluated, and iterated, not experienced once.",
              },
            ].map((item, i) => (
              <div
                key={item.t}
                className={`border-t border-[color:var(--line-dark)] py-8 md:border-t-0 md:py-0 md:pl-6 md:pr-6 ${
                  i > 0 ? "md:border-l md:border-[color:var(--line-dark)]" : ""
                }`}
              >
                <div className="mb-4 h-[6px] w-[6px] bg-[color:var(--gold)]" aria-hidden />
                <h3 className="font-display text-[18px] font-semibold text-white">{item.t}</h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[color:var(--text-dim)]">
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 6. EVIDENCE + STATS */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>Evidence-led</Eyebrow>
          <p className="mt-6 max-w-[820px] text-[17px] leading-[1.7] text-[color:var(--text-dim)] md:text-[19px] md:leading-[1.6]">
            Our core argument is not opinion. It is supported by research on why leadership training
            fails when the system is left untouched, and quantified.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {[
              {
                n: "54%",
                l: "of the variance in whether training changes behaviour",
                gold: true,
              },
              { n: "1,000+", l: "leaders formed to date" },
              { n: "6+", l: "years of measured impact" },
            ].map((s) => (
              <div key={s.n}>
                <div
                  className={`font-display text-[52px] leading-none md:text-[60px] ${
                    s.gold ? "text-[color:var(--gold)]" : "text-white"
                  }`}
                >
                  {s.n}
                </div>
                <div className="mt-4 max-w-[280px] text-[14px] leading-[1.6] text-[color:var(--text-dim)]">
                  {s.l}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t border-[color:var(--line-dark)] pt-6 text-[12px] uppercase tracking-[0.12em] text-[color:var(--text-faint)]">
            <span>Beer, Finnström & Schrader — Harvard</span>
            <span className="text-[color:var(--line-dark)]">·</span>
            <span>Rouiller & Goldstein, 1993</span>
            <span className="text-[color:var(--line-dark)]">·</span>
            <span>Blume et al. — 89-study meta-analysis</span>
          </div>
        </Container>
      </section>

      {/* 7. WHO WE WORK WITH — light relief */}
      <section className="bg-[color:var(--bone)] py-[72px] text-[color:var(--charcoal)] md:py-[130px]">
        <Container>
          <Eyebrow tone="ink">Who we work with</Eyebrow>
          <h2 className="mt-4 max-w-[900px] font-display text-[34px] leading-[1.0] text-[color:var(--charcoal)] md:text-[50px]">
            Leadership is the decisive variable
          </h2>

          <div className="mt-14 grid grid-cols-2 border border-[color:var(--line)] md:grid-cols-4">
            {[
              { label: "Corporations", Icon: Building2 },
              { label: "Boards", Icon: Users },
              { label: "Investors", Icon: TrendingUp },
              { label: "Institutions", Icon: Landmark },
            ].map(({ label, Icon }, i, arr) => (
              <div
                key={label}
                className={`flex items-center justify-center gap-3 px-6 py-10 font-display text-[20px] font-semibold text-[color:var(--charcoal)] md:text-[22px] ${
                  i < arr.length - 1 ? "border-[color:var(--line)] md:border-r" : ""
                } ${i < 2 ? "border-b border-[color:var(--line)] md:border-b-0" : ""} ${
                  i === 0 ? "border-r border-[color:var(--line)]" : ""
                }`}
              >
                <Icon className="h-6 w-6 text-[color:var(--charcoal)]" strokeWidth={1.5} aria-hidden />
                <span>{label}</span>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-[820px] text-[15px] leading-[1.7] text-[color:var(--text-muted)]">
            Organizations that treat leadership as a strategic lever for performance, retention, and
            value creation rather than a compliance line item.
          </p>
        </Container>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[72px] md:py-[160px]">
        <div className="pointer-events-none absolute inset-0">
          <Container className="relative h-full">
            <div className="relative h-full">
              {[25, 50, 75].map((p) => (
                <div
                  key={p}
                  className="absolute top-0 h-full w-px bg-[color:var(--line-dark)]"
                  style={{ left: `${p}%` }}
                />
              ))}
            </div>
          </Container>
        </div>
        <Container className="relative">
          <h2 className="max-w-[1000px] font-display text-[38px] leading-[1.0] text-white md:text-[72px]">
            Start with a conversation, not a pitch.
          </h2>
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.6] text-[color:var(--text-dim)] md:text-[19px]">
            Every engagement begins with a diagnostic conversation. Tell us the leadership challenge
            you are facing.
          </p>
          <div className="mt-10">
            <PrimaryDark to="/contact">Book a discovery call</PrimaryDark>
          </div>
        </Container>
      </section>
    </>
  );
}
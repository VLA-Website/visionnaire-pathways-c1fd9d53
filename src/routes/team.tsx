import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Visionnaire Leadership Academy" },
      {
        name: "description",
        content:
          "A small senior team, each owning a distinct part of how engagements are found, delivered, and proven.",
      },
      { property: "og:title", content: "Team — Visionnaire Leadership Academy" },
      {
        property: "og:description",
        content:
          "VLA is built as a small senior team that scales judgment rather than depending on any one person.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Team,
});

const Container = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={`mx-auto w-full max-w-[1240px] px-6 md:px-12 ${className}`}>{children}</div>
);

const Eyebrow = ({
  children,
  tone = "gold",
}: {
  children: React.ReactNode;
  tone?: "gold" | "ink" | "faint";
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

function GridLines() {
  return (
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
  );
}

function Headshot({ name }: { name: string }) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("");
  return (
    <div
      className="relative aspect-square w-full border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)]"
      role="img"
      aria-label={`Placeholder headshot — ${name}`}
    >
      <div className="absolute left-3 top-3">
        <span className="eyebrow text-[color:var(--text-faint)]">Headshot</span>
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-display text-[52px] text-[color:var(--text-faint)] md:text-[72px]">
          {initials}
        </span>
      </div>
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "repeating-linear-gradient(135deg, transparent 0 22px, rgba(255,255,255,0.04) 22px 23px)",
        }}
      />
    </div>
  );
}

type Person = { name: string; role: string; bio: string };

const PRINCIPALS: Person[] = [
  {
    name: "Israel Adeloye",
    role: "President",
    bio: "Sets the firm's vision, strategy, and institutional direction, and leads its most senior advisory mandates. A leadership coach and consultant with a background in enterprise technology and cybersecurity (Ernst & Young, Digiss), Israel brings systems thinking from enterprise risk into leadership formation. Author of The Simba's Journey, and the personal anchor of VLA's embedded advisory relationships.",
  },
  {
    name: "Maero Adeloye",
    role: "Vice-President",
    bio: "Works alongside the President on vision and high-level strategy, holding the institutional perspective that keeps direction, positioning, and major commitments coherent with long-term intent. A second senior voice in strategic client conversations.",
  },
];

const TEAM: Person[] = [
  {
    name: "Oluwatobi Ayodeji",
    role: "Principal Consultant",
    bio: "Owns delivery quality and VLA's methodology: codifying the firm's frameworks into documented, teachable form, certifying its facilitators, and leading delivery on major mandates. Custodian of the intellectual content across every offering.",
  },
  {
    name: "David Bala",
    role: "Business Development & Communications",
    bio: "Leads client development end to end: pipeline, relationships, and the commercial conversation across all offerings, together with how VLA's positioning is expressed externally. Builds the firm's relationships across the private-equity, M&A, and board ecosystem.",
  },
  {
    name: "Fife Oluwabunmi",
    role: "Chief Operating Officer",
    bio: "Owns delivery execution and the firm's operating spine: milestones, steering-committee cadence, and client experience, alongside the contracts, finance, scheduling, and coordination that keep large mandates running to standard.",
  },
  {
    name: "Emmanuel Jamaica",
    role: "Research & Measurement Lead",
    bio: "Owns VLA's evidence base: the diagnostic instruments, outcome measurement, and the case-study and outcomes-data system that make the firm's claims verifiable. Keeps the methodology current and defensible against the underlying research.",
  },
];

function PrincipalCard({ person }: { person: Person }) {
  return (
    <article className="group relative border-t border-transparent pt-6 transition-colors duration-200 hover:border-[color:var(--gold)]">
      <div className="max-w-[240px]">
        <Headshot name={person.name} />
      </div>
      <h3 className="mt-6 font-display text-[24px] font-semibold text-white md:text-[28px]">
        {person.name}
      </h3>
      <div className="mt-2 eyebrow text-[color:var(--gold)]">{person.role}</div>
      <p className="mt-5 max-w-[540px] text-[15px] leading-[1.7] text-[color:var(--text-dim)] md:text-[16px]">
        {person.bio}
      </p>
    </article>
  );
}

function TeamCard({ person }: { person: Person }) {
  return (
    <article className="group relative border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] transition-colors duration-200 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-transparent before:transition-colors before:duration-200 hover:before:bg-[color:var(--gold)]">
      <Headshot name={person.name} />
      <div className="p-5">
        <h3 className="font-display text-[17px] font-semibold text-white md:text-[18px]">
          {person.name}
        </h3>
        <div className="mt-2 eyebrow text-[color:var(--gold)]">{person.role}</div>
        <p className="mt-3 text-[13px] leading-[1.65] text-[color:var(--text-dim)]">
          {person.bio}
        </p>
      </div>
    </article>
  );
}

function Team() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <Eyebrow>The team</Eyebrow>
          <h1 className="mt-6 max-w-[1080px] font-display text-[44px] leading-[0.95] tracking-tight text-white md:text-[88px]">
            A firm, not a single practice
            <span className="text-[color:var(--gold)]">.</span>
          </h1>
          <p className="mt-10 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)] md:text-[19px] md:leading-[1.6]">
            VLA is built as a small senior team, each owning a distinct part of how engagements
            are found, delivered, and proven. The result is a firm that scales its judgment
            rather than depending on any one person.
          </p>
        </Container>
      </section>

      {/* 2. DIRECTION */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>Direction</Eyebrow>
          <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16">
            {PRINCIPALS.map((p) => (
              <PrincipalCard key={p.name} person={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* 3. THE TEAM */}
      <section className="bg-[color:var(--charcoal-deep)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>Delivery, development, and evidence</Eyebrow>
          <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-6">
            {TEAM.map((p) => (
              <TeamCard key={p.name} person={p} />
            ))}
          </div>
        </Container>
      </section>

      {/* 4. ONE-LINE PRINCIPLE */}
      <section className="border-y border-[color:var(--line-dark)] bg-[color:var(--charcoal)] py-16 md:py-24">
        <Container>
          <p className="max-w-[1000px] font-display text-[22px] leading-[1.25] text-white md:text-[32px]">
            Each seat carries client relationships, delivers client work, or makes our claims
            verifiable. None carries only a title
            <span className="text-[color:var(--gold)]">.</span>
          </p>
        </Container>
      </section>

      {/* 5. CLOSING CTA */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <h2 className="max-w-[1000px] font-display text-[36px] leading-[1.0] text-white md:text-[60px]">
            Work with the team directly
            <span className="text-[color:var(--gold)]">.</span>
          </h2>
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)]">
            Every engagement is led by senior members of the firm. Start with a diagnostic
            conversation.
          </p>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white px-6 py-[14px] text-[14px] font-medium text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)]"
            >
              Book a discovery call <span aria-hidden>↗</span>
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
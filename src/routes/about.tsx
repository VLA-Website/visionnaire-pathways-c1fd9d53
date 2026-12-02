import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Building2, Users, TrendingUp, Landmark, Eye, Target, ArrowUpRight } from "lucide-react";
import { GoldSection, GoldEyebrow, IconTile } from "@/components/gold-section";
import { LogoMarquee } from "@/components/logo-marquee";
import { ActdMark } from "@/components/actd-mark";
import { assets } from "@/lib/assets";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Visionnaire Leadership Academy" },
      {
        name: "description",
        content:
          "Visionnaire Leadership Academy is a leadership advisory and formation firm. We design the system before the training, then form the leaders within it.",
      },
      { property: "og:title", content: "About — Visionnaire Leadership Academy" },
      {
        property: "og:description",
        content:
          "A leadership advisory and formation firm working with corporations, boards, investors, and institutions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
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

function About() {
  return AboutBody();
}

type Person = { name: string; role: string; image: string };

const PRINCIPALS: Person[] = [
  { name: "Israel Adeloye", role: "President", image: assets.team.israel },
  { name: "Maero Oghale", role: "Vice-President", image: assets.team.oghenemaero },
];

const TEAM: Person[] = [
  { name: "Oluwatobi Ayodeji", role: "Principal Consultant", image: assets.team.oluwatobi },
  { name: "David Bala", role: "Business Development & Communications", image: assets.team.david },
  { name: "Fife Oluwabunmi", role: "Chief Operating Officer", image: assets.team.fife },
  { name: "Emmanuel Jamaica", role: "Research & Measurement Lead", image: assets.team.emmanuel },
  { name: "Favour Waziri", role: "Foundation Manager", image: assets.team.favour },
];

function Headshot({ name, src }: { name: string; src: string }) {
  return (
    <div className="group relative aspect-[4/5] w-full overflow-hidden border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] transition-all duration-300 hover:border-[color:var(--gold)] hover:shadow-[0_20px_50px_-15px_rgba(255,204,0,0.45)]">
      <img
        src={src}
        alt={name}
        loading="lazy"
        className="h-full w-full object-cover grayscale transition duration-500 hover:grayscale-0"
      />
    </div>
  );
}

function PersonCard({ person }: { person: Person }) {
  return (
    <article>
      <Headshot name={person.name} src={person.image} />
      <h4 className="mt-5 font-display text-[18px] font-semibold text-white md:text-[20px]">
        {person.name}
      </h4>
      <div className="mt-2 eyebrow text-[color:var(--gold)]">{person.role}</div>
    </article>
  );
}

function TeamSection() {
  return (
    <section id="team" className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
      <Container>
        <Eyebrow>The team</Eyebrow>
        <h2 className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
          The Visionnaires
          <span className="text-[color:var(--gold)]">.</span>
        </h2>
        <p className="mt-8 max-w-[720px] text-[16px] leading-[1.7] text-[color:var(--text-dim)] md:text-[17px]">
          Our diverse team brings together expertise from various backgrounds in global consulting
          to provide comprehensive and personalized solutions for our clients.
        </p>

        <div className="mt-14">
          <div className="eyebrow text-[color:var(--text-faint)]">Direction</div>
          <div className="mt-6 grid max-w-[720px] grid-cols-1 gap-8 sm:grid-cols-2 md:gap-10">
            {PRINCIPALS.map((p) => (
              <PersonCard key={p.name} person={p} />
            ))}
          </div>
        </div>

        <div className="mt-16">
          <div className="eyebrow text-[color:var(--text-faint)]">Delivery and development</div>
          <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-4 md:gap-6">
            {TEAM.map((p) => (
              <PersonCard key={p.name} person={p} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

function AboutBody() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative flex min-h-[70vh] items-center overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:min-h-[78vh] md:py-[160px]">
        <img
          src={assets.about.building}
          alt=""
          aria-hidden
          loading="eager"
          width={1920}
          height={1080}
          className="absolute inset-0 h-full w-full object-cover object-[80%_center]"
        />
        {/* Desktop scrim: strong on the left, transparent on the right */}
        <div
          aria-hidden
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(90deg, #0E0E0E 0%, rgba(14,14,14,0.85) 30%, rgba(14,14,14,0.15) 65%, rgba(14,14,14,0) 100%)",
          }}
        />
        {/* Mobile scrim: stronger overall for stacked legibility */}
        <div
          aria-hidden
          className="absolute inset-0 md:hidden"
          style={{ backgroundColor: "rgba(14,14,14,0.7)" }}
        />
        <Container className="relative">
          <div className="max-w-[720px]">
            <Eyebrow>About VLA</Eyebrow>
            <h1 className="mt-6 font-display text-[44px] leading-[0.95] tracking-tight text-white md:text-[88px]">
              Designing leadership systems
              <span className="text-[color:var(--gold)]">.</span>
            </h1>
            <p className="mt-10 max-w-[560px] text-[17px] leading-[1.6] text-[color:var(--text-dim)] md:text-[19px]">
              We build the leadership capacity organizations need to perform under pressure,
              navigate change, and compete at scale.
            </p>
          </div>
        </Container>
      </section>

      {/* 2. FORMATION PROBLEM */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>The problem is formation, not training</Eyebrow>

          <p className="mt-12 max-w-[640px] text-[16px] leading-[1.75] text-[color:var(--text-dim)] md:text-[17px]">
            Most organizations don&rsquo;t have a leadership problem; they have a formation problem.
            And formation is misunderstood as something done to people: send enough managers on
            enough programmes, the thinking goes, and the organization changes. It rarely does.
          </p>

          <blockquote className="mt-16 max-w-[1000px] border-l border-[color:var(--gold)] pl-8 font-display text-[30px] font-semibold leading-[1.1] text-white md:text-[52px]">
            The individual has changed; the system has not. The system usually wins
            <span className="text-[color:var(--gold)]">.</span>
          </blockquote>

          <p className="mt-16 max-w-[640px] text-[16px] leading-[1.75] text-[color:var(--text-dim)] md:text-[17px]">
            So we start with the system: how decisions get made, where accountability sits, and
            what the structure rewards. Only then do we form the leaders within it. Forming people
            inside a system that contradicts the formation is how organizations end up with
            well-trained leaders and unchanged results.
          </p>
        </Container>
      </section>

      {/* 2b. VISION & MISSION */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>Vision &amp; mission</Eyebrow>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {[
              {
                label: "Vision",
                Icon: Eye,
                body: "To build a future where redemptive, transformative, and authentic leadership is the standard, driving organizational and governmental progress.",
              },
              {
                label: "Mission",
                Icon: Target,
                body: "Equipping organizations and institutions with the leadership capacity needed to drive sustainable performance and compete at scale.",
              },
            ].map(({ label, Icon, body }) => (
              <div
                key={label}
                className="border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] p-8 md:p-10"
              >
                <Icon className="h-7 w-7 text-[color:var(--gold)]" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 font-display text-[28px] font-semibold leading-[1.05] text-white md:text-[36px]">
                  {label}
                </h3>
                <p className="mt-6 max-w-[520px] text-[16px] leading-[1.7] text-[color:var(--text-dim)] md:text-[17px]">
                  {body}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 2c. CLIENT LOGOS STRIP */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[100px]">
        <Container>
          <Eyebrow tone="faint">Trusted by</Eyebrow>
          <LogoMarquee />
        </Container>
      </section>

      {/* 2d. CREDENTIALS */}
      <section className="bg-[color:var(--charcoal)] pb-[72px] md:pb-[100px]">
        <Container>
          <div className="flex flex-col gap-6 border-t border-[color:var(--line-dark)] pt-12 md:flex-row md:items-start md:gap-10">
            <img
              src={assets.brand.actd}
              alt="ACTD accreditation badge"
              width={56}
              height={56}
              loading="lazy"
              className="h-14 w-14 shrink-0 object-contain"
            />
            <div>
              <Eyebrow tone="faint">Credentials &amp; recognition</Eyebrow>
              <p className="mt-4 max-w-[720px] text-[16px] leading-[1.7] text-[color:var(--text-dim)] md:text-[17px]">
                Visionnaire Leadership Academy is accredited by the American Council
                of Training and Development (ACTD). The accreditation holds our programmes to
                international standards for design, delivery and evaluation.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. METHODOLOGY */}
      <section className="bg-[color:var(--charcoal-deep)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>Our methodology</Eyebrow>
          <h2 className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
            Structure shapes behaviour. Behaviour follows identity.
          </h2>

          <ul className="mt-14 border-t border-[color:var(--line-dark)]">
            {[
              {
                t: "Systems before training",
                d: "We shape the system before developing the people inside it.",
              },
              {
                t: "Formation over instruction",
                d: "We don\u2019t lecture change; we work until leaders become leaders.",
              },
              {
                t: "Structured Frameworks",
                d: "Every engagement runs on a documented method, not personality.",
              },
              {
                t: "Pattern recognition",
                d: "We build the capacity to see patterns, then act on them.",
              },
              {
                t: "Rigour and accountability",
                d: "Interventions built to be measured, not just experienced. Visionnaire Leadership Academy is an ACTD-accredited firm, held to international standards for training and development.",
              },
            ].map((item, i) => (
              <li
                key={item.t}
                className="grid grid-cols-1 gap-6 border-b border-[color:var(--line-dark)] py-10 md:grid-cols-12 md:gap-10"
              >
                <div className="md:col-span-2">
                  <span className="font-mono text-[13px] text-[color:var(--gold)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display text-[22px] font-semibold text-white md:text-[24px]">
                    {item.t}
                  </h3>
                </div>
                <p className="text-[15px] leading-[1.7] text-[color:var(--text-dim)] md:col-span-6 md:text-[16px]">
                  {item.d}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3b. TEAM */}
      <TeamSection />

      {/* 4. HOW WE ENGAGE */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>How we engage</Eyebrow>
          <h2 className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
            Every engagement begins with a conversation.
          </h2>

          <ol className="mt-14 grid grid-cols-1 gap-0 md:grid-cols-4">
            {[
              {
                n: "01",
                t: "Discovery",
                d: "A structured conversation with relevant stakeholders to understand the context: where your leaders are, where they need to be, and what has or has not worked before.",
              },
              {
                n: "02",
                t: "Proposal & design",
                d: "A proposal outlining the recommended intervention: format, duration, expected outcomes, and investment. For bespoke mandates, a collaborative design phase tailored to your context.",
              },
              {
                n: "03",
                t: "Delivery",
                d: "Facilitated by experienced members of the VLA team, with full preparation, participant communication, and materials included.",
              },
              {
                n: "04",
                t: "Evaluation & follow-through",
                d: "Evaluation built into every engagement: participant feedback, stakeholder debrief, and, for longer mandates, structured follow-up to support application and sustainability.",
              },
            ].map((step, i) => (
              <li
                key={step.n}
                className={`border-t border-[color:var(--line-dark)] py-10 md:border-t-0 md:pr-6 ${
                  i > 0 ? "md:border-l md:border-[color:var(--line-dark)] md:pl-6" : ""
                }`}
              >
                <div className="font-display text-[44px] leading-none text-[color:var(--gold)] md:text-[56px]">
                  {step.n}
                </div>
                <h3 className="mt-6 font-display text-[20px] font-semibold text-white md:text-[22px]">
                  {step.t}
                </h3>
                <p className="mt-4 text-[14px] leading-[1.7] text-[color:var(--text-dim)] md:text-[15px]">
                  {step.d}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-14 max-w-[820px] text-[15px] leading-[1.7] text-[color:var(--text-dim)]">
            We are not a catalogue vendor. Every engagement is handled with the attention of an
            advisory firm, not the throughput of a training company.
          </p>
        </Container>
      </section>

      {/* 5. WHO WE WORK WITH — gold signature */}
      <GoldSection>
        <Container>
          <GoldEyebrow>Who we work with</GoldEyebrow>
          <h2 className="mt-4 max-w-[900px] font-display text-[34px] leading-[1.0] md:text-[50px]" style={{ color: "#0E0E0E" }}>
            Leadership is the decisive variable
          </h2>
          <p className="mt-8 max-w-[640px] text-[16px] leading-[1.7] md:text-[17px]" style={{ color: "#0E0E0E" }}>
            We work with organizations that treat leadership as a strategic lever for performance,
            retention, and value creation rather than a compliance line item: corporations,
            private-equity investors, boards, and institutions carrying a mandate to deliver for
            others.
          </p>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[
              { label: "Corporations", Icon: Building2 },
              { label: "Boards", Icon: Users },
              { label: "Investors", Icon: TrendingUp },
              { label: "Institutions", Icon: Landmark },
            ].map(({ label, Icon }) => (
              <IconTile key={label} label={label} icon={Icon} />
            ))}
          </div>

          <p className="mt-12 max-w-[820px] text-[15px] leading-[1.7] md:text-[16px]" style={{ color: "#0E0E0E" }}>
            What unites them is a conviction we share: leadership is the decisive variable in
            whether an organization delivers on what it exists to do.
          </p>
        </Container>
      </GoldSection>

      {/* 6. CLOSING CTA */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <h2 className="max-w-[1000px] font-display text-[36px] leading-[1.0] text-white md:text-[60px]">
            Start with a conversation
            <span className="text-[color:var(--gold)]">.</span>
          </h2>
          <div className="mt-10">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-white px-6 py-[14px] text-[14px] font-medium text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)]"
            >
              Book a discovery call <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
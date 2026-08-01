import { createFileRoute, Link } from "@tanstack/react-router";
import { GoldSection, GoldEyebrow, NumberedRow } from "@/components/gold-section";
const transitionImg = "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto/v1785618629/vla/offerings/transition.jpg";
const developmentImg = "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto/v1785618626/vla/offerings/development.jpg";
const strategyImg = "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto/v1785618628/vla/offerings/strategy.jpg";
const embeddedImg = "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto/v1785618627/vla/offerings/embedded.jpg";

export const Route = createFileRoute("/solutions")({
  head: () => ({
    meta: [
      { title: "Solutions — Visionnaire Leadership Academy" },
      {
        name: "description",
        content:
          "Four ways Visionnaire Leadership Academy engages: transition advisory, capability development, culture transformation, and embedded retainer.",
      },
      { property: "og:title", content: "Solutions — Visionnaire Leadership Academy" },
      {
        property: "og:description",
        content:
          "Four solution types, each designed for a distinct point of need. All run on one principle: design the system before forming the leaders within it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Solutions,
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

function OfferingImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0 hover:scale-[1.02]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(14,14,14,0.55) 0%, rgba(14,14,14,0.15) 40%, transparent 100%)",
        }}
      />
    </div>
  );
}

const SOLUTIONS = [
  { n: "01", slug: "transition-leadership-advisory", label: "Transition Leadership Advisory" },
  { n: "02", slug: "leadership-capability-development", label: "Leadership Capability Development" },
  {
    n: "03",
    slug: "strategic-leadership-culture-transformation",
    label: "Strategic Leadership & Culture Transformation",
  },
  { n: "04", slug: "embedded-leadership-advisory-retainer", label: "Embedded Leadership Advisory Retainer" },
];

function OfferingHeader({ n, title }: { n: string; title: string }) {
  return (
    <>
      <div className="font-display text-[44px] leading-none text-[color:var(--gold)] md:text-[64px]">
        {n}
      </div>
      <h2 className="mt-6 font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
        {title}
        <span className="text-[color:var(--gold)]">.</span>
      </h2>
    </>
  );
}

function SubHead({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="mt-10 font-display text-[18px] font-semibold text-white md:text-[20px]">
      {children}
    </h3>
  );
}

function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[16px] leading-[1.75] text-[color:var(--text-dim)] md:text-[17px]">
      {children}
    </p>
  );
}

function WhoItsFor({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-10 border-t border-[color:var(--line-dark)] pt-8">
      <Eyebrow>Who it&rsquo;s for</Eyebrow>
      <p className="mt-4 max-w-[560px] text-[15px] leading-[1.7] text-[color:var(--text-dim)] md:text-[16px]">
        {children}
      </p>
    </div>
  );
}

function HairlineList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 border-t border-[color:var(--line-dark)]">
      {items.map((item) => (
        <li
          key={item}
          className="border-b border-[color:var(--line-dark)] py-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)] md:text-[16px]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function Solutions() {
  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <Eyebrow>Solutions</Eyebrow>
          <h1 className="mt-6 max-w-[1080px] font-display text-[44px] leading-[0.95] tracking-tight text-white md:text-[88px]">
            Our Solutions
            <span className="text-[color:var(--gold)]">.</span>
          </h1>
          <p className="mt-10 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)] md:text-[19px] md:leading-[1.6]">
            Each solution is designed for a distinct point of need. Each can stand alone or combine
            into a broader mandate. All of them run on the same principle: we design the system
            before we form the leaders within it.
          </p>
        </Container>
      </section>

      {/* 2. ANCHOR ROW */}
      <section className="border-y border-[color:var(--line-dark)] bg-[color:var(--charcoal)]/95 backdrop-blur">
        <Container>
          <ul className="grid grid-cols-1 md:grid-cols-4">
            {SOLUTIONS.map((s, i) => (
              <li
                key={s.slug}
                className={`border-b border-[color:var(--line-dark)] md:border-b-0 ${
                  i > 0 ? "md:border-l md:border-[color:var(--line-dark)]" : ""
                }`}
              >
                <a
                  href={`#${s.slug}`}
                  className="group flex items-baseline gap-3 px-4 py-5 text-[13px] text-[color:var(--text-dim)] transition-colors hover:text-white"
                >
                  <span className="font-mono text-[12px] text-[color:var(--gold)]">{s.n}</span>
                  <span className="border-b border-transparent group-hover:border-[color:var(--gold)]">
                    {s.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. OFFERING 01 */}
      <section
        id="transition-leadership-advisory"
        className="scroll-mt-32 bg-[color:var(--charcoal)] py-[72px] md:py-[130px]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <OfferingHeader n="01" title="Transition Leadership Advisory" />
              <div className="mt-10 max-w-[640px] space-y-6">
                <Paragraph>
                  Advisory for the leadership dimension of an ownership or structural transition:
                  acquisitions, mergers, and post-acquisition integration. We meet you wherever you
                  are on the deal. Before it closes, that means leadership due diligence: an
                  objective read of whether a target&rsquo;s leadership team can deliver the
                  investment thesis. After it closes, it means counsel through the transition, when
                  reporting lines are uncertain, key talent is at risk, and there is pressure to
                  prove value quickly.
                </Paragraph>
              </div>

              <SubHead>What we commit to</SubHead>
              <HairlineList
                items={[
                  "A leadership due diligence read of whether the team can deliver the thesis, before you commit capital.",
                  "Clarity on leadership roles, reporting lines, and decision rights through the transition.",
                  "A documented leadership retention risk map.",
                  "A bespoke, prioritised transition plan the board or operating partner can point to as part of the integration agenda.",
                ]}
              />

              <SubHead>What we measure honestly</SubHead>
              <p className="mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[color:var(--text-dim)] md:text-[16px]">
                Retention among identified key talent, and the speed at which the leadership team
                returns to effective decision-making.
              </p>

              <WhoItsFor>
                Private equity deal teams and operating partners; CEOs and integration committees;
                boards navigating leadership continuity during ownership transitions.
              </WhoItsFor>
            </div>
            <div className="md:col-span-5">
              <OfferingImage src={transitionImg} alt="Transition Leadership Advisory" />
            </div>
          </div>
        </Container>
      </section>

      {/* 4. OFFERING 02 */}
      <section
        id="leadership-capability-development"
        className="scroll-mt-32 bg-[color:var(--charcoal-deep)] py-[72px] md:py-[130px]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
            <div className="order-2 md:order-1 md:col-span-5">
              <OfferingImage src={developmentImg} alt="Leadership Capability Development" />
            </div>
            <div className="order-1 md:order-2 md:col-span-7">
              <OfferingHeader n="02" title="Leadership Capability Development" />
              <div className="mt-10 max-w-[640px] space-y-6">
                <Paragraph>
                  Structured leadership development delivered inside the organization, designed to
                  strengthen the leadership capability of the people already carrying
                  responsibility for its performance.
                </Paragraph>
              </div>

              <div className="mt-10 max-w-[720px] border-l border-[color:var(--gold)] bg-[color:var(--charcoal-raised)] p-8">
                <p className="text-[15px] leading-[1.75] text-white md:text-[16px]">
                  At the centre of this offering is the Visionnaire Leadership Immersion, our
                  flagship programme. Each session is built around a specific leadership challenge
                  and delivered through a structured, participatory methodology rather than
                  instruction. Sessions run standalone or combine into a broader programme.
                </p>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-px bg-[color:var(--line-dark)] md:grid-cols-2">
                {[
                  {
                    t: "Executive Presence",
                    d: "For mid-to-senior managers and high-potential talent: the core dimensions of executive presence, immediately applicable to their context.",
                  },
                  {
                    t: "Accountability & Ownership Culture",
                    d: "For leadership teams and people managers: closing the gap between responsibility and ownership, with shared language and commitments built into the session.",
                  },
                  {
                    t: "Communication Mastery",
                    d: "For professionals who move people through difficult conversations: persuasion, negotiation, and high-stakes interpersonal dynamics.",
                  },
                  {
                    t: "Time, Energy & Priority Management",
                    d: "Not what people know, but how they manage themselves: focus, prioritisation, and sustainable performance without burnout.",
                  },
                  {
                    t: "People Coaching & Development",
                    d: "For managers who want teams that grow: coaching capability, feedback practice, and the tools to retain and develop their best people.",
                  },
                ].map((tile) => (
                  <div key={tile.t} className="bg-[color:var(--charcoal-raised)] p-6">
                    <h4 className="font-display text-[18px] font-semibold text-white md:text-[20px]">
                      {tile.t}
                    </h4>
                    <p className="mt-3 text-[14px] leading-[1.65] text-[color:var(--text-dim)] md:text-[15px]">
                      {tile.d}
                    </p>
                  </div>
                ))}
              </div>

              <WhoItsFor>
                Organizations investing in the leadership capability of their managers, senior
                leaders, and high-potential talent.
              </WhoItsFor>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. OFFERING 03 */}
      <section
        id="strategic-leadership-culture-transformation"
        className="scroll-mt-32 bg-[color:var(--charcoal)] py-[72px] md:py-[130px]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-7">
              <OfferingHeader n="03" title="Strategic Leadership & Culture Transformation" />
              <div className="mt-10 max-w-[640px] space-y-6">
                <Paragraph>
                  Large-scale leadership and culture transformation delivered across an entire
                  organization&rsquo;s leadership population. Rather than a series of disconnected
                  training events, this is a single strategic mandate combining training,
                  assessment, coaching, and culture measurement into one integrated, governed
                  programme delivered over months or years.
                </Paragraph>
                <Paragraph>
                  Engagements run with project-management rigour: phased milestones, a
                  steering-committee reporting cadence, and a measurement framework that produces a
                  board-reportable record of change.
                </Paragraph>
              </div>

              <SubHead>Outcomes</SubHead>
              <p className="mt-4 max-w-[640px] text-[15px] leading-[1.7] text-[color:var(--text-dim)] md:text-[16px]">
                Measurable movement in leadership pipeline readiness, employee engagement, and
                retention, alongside a leadership population assessed against a single, consistent
                capability standard.
              </p>

              <WhoItsFor>
                CEOs and boards committing to organization-wide leadership or culture change,
                whether post-crisis, ahead of a growth phase, or as part of a broader
                transformation agenda.
              </WhoItsFor>
            </div>
            <div className="md:col-span-5">
              <OfferingImage src={strategyImg} alt="Strategic Leadership & Culture Transformation" />
            </div>
          </div>
        </Container>
      </section>

      {/* 6. OFFERING 04 */}
      <section
        id="embedded-leadership-advisory-retainer"
        className="scroll-mt-32 bg-[color:var(--charcoal-deep)] py-[72px] md:py-[130px]"
      >
        <Container>
          <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
            <div className="order-2 md:order-1 md:col-span-5">
              <OfferingImage src={embeddedImg} alt="Embedded Leadership Advisory Retainer" />
            </div>
            <div className="order-1 md:order-2 md:col-span-7">
              <OfferingHeader n="04" title="Embedded Leadership Advisory Retainer" />
              <div className="mt-10 max-w-[640px] space-y-6">
                <Paragraph>
                  A standing, retained advisory relationship in which VLA becomes an ongoing
                  strategic partner to a CEO, CHRO, or board. It provides regular strategic access,
                  succession and bench-strength oversight, light-touch monitoring of leadership and
                  culture signals, and leadership troubleshooting as issues arise.
                </Paragraph>
                <Paragraph>
                  The value of the retainer is proximity: counsel already close enough to the
                  organization to be useful the moment a decision or a risk surfaces. It typically
                  follows a first project engagement, once VLA&rsquo;s judgment, discretion, and
                  delivery have been proven in practice.
                </Paragraph>
              </div>

              <WhoItsFor>
                CEOs, CHROs, and boards who want a standing strategic leadership partner rather
                than episodic support.
              </WhoItsFor>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. HOW WE ENGAGE — gold signature */}
      <GoldSection>
        <Container>
          <GoldEyebrow>How we engage</GoldEyebrow>
          <h2 className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.0] md:text-[50px]" style={{ color: "#0E0E0E" }}>
            Every engagement begins with a conversation, not a pitch
          </h2>

          <ol className="mt-12 grid grid-cols-1 gap-4">
            {[
              { n: "01", t: "Discovery", d: "A structured conversation with stakeholders to understand context, current state, and what has or has not worked before." },
              { n: "02", t: "Proposal & design", d: "A proposal outlining the recommended intervention: format, duration, expected outcomes, and investment." },
              { n: "03", t: "Delivery", d: "Facilitated by experienced members of the VLA team, with full preparation and materials included." },
              { n: "04", t: "Evaluation & follow-through", d: "Participant feedback, stakeholder debrief, and structured follow-up to support application." },
            ].map((step) => (
              <li key={step.n}>
                <NumberedRow n={step.n} title={step.t} description={step.d} />
              </li>
            ))}
          </ol>

          <p className="mt-12 max-w-[820px] text-[15px] leading-[1.7] md:text-[16px]" style={{ color: "#0E0E0E" }}>
            We are not a catalogue vendor. Every engagement is handled with the attention of an
            advisory firm, not the throughput of a training company.
          </p>
        </Container>
      </GoldSection>

      {/* 8. CLOSING CTA */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <h2 className="max-w-[1000px] font-display text-[36px] leading-[1.0] text-white md:text-[60px]">
            Not sure which fits? Start with a conversation
            <span className="text-[color:var(--gold)]">.</span>
          </h2>
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)]">
            Tell us the leadership challenge you are facing
            <br />
            and we will point you to the right engagement.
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
import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Visionnaire Leadership Academy" },
      {
        name: "description",
        content:
          "Visionnaire Leadership Academy is a leadership advisory and formation firm. We design the leadership system before we form the leaders inside it.",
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
  return (
    <>
      {/* 1. HERO */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <Eyebrow>About the firm</Eyebrow>
          <h1 className="mt-6 max-w-[1080px] font-display text-[44px] leading-[0.95] tracking-tight text-white md:text-[88px]">
            We design the system before we form the leader
            <span className="text-[color:var(--gold)]">.</span>
          </h1>
          <p className="mt-10 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)] md:text-[19px] md:leading-[1.6]">
            Visionnaire Leadership Academy is a leadership advisory and formation firm. We work with
            corporations, boards, investors, and institutions to build the leadership capacity
            organizations need to perform under pressure, navigate change, and compete at scale.
          </p>
        </Container>
      </section>

      {/* 2. FORMATION PROBLEM */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>The problem is formation, not training</Eyebrow>

          <div className="mt-12 max-w-[640px] space-y-8 text-[16px] leading-[1.75] text-[color:var(--text-dim)] md:text-[17px]">
            <p>
              We exist because most organizations do not have a leadership problem; they have a
              formation problem. And formation is widely misunderstood as something done to people.
              Send enough managers on enough programmes, the thinking goes, and the organization
              will change.
            </p>
            <p>
              It rarely does. Leaders return from training to the same structures that shaped their
              behaviour in the first place: the same decision rights, the same incentives, the same
              unspoken rules about who carries risk and who avoids it. The individual has changed;
              the system has not. The system usually wins.
            </p>
            <p>
              So our work begins with the leadership system itself: how decisions get made, where
              accountability actually sits, how authority is distributed, and which behaviours the
              structure quietly rewards. This is the consulting layer of what we do, and it is
              where formation has the most leverage. Only once that system is understood, and where
              necessary redesigned, do we turn to the leaders operating within it.
            </p>
          </div>

          <blockquote className="mt-16 max-w-[1000px] border-l border-[color:var(--gold)] pl-8 font-display text-[30px] font-semibold leading-[1.1] text-white md:text-[52px]">
            The individual has changed; the system has not. The system usually wins
            <span className="text-[color:var(--gold)]">.</span>
          </blockquote>

          <div className="mt-16 max-w-[640px] space-y-8 text-[16px] leading-[1.75] text-[color:var(--text-dim)] md:text-[17px]">
            <p>
              The sequence matters. Forming people inside a system that contradicts the formation
              is how organizations end up with well-trained leaders and unchanged results.
            </p>
            <p>
              When we do turn to individuals, our work is formation in the fullest sense: the
              deliberate development of leaders at the level of identity, not merely competence. We
              do not train people to act like leaders. We work with them until they become leaders:
              in how they think, how they carry authority, how they influence others, and how they
              show up when it matters most.
            </p>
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
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)]">
            Most leadership interventions focus on the surface: communication skills, time
            management, presentation technique. These are downstream. Our methodology operates at
            both levels.
          </p>

          <ul className="mt-14 border-t border-[color:var(--line-dark)]">
            {[
              {
                t: "Systems before training",
                d: "We design the leadership architecture (decision rights, accountability, incentives, reporting structure) that training returns into, before developing the people inside it, so formation is not undone by the environment it returns to. The system and the individual are never separate: we design one for the other.",
              },
              {
                t: "Formation over instruction",
                d: "We do not lecture people into change. Engagements are experiential and dialogic, requiring participants to engage with their own assumptions, patterns, and leadership edges rather than absorb content.",
              },
              {
                t: "Named, structured frameworks",
                d: "Every engagement runs on a clear, documented methodology rather than personality-led facilitation. Structured method is what makes outcomes repeatable and measurable.",
              },
              {
                t: "Pattern recognition as a leadership skill",
                d: "Much of our work helps leaders see patterns in their organizations, their teams, and themselves, then act on them with clarity. This is what separates managers who react from leaders who navigate.",
              },
              {
                t: "Rigour and accountability",
                d: "We bring the analytical and systemic rigour of enterprise problem-solving to leadership development: interventions built to be measured, evaluated, and iterated, not experienced once and forgotten.",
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

      {/* 4. HOW WE ENGAGE */}
      <section className="bg-[color:var(--charcoal)] py-[72px] md:py-[130px]">
        <Container>
          <Eyebrow>How we engage</Eyebrow>
          <h2 className="mt-4 max-w-[1000px] font-display text-[34px] leading-[1.0] text-white md:text-[50px]">
            Every engagement begins with a conversation, not a sales presentation.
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

      {/* 5. WHO WE WORK WITH — light relief */}
      <section className="bg-[color:var(--bone)] py-[72px] text-[color:var(--charcoal)] md:py-[130px]">
        <Container>
          <Eyebrow tone="ink">Who we work with</Eyebrow>
          <h2 className="mt-4 max-w-[900px] font-display text-[34px] leading-[1.0] text-[color:var(--charcoal)] md:text-[50px]">
            Leadership is the decisive variable
            <span className="text-[color:var(--gold-chrome)]">.</span>
          </h2>
          <p className="mt-8 max-w-[640px] text-[16px] leading-[1.7] text-[color:var(--text-muted)] md:text-[17px]">
            We work with organizations that treat leadership as a strategic lever for performance,
            retention, and value creation rather than a compliance line item: corporations,
            private-equity investors, boards, and institutions carrying a mandate to deliver for
            others.
          </p>

          <div className="mt-14 grid grid-cols-2 border border-[color:var(--line)] md:grid-cols-4">
            {["Corporations", "Boards", "Investors", "Institutions"].map((label, i, arr) => (
              <div
                key={label}
                className={`px-6 py-10 text-center font-display text-[20px] font-semibold text-[color:var(--charcoal)] md:text-[22px] ${
                  i < arr.length - 1 ? "border-[color:var(--line)] md:border-r" : ""
                } ${i < 2 ? "border-b border-[color:var(--line)] md:border-b-0" : ""} ${
                  i === 0 ? "border-r border-[color:var(--line)]" : ""
                }`}
              >
                {label}
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-[820px] text-[15px] leading-[1.7] text-[color:var(--text-muted)]">
            What unites them is a conviction we share: leadership is the decisive variable in
            whether an organization delivers on what it exists to do.
          </p>
        </Container>
      </section>

      {/* 6. CLOSING CTA */}
      <section className="relative overflow-hidden bg-[color:var(--vla-black)] py-[96px] md:py-[160px]">
        <GridLines />
        <Container className="relative">
          <h2 className="max-w-[1000px] font-display text-[36px] leading-[1.0] text-white md:text-[60px]">
            Start with a conversation, not a pitch
            <span className="text-[color:var(--gold)]">.</span>
          </h2>
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.7] text-[color:var(--text-dim)]">
            Tell us the leadership challenge you are facing, and we will tell you honestly whether
            and how we can help.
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
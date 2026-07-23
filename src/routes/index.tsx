import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Visionnaire Leadership Academy — Formation begins with the system" },
      {
        name: "description",
        content:
          "Leadership advisory and formation firm for corporations, boards, investors, and institutions. We build leadership capacity by working on the system before the individual.",
      },
      { property: "og:title", content: "Visionnaire Leadership Academy" },
      {
        property: "og:description",
        content:
          "Leadership advisory and formation firm for corporations, boards, investors, and institutions.",
      },
    ],
  }),
  component: Home,
});

const Eyebrow = ({ children }: { children: React.ReactNode }) => (
  <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[color:var(--gold-ink)]">
    {children}
  </div>
);

const EyebrowDark = ({ children }: { children: React.ReactNode }) => (
  <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[color:var(--gold)]">
    {children}
  </div>
);

const offerings = [
  {
    title: "Transition Leadership Advisory",
    body: "Steadying the leadership team through acquisitions, mergers, and post-deal integration, when the instability window opens.",
  },
  {
    title: "Leadership Capability Development",
    body: "Structured development inside the organization, anchored by the Visionnaire Leadership Immersion.",
  },
  {
    title: "Strategic Leadership & Culture Transformation",
    body: "Organization-wide leadership and culture change, run as one governed, measured mandate.",
  },
  {
    title: "Embedded Leadership Advisory Retainer",
    body: "A standing strategic partner to a CEO, CHRO, or board — counsel close enough to be useful the moment a decision surfaces.",
  },
];

const methodology = [
  { label: "Systems before individuals", body: "We diagnose the leadership architecture before designing any intervention for the people inside it." },
  { label: "Formation over instruction", body: "We do not lecture people into change; we work with them until they become leaders." },
  { label: "Named, structured frameworks", body: "Every engagement runs on a documented method, not personality-led facilitation." },
  { label: "Pattern recognition", body: "We build the capacity to see patterns in an organization, a team, and oneself, then act on them." },
  { label: "Rigour and accountability", body: "Interventions built to be measured, evaluated, and iterated, not experienced once and forgotten." },
];

function Home() {
  return (
    <>
      {/* 1. Hero */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-1 hidden md:flex">
              <div className="mt-2 h-24 w-px bg-[color:var(--gold)]" aria-hidden />
            </div>
            <div className="md:col-span-10">
              <Eyebrow>Leadership advisory & formation firm</Eyebrow>
              <h1 className="font-display mt-8 text-[44px] leading-[1.05] md:text-[68px]">
                Formation begins with the system, not the individual.
              </h1>
              <p className="mt-8 max-w-[680px] text-[17px] leading-[1.6] text-[color:var(--charcoal)] md:text-[20px]">
                Visionnaire Leadership Academy works with corporations, boards, investors, and
                institutions to build the leadership capacity organizations need to perform under
                pressure, navigate change, and compete at scale.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center bg-[color:var(--gold)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--charcoal)] hover:text-[color:var(--gold)]"
                >
                  Book a discovery call
                </Link>
                <a
                  href="#offerings"
                  className="inline-flex items-center justify-center border border-[color:var(--charcoal)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--charcoal)] hover:text-white"
                >
                  Explore our offerings
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. The formation problem */}
      <section className="bg-[color:var(--charcoal)] text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <EyebrowDark>Why sequence matters</EyebrowDark>
          <div className="mt-12 max-w-[680px] space-y-8 text-[17px] leading-[1.7] text-[color:var(--text-muted-dark)] md:text-[19px]">
            <p>
              Conventional leadership development treats an organization as a collection of
              individuals: train enough of them well enough, and performance follows. It seldom
              does.
            </p>
            <p>
              Leaders return from formation into the same decision rights, the same incentives, and
              the same unspoken rules about who carries risk. The individual has changed; the
              system has not. The system usually wins.
            </p>
            <blockquote className="font-display border-l border-[color:var(--gold)] pl-8 text-[28px] leading-[1.2] text-white md:text-[38px]">
              The individual has changed; the system has not. The system usually wins.
            </blockquote>
            <p>
              So we begin with the leadership system itself: how decisions get made, where
              accountability sits, and what the structure quietly rewards. Forming people inside a
              system that contradicts the formation is how organizations end up with well-trained
              leaders and unchanged results.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Offerings */}
      <section id="offerings" className="bg-[color:var(--bone)]">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <Eyebrow>How we engage</Eyebrow>
          <h2 className="font-display mt-6 text-[32px] leading-[1.1] md:text-[44px]">
            Four ways we work
          </h2>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {offerings.map((o) => (
              <article
                key={o.title}
                className="group relative border border-[color:var(--line)] bg-white p-8 transition-colors duration-200"
              >
                <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-[color:var(--gold)] transition-transform duration-300 group-hover:scale-x-100" />
                <h3 className="text-[20px] font-semibold leading-snug text-[color:var(--charcoal)] md:text-[23px]">
                  {o.title}
                </h3>
                <p className="mt-4 text-[16px] leading-[1.7] text-[color:var(--text-muted)]">
                  {o.body}
                </p>
                <Link
                  to="/contact"
                  className="mt-8 inline-flex items-center gap-2 text-[14px] font-semibold text-[color:var(--charcoal)]"
                >
                  <span className="relative">
                    Learn more
                    <span className="absolute -bottom-0.5 left-0 right-0 h-px origin-left scale-x-0 bg-[color:var(--gold)] transition-transform duration-200 group-hover:scale-x-100" />
                  </span>
                  <span aria-hidden>→</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Methodology */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <Eyebrow>Our methodology</Eyebrow>
          <h2 className="font-display mt-6 max-w-[900px] text-[32px] leading-[1.1] md:text-[44px]">
            Structure shapes behaviour. Behaviour follows identity.
          </h2>
          <div className="mt-16 grid gap-x-8 gap-y-10 md:grid-cols-5">
            {methodology.map((m, i) => (
              <div
                key={m.label}
                className={`border-t border-[color:var(--line)] pt-6 ${
                  i === 0 ? "" : "md:border-l md:pl-6 md:pt-6"
                }`}
              >
                <svg
                  className="mb-4 h-5 w-5 text-[color:var(--gold)]"
                  viewBox="0 0 20 20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  aria-hidden
                >
                  <path d="M3 10.5 L8 15.5 L17 5" />
                </svg>
                <h3 className="text-[16px] font-semibold text-[color:var(--charcoal)]">
                  {m.label}
                </h3>
                <p className="mt-3 text-[14px] leading-[1.7] text-[color:var(--text-muted)]">
                  {m.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Evidence strip */}
      <section className="bg-[color:var(--charcoal)] text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <EyebrowDark>Evidence-led</EyebrowDark>
          <p className="font-display mt-8 max-w-[900px] text-[26px] leading-[1.3] text-white md:text-[32px]">
            Our core argument is not opinion. It is supported by research on why leadership training
            fails when the system is left untouched, and quantified: learning and organizational
            transfer climate together account for 54% of the variance in whether training changes
            behaviour.
          </p>
          <div className="mt-14 grid gap-6 border-t border-[color:var(--line-dark)] pt-8 text-[13px] uppercase tracking-[0.08em] text-[color:var(--text-muted-dark)] md:grid-cols-3 md:gap-0">
            <div className="md:pr-8">Beer, Finnström & Schrader — Harvard</div>
            <div className="md:border-l md:border-[color:var(--line-dark)] md:px-8">
              Rouiller & Goldstein, 1993
            </div>
            <div className="md:border-l md:border-[color:var(--line-dark)] md:px-8">
              Blume et al. — meta-analysis of 89 studies
            </div>
          </div>
        </div>
      </section>

      {/* 6. Who we work with */}
      <section className="bg-[color:var(--bone)]">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <h2 className="font-display text-[32px] leading-[1.1] md:text-[44px]">
            Who we work with
          </h2>
          <p className="mt-8 max-w-[680px] text-[17px] leading-[1.6] text-[color:var(--charcoal)] md:text-[20px]">
            We work with organizations that treat leadership as a strategic lever for performance,
            retention, and value creation rather than a compliance line item.
          </p>
          <div className="mt-14 grid gap-0 border-y border-[color:var(--line)] md:grid-cols-4">
            {["Corporations", "Boards", "Investors", "Institutions"].map((label, i) => (
              <div
                key={label}
                className={`py-8 text-center text-[12px] font-semibold uppercase tracking-[0.16em] text-[color:var(--charcoal)] ${
                  i === 0 ? "" : "md:border-l md:border-[color:var(--line)]"
                }`}
              >
                {label}
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-[720px] text-[16px] leading-[1.7] text-[color:var(--text-muted)]">
            What unites them is a conviction we share: leadership is the decisive variable in
            whether an organization delivers on what it exists to do.
          </p>
        </div>
      </section>

      {/* 7. Closing CTA */}
      <section className="bg-[color:var(--charcoal)] text-white">
        <div className="mx-auto max-w-[1200px] px-6 py-[72px] md:px-12 md:py-[120px]">
          <h2 className="font-display max-w-[900px] text-[32px] leading-[1.1] md:text-[48px]">
            Start with a conversation, not a pitch.
          </h2>
          <p className="mt-8 max-w-[680px] text-[17px] leading-[1.6] text-[color:var(--text-muted-dark)] md:text-[20px]">
            Every engagement begins with a diagnostic conversation. Tell us the leadership
            challenge you are facing.
          </p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center justify-center bg-[color:var(--gold)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-white hover:text-[color:var(--charcoal)]"
          >
            Book a discovery call
          </Link>
        </div>
      </section>
    </>
  );
}

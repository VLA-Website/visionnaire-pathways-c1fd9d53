import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import { GoldSection } from "@/components/gold-section";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Visionnaire Leadership Academy" },
      {
        name: "description",
        content:
          "Start a diagnostic conversation with Visionnaire Leadership Academy. Every engagement begins with an honest assessment of fit.",
      },
      { property: "og:title", content: "Contact — Visionnaire Leadership Academy" },
      {
        property: "og:description",
        content:
          "Start a diagnostic conversation with Visionnaire Leadership Academy. Every engagement begins with an honest assessment of fit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

type FormState = {
  name: string;
  email: string;
  organization: string;
  role: string;
  navigating: string;
  message: string;
};

const INITIAL: FormState = {
  name: "",
  email: "",
  organization: "",
  role: "",
  navigating: "",
  message: "",
};

const NAV_OPTIONS = [
  "Ownership or structural change (M&A, integration)",
  "Building leadership capability",
  "Organization-wide culture transformation",
  "Ongoing strategic advisory",
  "Not sure yet",
];

function GridLines() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block">
      <div className="mx-auto h-full max-w-[1240px] px-12">
        <div className="grid h-full grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-full border-l"
              style={{ borderColor: "var(--line-dark)" }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please enter your full name.";
    if (!form.email.trim()) next.email = "Please enter your work email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (!form.organization.trim()) next.organization = "Please enter your organization.";
    if (!form.navigating) next.navigating = "Please choose an option.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
  };

  return (
    <>
      <section id="top" className="relative overflow-hidden" style={{ backgroundColor: "#0E0E0E" }}>
        <GridLines />
        <div className="relative mx-auto max-w-[1240px] px-6 py-[72px] md:px-12 md:py-[130px]">
          <div className="eyebrow text-[color:var(--gold)]">Contact</div>
          <h1 className="font-display mt-6 text-white text-[44px] leading-[0.98] tracking-[-0.02em] md:text-[88px] md:leading-[0.92]">
            Start with a conversation,<br className="hidden md:block" /> not a pitch.
          </h1>
          <p className="mt-8 max-w-[640px] text-[17px] leading-[1.6] text-[color:var(--text-dim)] md:text-[19px]">
            Every engagement begins with a diagnostic conversation. Tell us the leadership
            challenge you are facing, and we will tell you honestly whether and how we can help.
          </p>
        </div>
      </section>

      <section style={{ backgroundColor: "var(--charcoal)" }}>
        <div className="mx-auto max-w-[1240px] px-6 py-[72px] md:px-12 md:py-[130px]">
          <div className="grid gap-16 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-0">
            <div className="md:pr-16">
              {submitted ? (
                <div className="border p-8 md:p-12" style={{ borderColor: "var(--line-dark)" }} aria-live="polite">
                  <div className="eyebrow text-[color:var(--gold)]">Received</div>
                  <h2 className="font-display mt-6 text-white text-[28px] leading-[1.1] md:text-[40px]">
                    Thank you. We'll be in touch shortly.
                  </h2>
                  <p className="mt-6 text-[17px] leading-[1.6] text-[color:var(--text-dim)]">
                    We read every message personally and typically respond within two business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate>
                  <div className="grid gap-8 md:grid-cols-2">
                    <Field label="Full name" id="name" required value={form.name} error={errors.name} onChange={(v) => setField("name", v)} />
                    <Field label="Work email" id="email" type="email" required value={form.email} error={errors.email} onChange={(v) => setField("email", v)} />
                    <Field label="Organization" id="organization" required value={form.organization} error={errors.organization} onChange={(v) => setField("organization", v)} />
                    <Field label="Role / title" id="role" value={form.role} onChange={(v) => setField("role", v)} />
                  </div>

                  <div className="mt-8">
                    <LabelRow htmlFor="navigating" required>What are you navigating?</LabelRow>
                    <select
                      id="navigating"
                      required
                      value={form.navigating}
                      onChange={(e) => setField("navigating", e.target.value)}
                      aria-invalid={!!errors.navigating}
                      aria-describedby={errors.navigating ? "navigating-err" : undefined}
                      className="mt-2 h-12 w-full appearance-none border bg-[color:var(--charcoal-raised)] px-4 text-[15px] text-white outline-none transition-colors focus:border-[color:var(--gold)]"
                      style={{ borderColor: "var(--line-dark)", borderRadius: 0 }}
                    >
                      <option value="" disabled>Select an option</option>
                      {NAV_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <FieldError id="navigating-err" message={errors.navigating} />
                  </div>

                  <div className="mt-8">
                    <LabelRow htmlFor="message">Anything you'd like us to know</LabelRow>
                    <textarea
                      id="message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => setField("message", e.target.value)}
                      className="mt-2 w-full border bg-[color:var(--charcoal-raised)] p-4 text-[15px] leading-[1.6] text-white outline-none transition-colors focus:border-[color:var(--gold)]"
                      style={{ borderColor: "var(--line-dark)", borderRadius: 0 }}
                    />
                  </div>

                  <div className="mt-10">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-white px-7 py-[14px] text-[14px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)]"
                      style={{ borderRadius: 0 }}
                    >
                      Book a discovery call <span aria-hidden>↗</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            <aside className="md:border-l md:pl-16" style={{ borderColor: "var(--line-dark)" }}>
              <div className="eyebrow text-[color:var(--gold)]">Reach us directly</div>
              <ul className="mt-6">
                <ContactRow label="Email" value="info@thevisionnaires.org" href="mailto:info@thevisionnaires.org" />
                <ContactRow label="Phone / WhatsApp" value="+234 907 706 5722" href="https://wa.me/2349077065722" />
                <ContactRow label="LinkedIn" value="/company/visionnairela" href="https://www.linkedin.com/company/visionnairela" />
                <ContactRow label="Instagram" value="@visionnaire.la" href="https://instagram.com/visionnaire.la" />
              </ul>

              <div className="my-12 h-px w-full" style={{ backgroundColor: "var(--line-dark)" }} />

              <div className="eyebrow text-[color:var(--gold)]">What happens next</div>
              <ol className="mt-8 space-y-8">
                <NextStep n="01" title="Discovery" text="A structured conversation to understand your context: where your leaders are, where they need to be, and what has or hasn't worked before." />
                <NextStep n="02" title="Proposal & design" text="If there's a fit, a proposal outlining the recommended engagement: format, outcomes, and investment." />
                <NextStep n="03" title="Honest answer" text="If we're not the right partner, we'll say so, and point you toward who is." />
              </ol>

              <div className="mt-12">
                <a
                  href="#booking"
                  className="inline-flex items-center gap-2 border border-white/70 px-6 py-[12px] text-[14px] font-semibold text-white transition-colors duration-200 hover:border-[color:var(--gold)] hover:text-[color:var(--gold)]"
                  style={{ borderRadius: 0 }}
                >
                  Or book a time directly <span aria-hidden>↗</span>
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <GoldSection>
        <div className="mx-auto max-w-[1240px] px-6 md:px-12">
          <p className="font-display max-w-[900px] text-[28px] leading-[1.1] md:text-[44px]">
            We design the system before we form the leaders within it. That work starts with a conversation.
          </p>
          <div className="mt-10">
            <a
              href="#top"
              className="inline-flex items-center gap-2 bg-[#0E0E0E] px-7 py-[14px] text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-black"
              style={{ borderRadius: 0 }}
            >
              Book a discovery call <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </GoldSection>
    </>
  );
}

function LabelRow({ htmlFor, required, children }: { htmlFor: string; required?: boolean; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="block text-[13px] text-[color:var(--text-dim)]">
      {children}
      {required ? <span className="ml-1 text-[color:var(--gold)]" aria-hidden>*</span> : null}
    </label>
  );
}

function FieldError({ id, message }: { id?: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} role="alert" className="mt-2 text-[12px] text-[color:var(--text-faint)]">
      {message}
    </p>
  );
}

function Field({
  label, id, type = "text", required, value, error, onChange,
}: {
  label: string; id: string; type?: string; required?: boolean; value: string; error?: string; onChange: (v: string) => void;
}) {
  return (
    <div>
      <LabelRow htmlFor={id} required={required}>{label}</LabelRow>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className="mt-2 h-12 w-full border bg-[color:var(--charcoal-raised)] px-4 text-[15px] text-white outline-none transition-colors focus:border-[color:var(--gold)]"
        style={{ borderColor: "var(--line-dark)", borderRadius: 0 }}
      />
      <FieldError id={`${id}-err`} message={error} />
    </div>
  );
}

function ContactRow({ label, value, href }: { label: string; value: string; href: string }) {
  return (
    <li
      className="flex flex-col gap-1 border-t py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
      style={{ borderColor: "var(--line-dark)" }}
    >
      <span className="text-[12px] uppercase tracking-[0.14em] text-[color:var(--text-faint)]">{label}</span>
      <a href={href} className="text-[15px] text-white transition-colors hover:text-[color:var(--gold)] hover:underline underline-offset-4">
        {value}
      </a>
    </li>
  );
}

function NextStep({ n, title, text }: { n: string; title: string; text: string }) {
  return (
    <li className="flex gap-5">
      <div aria-hidden className="font-display text-[32px] leading-none text-[color:var(--gold)] md:text-[40px]">{n}</div>
      <div>
        <h3 className="font-display text-[18px] font-semibold text-white md:text-[20px]">{title}</h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-[color:var(--text-dim)] md:text-[15px]">{text}</p>
      </div>
    </li>
  );
}
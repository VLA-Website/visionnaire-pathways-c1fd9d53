import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { GoldSection } from "@/components/gold-section";

const WEB3FORMS_ACCESS_KEY =
  (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined) ??
  "YOUR_WEB3FORMS_ACCESS_KEY";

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

const fieldClass =
  "w-full border bg-[color:var(--charcoal-raised)] px-4 py-[13px] text-[15px] text-white outline-none transition-colors duration-200 placeholder:text-[color:var(--text-faint)] focus:border-[color:var(--gold)]";

const NAVIGATING_OPTIONS = [
  "Ownership or structural change (M&A, integration)",
  "Building leadership capability",
  "Organization-wide culture transformation",
  "Ongoing strategic advisory",
  "Not sure yet",
];

type FormState = {
  name: string;
  email: string;
  organization: string;
  role: string;
  navigating: string;
  message: string;
  botcheck: string;
};

const EMPTY: FormState = {
  name: "",
  email: "",
  organization: "",
  role: "",
  navigating: "",
  message: "",
  botcheck: "",
};

function Label({ htmlFor, children }: { htmlFor: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-[13px] font-medium tracking-[0.01em] text-[color:var(--text-dim)]"
    >
      {children}
    </label>
  );
}

function ErrorText({ children }: { children?: string }) {
  if (!children) return null;
  return <p className="mt-2 text-[13px] text-[color:var(--gold)]">{children}</p>;
}

function ContactPage() {
  const [values, setValues] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [done, setDone] = useState(false);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setValues((v) => ({ ...v, [key]: e.target.value }));

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!values.name.trim()) next.name = "Please add your full name.";
    if (!values.email.trim()) next.email = "Please add your work email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
      next.email = "Please check this email address.";
    if (!values.organization.trim()) next.organization = "Please add your organization.";
    if (!values.navigating) next.navigating = "Please choose one option.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");
    if (values.botcheck) return;
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New discovery-call request — ${values.name}, ${values.organization}`,
          from_name: values.name,
          replyto: values.email,
          botcheck: values.botcheck,
          name: values.name,
          email: values.email,
          organization: values.organization,
          role: values.role,
          navigating: values.navigating,
          message: values.message,
        }),
      });
      const data = (await res.json()) as { success?: boolean };
      if (data.success) {
        setDone(true);
      } else {
        setSubmitError("Something went wrong sending that. Please try again.");
      }
    } catch {
      setSubmitError("We could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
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
          <div className="mx-auto w-full max-w-[720px]">
            <div className="eyebrow text-[color:var(--gold)]">Send a message</div>
            <h2 className="font-display mt-6 text-white text-[28px] leading-[1.1] md:text-[40px]">
              Tell us what you are navigating.
            </h2>
            <div className="mt-10">
              {done ? (
                <div className="border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] px-8 py-12">
                  <p className="font-display text-white text-[24px] leading-[1.2] md:text-[32px]">
                    Thank you. We'll be in touch shortly.
                  </p>
                  <p className="mt-4 text-[15px] leading-[1.7] text-[color:var(--text-dim)]">
                    We read every message personally and typically respond within two business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} noValidate className="grid gap-6">
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    autoComplete="off"
                    className="hidden"
                    checked={values.botcheck === "on"}
                    onChange={(e) =>
                      setValues((v) => ({ ...v, botcheck: e.target.checked ? "on" : "" }))
                    }
                  />

                  <div>
                    <Label htmlFor="name">Full name</Label>
                    <input
                      id="name"
                      value={values.name}
                      onChange={set("name")}
                      className={fieldClass}
                      style={{ borderRadius: 0, borderColor: "var(--line-dark)" }}
                    />
                    <ErrorText>{errors.name}</ErrorText>
                  </div>

                  <div>
                    <Label htmlFor="email">Work email</Label>
                    <input
                      id="email"
                      type="email"
                      value={values.email}
                      onChange={set("email")}
                      className={fieldClass}
                      style={{ borderRadius: 0, borderColor: "var(--line-dark)" }}
                    />
                    <ErrorText>{errors.email}</ErrorText>
                  </div>

                  <div>
                    <Label htmlFor="organization">Organization</Label>
                    <input
                      id="organization"
                      value={values.organization}
                      onChange={set("organization")}
                      className={fieldClass}
                      style={{ borderRadius: 0, borderColor: "var(--line-dark)" }}
                    />
                    <ErrorText>{errors.organization}</ErrorText>
                  </div>

                  <div>
                    <Label htmlFor="role">Role / title</Label>
                    <input
                      id="role"
                      value={values.role}
                      onChange={set("role")}
                      className={fieldClass}
                      style={{ borderRadius: 0, borderColor: "var(--line-dark)" }}
                    />
                  </div>

                  <div>
                    <Label htmlFor="navigating">What are you navigating?</Label>
                    <select
                      id="navigating"
                      value={values.navigating}
                      onChange={set("navigating")}
                      className={fieldClass}
                      style={{ borderRadius: 0, borderColor: "var(--line-dark)" }}
                    >
                      <option value="">Select one</option>
                      {NAVIGATING_OPTIONS.map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                    <ErrorText>{errors.navigating}</ErrorText>
                  </div>

                  <div>
                    <Label htmlFor="message">Anything you'd like us to know</Label>
                    <textarea
                      id="message"
                      rows={5}
                      value={values.message}
                      onChange={set("message")}
                      className={fieldClass}
                      style={{ borderRadius: 0, borderColor: "var(--line-dark)" }}
                    />
                  </div>

                  {submitError ? (
                    <p className="text-[13px] text-[color:var(--gold)]">{submitError}</p>
                  ) : null}

                  <div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 bg-white px-7 py-[14px] text-[14px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--gold)] disabled:opacity-60"
                      style={{ borderRadius: 0 }}
                    >
                      {submitting ? "Sending" : "Book a discovery call"} <span aria-hidden>↗</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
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

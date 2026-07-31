import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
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
  useEffect(() => {
    const SRC = "https://tally.so/widgets/embed.js";
    const load = () => {
      const w = window as unknown as { Tally?: { loadEmbeds: () => void } };
      if (w.Tally) {
        w.Tally.loadEmbeds();
        return;
      }
      document
        .querySelectorAll<HTMLIFrameElement>("iframe[data-tally-src]:not([src])")
        .forEach((el) => {
          el.src = el.dataset.tallySrc ?? "";
        });
    };

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SRC}"]`);
    if (existing) {
      load();
      return;
    }
    const script = document.createElement("script");
    script.src = SRC;
    script.async = true;
    script.onload = load;
    script.onerror = load;
    document.body.appendChild(script);
  }, []);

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
              <iframe
                data-tally-src="https://tally.so/embed/yPRAap?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                loading="lazy"
                width="100%"
                height={1228}
                frameBorder={0}
                marginHeight={0}
                marginWidth={0}
                title="Contact Form"
              />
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
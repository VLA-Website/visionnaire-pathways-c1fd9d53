import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Visionnaire Leadership Academy" },
      { name: "description", content: "Start a diagnostic conversation with Visionnaire Leadership Academy." },
      { property: "og:title", content: "Contact — Visionnaire Leadership Academy" },
      { property: "og:description", content: "Start a diagnostic conversation with Visionnaire Leadership Academy." },
    ],
  }),
  component: () => <Stub title="Contact" />,
});

function Stub({ title }: { title: string }) {
  return (
    <section className="bg-[color:var(--charcoal)]">
      <div className="mx-auto max-w-[1240px] px-6 md:px-12 py-[72px] md:py-[130px]">
        <div className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[color:var(--gold)]">
          Coming soon
        </div>
        <h1 className="font-display mt-6 text-white text-[44px] leading-[1.05] md:text-[68px]">{title}</h1>
        <p className="mt-6 max-w-[680px] text-[17px] leading-[1.6] text-[color:var(--text-dim)] md:text-[20px]">
          Reach us at info@thevisionnaires.org or +234 907 706 5722.
        </p>
      </div>
    </section>
  );
}
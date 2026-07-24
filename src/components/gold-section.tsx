import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Gold signature section — full-bleed brand-gold field with dark vignette
 * and subtle dot texture. All text on this field is near-black.
 */
export function GoldSection({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden py-[72px] md:py-[130px] ${className}`}
      style={{
        background:
          "radial-gradient(120% 130% at 30% 20%, #FFD634 0%, #FFC700 55%, #E3A81C 100%)",
        boxShadow: "inset 0 0 160px 40px rgba(70,52,0,0.22)",
        color: "#0E0E0E",
      }}
    >
      {/* dot texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.05) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative">{children}</div>
    </section>
  );
}

export function GoldEyebrow({ children }: { children: ReactNode }) {
  return <div className="eyebrow" style={{ color: "#5E4600" }}>{children}</div>;
}

/** One-word icon tile — inverts to a black card on hover/focus. */
export function IconTile({
  label,
  icon: Icon,
  href,
}: {
  label: string;
  icon: LucideIcon;
  href?: string;
}) {
  const inner = (
    <>
      <Icon
        size={26}
        strokeWidth={1.5}
        className="transition-colors duration-200 group-hover:text-[color:var(--gold)] group-focus-visible:text-[color:var(--gold)]"
        aria-hidden
      />
      <span className="mt-6 font-display text-[20px] font-semibold md:text-[22px] transition-colors duration-200 group-hover:text-white group-focus-visible:text-white">
        {label}
      </span>
    </>
  );
  const cls =
    "group flex flex-col items-start justify-between p-[26px] min-h-[160px] border transition-[background-color,color,box-shadow,transform] duration-200 ease-out motion-reduce:transition-none hover:bg-[#0E0E0E] hover:text-white focus-visible:bg-[#0E0E0E] focus-visible:text-white focus-visible:outline-none";
  const style = {
    borderColor: "rgba(0,0,0,0.28)",
    color: "#0E0E0E",
  } as const;
  const hoverShadow = "hover:shadow-[0_12px_30px_rgba(45,32,0,0.5)] focus-visible:shadow-[0_12px_30px_rgba(45,32,0,0.5)]";
  if (href) {
    return (
      <a href={href} className={`${cls} ${hoverShadow}`} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <div className={`${cls} ${hoverShadow}`} style={style} tabIndex={0}>
      {inner}
    </div>
  );
}

/** Interactive numbered row for genuine enumerations (01–04). */
export function NumberedRow({
  n,
  title,
  description,
  href,
}: {
  n: string;
  title: string;
  description?: string;
  href?: string;
}) {
  const inner = (
    <>
      <div
        className="font-display text-[44px] leading-none md:text-[56px] transition-colors duration-200 group-hover:text-[color:var(--gold)] group-focus-visible:text-[color:var(--gold)]"
        style={{ color: "rgba(0,0,0,0.38)" }}
        aria-hidden
      >
        {n}
      </div>
      <div className="flex-1">
        <h3 className="font-display text-[20px] font-semibold md:text-[22px] transition-colors duration-200 group-hover:text-white group-focus-visible:text-white">
          {title}
        </h3>
        {description ? (
          <p className="mt-3 text-[14px] leading-[1.7] md:text-[15px] transition-colors duration-200 group-hover:text-white/85 group-focus-visible:text-white/85">
            {description}
          </p>
        ) : null}
      </div>
    </>
  );
  const cls =
    "group flex items-start gap-6 border p-[18px] md:p-6 transition-[background-color,color,box-shadow] duration-200 ease-out motion-reduce:transition-none hover:bg-[#0E0E0E] focus-visible:bg-[#0E0E0E] focus-visible:outline-none hover:shadow-[0_12px_30px_rgba(45,32,0,0.5)] focus-visible:shadow-[0_12px_30px_rgba(45,32,0,0.5)]";
  const style = { borderColor: "rgba(0,0,0,0.30)", color: "#0E0E0E" } as const;
  if (href) {
    return (
      <a href={href} className={cls} style={style}>
        {inner}
      </a>
    );
  }
  return (
    <div className={cls} style={style} tabIndex={0}>
      {inner}
    </div>
  );
}

/** Black pull-quote block sitting inside a gold section. */
export function BlackQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      className="relative p-8 md:p-12 font-display text-[26px] leading-[1.15] md:text-[40px]"
      style={{ backgroundColor: "#0E0E0E", color: "#FFFFFF" }}
    >
      <span
        aria-hidden
        className="mr-2 font-display"
        style={{ color: "#FFCC00" }}
      >
        “
      </span>
      {children}
      <span aria-hidden style={{ color: "#FFCC00" }}>
        ”
      </span>
    </blockquote>
  );
}
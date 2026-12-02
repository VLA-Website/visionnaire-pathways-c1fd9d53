import { useEffect, useRef, useState } from "react";
import { assets } from "@/lib/assets";

const ALT = "ACTD accreditation badge";

/** Small inline accreditation line: logo + muted label. */
export function ActdMark({ label = "ACTD-accredited firm", className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`inline-flex items-center gap-2 text-[12px] text-[color:var(--text-faint)] ${className}`}>
      <img src={assets.brand.actd} alt={ALT} width={20} height={20} className="h-5 w-5 object-contain opacity-80 grayscale-[60%]" />
      <span>{label}</span>
    </div>
  );
}

/** Slim centred trust row with subtle fade-in on scroll. */
export function ActdTrustRow() {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) { setShown(true); io.disconnect(); }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`mb-12 flex flex-col items-center justify-center gap-3 text-center transition-all duration-700 ease-out sm:flex-row ${shown ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0"}`}
    >
      <img src={assets.brand.actd} alt={ALT} width={28} height={28} className="h-7 w-7 object-contain opacity-70 grayscale" />
      <span className="text-[13px] text-[color:var(--text-faint)]">
        Accredited by the American Council of Training and Development
      </span>
    </div>
  );
}

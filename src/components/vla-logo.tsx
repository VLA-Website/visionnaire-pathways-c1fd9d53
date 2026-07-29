import logoHorizontal from "../assets/vla-logo-horizontal-white.png.asset.json";

/**
 * Gold variant of the horizontal VLA logo.
 * The source artwork is white on transparency, so we mask it and fill with brand gold.
 */
export function VlaLogo({ className = "" }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="Visionnaire Leadership Academy"
      className={`inline-block bg-[color:var(--gold)] ${className}`}
      style={{
        aspectRatio: "1000 / 260",
        WebkitMaskImage: `url(${logoHorizontal.url})`,
        maskImage: `url(${logoHorizontal.url})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        maskPosition: "left center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

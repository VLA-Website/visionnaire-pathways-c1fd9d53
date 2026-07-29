import logoAlt from "../assets/vla-logo-alt.png.asset.json";

/** Alternate horizontal VLA logo (full-colour artwork). */
export function VlaLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoAlt.url}
      alt="Visionnaire Leadership Academy"
      width={1920}
      height={673}
      className={`inline-block w-auto object-contain object-left ${className}`}
    />
  );
}

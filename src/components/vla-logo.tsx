const logoAlt =
  "https://res.cloudinary.com/dvgk3fko3/image/upload/f_auto,q_auto/v1785618639/vla/vla-logo-alt.png";

/** Alternate horizontal VLA logo (full-colour artwork). */
export function VlaLogo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logoAlt}
      alt="Visionnaire Leadership Academy"
      width={1920}
      height={673}
      className={`inline-block w-auto object-contain object-left ${className}`}
    />
  );
}

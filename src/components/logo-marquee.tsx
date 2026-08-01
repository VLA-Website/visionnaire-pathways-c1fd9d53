import { assets } from "@/lib/assets";

const LOGOS = [
  { src: assets.clients.skld, alt: "SKLD" },
  { src: assets.clients.l2n, alt: "L2N" },
  { src: assets.clients.devin, alt: "Devin" },
  { src: assets.clients.bli, alt: "BLI" },
  { src: assets.clients.verrify, alt: "Verrify" },
];

export function LogoMarquee() {
  const loop = [...LOGOS, ...LOGOS, ...LOGOS, ...LOGOS];
  return (
    <div
      className="relative mt-10 overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0, #000 8%, #000 92%, transparent 100%)",
      }}
    >
      <div className="flex w-max animate-marquee items-center gap-16 md:gap-24">
        {loop.map((logo, i) => (
          <img
            key={i}
            src={logo.src}
            alt={logo.alt}
            loading="lazy"
            className="h-12 w-auto shrink-0 opacity-70 brightness-0 invert transition-opacity duration-200 hover:opacity-100 md:h-14"
          />
        ))}
      </div>
    </div>
  );
}
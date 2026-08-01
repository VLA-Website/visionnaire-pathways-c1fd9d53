const skld = "/img/clients/skld.png";
const l2n = "/img/clients/l2n.png";
const devin = "/img/clients/devin.png";
const bli = "/img/clients/bli.png";
const verrify = "/img/clients/verrify.png";

const LOGOS = [
  { src: skld, alt: "SKLD" },
  { src: l2n, alt: "L2N" },
  { src: devin, alt: "Devin" },
  { src: bli, alt: "BLI" },
  { src: verrify, alt: "Verrify" },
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
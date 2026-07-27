import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Quote } from "lucide-react";

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};

export function Testimonials({ items }: { items: Testimonial[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "start", dragFree: false },
    [Autoplay({ delay: 5000, stopOnMouseEnter: true, stopOnInteraction: false })],
  );
  const [selected, setSelected] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    setCount(emblaApi.scrollSnapList().length);
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
  }, [emblaApi]);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex touch-pan-y">
          {items.map((t, i) => (
            <div
              key={i}
              className="min-w-0 flex-[0_0_100%] pr-6 md:pr-10"
            >
              <figure className="relative border border-[color:var(--line-dark)] bg-[color:var(--charcoal-raised)] p-8 md:p-14">
                <Quote
                  aria-hidden
                  className="absolute left-8 top-8 md:left-10 md:top-10 text-[color:var(--gold)]"
                  size={28}
                  strokeWidth={1.5}
                />
                <blockquote className="mt-10 md:mt-6 md:pl-16 font-display text-[22px] leading-[1.35] text-white md:text-[34px] md:leading-[1.25]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-10 md:pl-16 border-t border-[color:var(--line-dark)] pt-6">
                  <div className="font-display text-[18px] font-semibold text-white md:text-[20px]">
                    {t.name}
                  </div>
                  <div className="mt-1 text-[13px] uppercase tracking-[0.14em] text-[color:var(--gold)]">
                    {t.title}
                  </div>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex items-center gap-3">
        {Array.from({ length: count }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => scrollTo(i)}
            aria-label={`Go to testimonial ${i + 1}`}
            className={`h-[2px] transition-all duration-300 ${
              selected === i
                ? "w-10 bg-[color:var(--gold)]"
                : "w-6 bg-[color:var(--line-dark)] hover:bg-white/40"
            }`}
          />
        ))}
        <span className="ml-4 font-mono text-[12px] text-[color:var(--text-faint)]">
          {String(selected + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
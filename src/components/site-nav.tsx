import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/offerings", label: "Offerings" },
  { to: "/team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b border-[color:var(--line)] bg-white transition-[padding] duration-200 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 md:px-12">
        <Link to="/" className="flex items-center" aria-label="Visionnaire Leadership Academy — home">
          <span className="font-display text-[18px] leading-none text-[color:var(--charcoal)]">
            Visionnaire Leadership Academy
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="group relative text-[15px] text-[color:var(--charcoal)] transition-colors"
            >
              {({ isActive }) => (
                <span className="inline-block pb-1">
                  {l.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0 block h-px bg-[color:var(--gold)] transition-transform duration-200 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              )}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-2 inline-flex items-center justify-center bg-[color:var(--gold)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)] transition-colors duration-200 hover:bg-[color:var(--charcoal)] hover:text-[color:var(--gold)]"
          >
            Book a discovery call
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-[color:var(--charcoal)] lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[color:var(--charcoal)] px-6 py-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-[18px]">Visionnaire Leadership Academy</span>
            <button
              type="button"
              className="p-2"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <nav className="mt-16 flex flex-1 flex-col gap-8" aria-label="Mobile primary">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="font-display text-[32px] leading-none text-white"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex w-fit items-center justify-center bg-[color:var(--gold)] px-7 py-[14px] text-[15px] font-semibold text-[color:var(--charcoal)]"
            >
              Book a discovery call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
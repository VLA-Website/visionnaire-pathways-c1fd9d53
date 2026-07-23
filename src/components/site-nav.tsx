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
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-[color:var(--line-dark)] bg-[color:var(--vla-black)]/95 py-4 backdrop-blur"
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 md:px-12">
        {/* PLACEHOLDER: replace with vla_logo_white.svg once uploaded */}
        <Link to="/" className="flex items-center gap-1" aria-label="Visionnaire Leadership Academy — home">
          <span className="font-display text-[18px] leading-none text-white">Visionnaire</span>
          <span className="h-[6px] w-[6px] bg-[color:var(--gold)]" aria-hidden />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className="group relative text-[13px] text-[color:var(--text-dim)] transition-colors hover:text-white"
            >
              {({ isActive }) => (
                <span className="inline-block pb-1">
                  {l.label}
                  <span
                    className={`absolute left-0 right-0 -bottom-0 block h-px bg-[color:var(--gold)] transition-transform duration-200 origin-left ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </span>
              )}
            </Link>
          ))}
          <Link
            to="/contact"
            className="ml-2 inline-flex items-center justify-center gap-2 border border-white/70 px-5 py-[10px] text-[13px] font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[color:var(--charcoal)]"
          >
            Book a discovery call <span aria-hidden>↗</span>
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex items-center justify-center p-2 text-white lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex flex-col bg-[color:var(--vla-black)] px-6 py-6 text-white lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-display text-[18px]">Visionnaire<span className="text-[color:var(--gold)]">.</span></span>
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
                className="font-display text-[44px] leading-none text-white"
              >
                {l.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 inline-flex w-fit items-center justify-center gap-2 bg-white px-7 py-[14px] text-[15px] font-medium text-[color:var(--charcoal)]"
            >
              Book a discovery call <span aria-hidden>↗</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
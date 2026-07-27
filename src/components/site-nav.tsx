import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import logoHorizontal from "../assets/vla-logo-horizontal-white.png.asset.json";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/offerings", label: "Offerings" },
  { to: "/contact", label: "Contact" },
] as const;

const mobileLinks = [
  { to: "/about", label: "About" },
  { to: "/offerings", label: "Offerings", expandable: true },
  { to: "/about", hash: "team", label: "Team" },
  { to: "/contact", label: "Contact" },
] as const;

const offeringSubLinks = [
  { hash: "transition-leadership-advisory", label: "Transition Leadership Advisory" },
  { hash: "leadership-capability-development", label: "Leadership Capability Development" },
  { hash: "strategic-leadership-culture-transformation", label: "Strategic Leadership & Culture Transformation" },
  { hash: "embedded-leadership-advisory-retainer", label: "Embedded Leadership Advisory Retainer" },
] as const;

export function SiteNav() {
  const [open, setOpen] = useState(false);
  const [offeringsOpen, setOfferingsOpen] = useState(false);
  const openBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const { location } = useRouterState();

  // Lock body scroll while open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Focus management + Esc + focus trap
  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && overlayRef.current) {
        const focusables = overlayRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // Return focus to hamburger on close
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) {
      openBtnRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  const handleNavigate = () => {
    setOpen(false);
    setOfferingsOpen(false);
  };

  const isActive = (to: string, hash?: string) => {
    if (hash) return location.pathname === to && location.hash === hash;
    return to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[color:var(--line-dark)] bg-[color:var(--vla-black)]/95 py-4 backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 md:px-12">
        <Link to="/" className="flex items-center" aria-label="Visionnaire Leadership Academy — home">
          <img src={logoHorizontal.url} alt="Visionnaire Leadership Academy" className="h-12 w-auto md:h-14" />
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
          ref={openBtnRef}
          type="button"
          className="inline-flex items-center justify-center p-2 text-white lg:hidden"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-nav-overlay"
          onClick={() => setOpen(true)}
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {open && typeof document !== "undefined" && createPortal(
        <div
          id="mobile-nav-overlay"
          ref={overlayRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-[#0E0E0E] text-white motion-safe:animate-[fade-in_250ms_ease-out] lg:hidden"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-[color:var(--line-dark)] px-6 py-4 md:px-12">
            <Link
              to="/"
              onClick={handleNavigate}
              aria-label="Visionnaire Leadership Academy — home"
              className="flex items-center"
            >
              <img src={logoHorizontal.url} alt="Visionnaire Leadership Academy" className="h-12 w-auto md:h-14" />
            </Link>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-8 w-8 items-center justify-center bg-[color:var(--gold)] text-[color:var(--charcoal)] transition-colors hover:bg-[color:var(--gold-chrome)]"
            >
              <X className="h-4 w-4" strokeWidth={2.5} />
            </button>
          </div>

          {/* Links */}
          <nav className="flex flex-1 flex-col px-6 pb-8 pt-2 md:px-12" aria-label="Mobile primary">
            <ul className="flex flex-col">
              {mobileLinks.map((l) => {
                const active = isActive(l.to, "hash" in l ? l.hash : undefined);
                if ("expandable" in l && l.expandable) {
                  return (
                    <li key={l.label} className="border-b border-[color:var(--line-dark)]">
                      <div className="flex items-center justify-between">
                        <Link
                          to={l.to}
                          onClick={handleNavigate}
                          className={`flex-1 py-5 font-display text-[26px] leading-none md:text-[30px] ${
                            active ? "text-[color:var(--gold)]" : "text-white"
                          }`}
                        >
                          {l.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setOfferingsOpen((v) => !v)}
                          aria-expanded={offeringsOpen}
                          aria-controls="mobile-offerings-sub"
                          aria-label={offeringsOpen ? "Collapse offerings" : "Expand offerings"}
                          className="ml-2 inline-flex h-11 w-11 items-center justify-center text-white"
                        >
                          <ChevronDown
                            className={`h-5 w-5 transition-transform duration-200 ${
                              offeringsOpen ? "rotate-180" : ""
                            } motion-reduce:transition-none`}
                          />
                        </button>
                      </div>
                      <div
                        id="mobile-offerings-sub"
                        className={`grid overflow-hidden transition-[grid-template-rows] duration-[250ms] ease-out motion-reduce:transition-none ${
                          offeringsOpen ? "grid-rows-[1fr] pb-4" : "grid-rows-[0fr]"
                        }`}
                      >
                        <ul className="min-h-0 flex-col space-y-3 pl-1">
                          {offeringSubLinks.map((s) => (
                            <li key={s.hash}>
                              <Link
                                to="/offerings"
                                hash={s.hash}
                                onClick={handleNavigate}
                                className="block py-1 text-[14px] text-[color:var(--text-dim)] transition-colors hover:text-[color:var(--gold)] active:text-[color:var(--gold)]"
                              >
                                {s.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  );
                }
                const linkProps = "hash" in l && l.hash ? { to: l.to, hash: l.hash } : { to: l.to };
                return (
                  <li key={l.label} className="border-b border-[color:var(--line-dark)]">
                    <Link
                      {...linkProps}
                      onClick={handleNavigate}
                      className={`block py-5 font-display text-[26px] leading-none md:text-[30px] ${
                        active ? "text-[color:var(--gold)]" : "text-white"
                      }`}
                    >
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <Link
              to="/contact"
              onClick={handleNavigate}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 bg-[color:var(--gold)] px-7 py-[16px] text-[15px] font-medium text-[color:var(--charcoal)] transition-colors hover:bg-[color:var(--gold-chrome)]"
            >
              Book a discovery call <span aria-hidden>↗</span>
            </Link>

            {/* Footer */}
            <div className="mt-auto border-t border-[color:var(--line-dark)] pt-8">
              <ul className="space-y-2 text-[13px] text-[color:var(--text-faint)]">
                <li>
                  <a href="mailto:info@thevisionnaires.org" className="hover:text-white">
                    info@thevisionnaires.org
                  </a>
                </li>
                <li>
                  <a href="tel:+2349077065722" className="hover:text-white">
                    +234 907 706 5722
                  </a>
                </li>
              </ul>
              <ul className="mt-4 flex gap-6 text-[13px]">
                <li>
                  <a
                    href="https://linkedin.com/company/visionnairela"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white underline-offset-4 hover:text-[color:var(--gold)] hover:underline decoration-[color:var(--gold)]"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com/visionnaire.la"
                    target="_blank"
                    rel="noreferrer"
                    className="text-white underline-offset-4 hover:text-[color:var(--gold)] hover:underline decoration-[color:var(--gold)]"
                  >
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>,
        document.body
      )}
    </header>
  );
}
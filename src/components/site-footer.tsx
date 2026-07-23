import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="bg-[color:var(--charcoal)] text-white">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-20 md:grid-cols-12 md:px-12">
        <div className="md:col-span-5">
          <div className="font-display text-[22px] leading-none">Visionnaire Leadership Academy</div>
          <p className="mt-6 max-w-[420px] text-[15px] leading-[1.7] text-[color:var(--text-muted-dark)]">
            A leadership advisory and formation firm that builds leadership capacity by working on
            the system before the individual.
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[color:var(--gold)]">
            Navigate
          </div>
          <ul className="space-y-3 text-[15px]">
            {[
              { to: "/", label: "Home" },
              { to: "/about", label: "About" },
              { to: "/offerings", label: "Offerings" },
              { to: "/team", label: "Team" },
              { to: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="text-white/90 hover:text-[color:var(--gold)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[color:var(--gold)]">
            Contact
          </div>
          <ul className="space-y-3 text-[15px]">
            <li>
              <a href="mailto:info@thevisionnaires.org" className="text-white/90 hover:text-[color:var(--gold)]">
                info@thevisionnaires.org
              </a>
            </li>
            <li>
              <a href="tel:+2349077065722" className="text-white/90 hover:text-[color:var(--gold)]">
                +234 907 706 5722
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <div className="mb-5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[color:var(--gold)]">
            Social
          </div>
          <ul className="space-y-3 text-[15px]">
            <li>
              <a
                href="https://instagram.com/visionnaire.la"
                target="_blank"
                rel="noreferrer"
                className="text-white/90 hover:text-[color:var(--gold)]"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://linkedin.com/company/visionnairela"
                target="_blank"
                rel="noreferrer"
                className="text-white/90 hover:text-[color:var(--gold)]"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[color:var(--line-dark)]">
        <div className="mx-auto max-w-[1200px] px-6 py-6 text-[13px] text-[color:var(--text-muted-dark)] md:px-12">
          © 2026 Visionnaire Leadership Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
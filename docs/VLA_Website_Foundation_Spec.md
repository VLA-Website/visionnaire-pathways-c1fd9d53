# VLA Website — Foundation & Design System Spec (v2, dark)

_Source of truth for the Visionnaire Leadership Academy website. Paste this into Lovable's Knowledge Base so every page prompt inherits it. This v2 replaces the earlier light-themed spec. Last updated: July 2026._

---

## 0. What this is

This document defines the brand, design system, voice, and structure for the VLA website. It is the reference every page is built against. When a page prompt and this document disagree, this document wins.

**Build target:** Lovable (React + Vite + Tailwind + shadcn/ui). One global set of design tokens, applied everywhere, so pages stay consistent.

**The look in one sentence:** a dark, editorial, premium leadership-consulting site — near-black canvas, enormous Bricolage Grotesque headlines, blueprint grid lines, one gold-chrome sculptural object, and gold used as a whisper. Reference feel: Axium (dark, asymmetric, monochrome-luxury) crossed with Korn Ferry (editorial, imagery, proof).

---

## 1. Brand in one line

Visionnaire Leadership Academy is a leadership advisory and formation firm that designs the leadership system before forming the leaders within it.

**Audience:** senior B2B buyers — CEOs, CHROs, boards, private-equity operating partners, institutions. They hire judgment, not a course.

**Feeling the site must create:** premium, senior, restrained, evidence-led. A firm boards retain, not a training vendor or an academy.

---

## 2. Design principles

1. **Dark-dominant.** Near-black and charcoal are the base of the whole site. White and bone are _relief_ — used once or twice for contrast, not as the default.
2. **Restraint is the luxury.** Gold `#FFCC00` is a whisper: a dot, a hairline, an active tick, a stat number, a hover state, the object's inner ring. Never a gold tile or gold flood. If a screen looks gold, it is wrong. The premium feel comes from monochrome discipline.
3. **Type carries the brand.** Bricolage Grotesque set enormous and asymmetric is the hero of every page. Scale contrast (huge headline vs. small label) does the visual work.
4. **Blueprint structure.** Thin vertical grid lines, hairline borders, and precise alignment give the "engineered" premium feel. Flat and sharp — no drop shadows everywhere, no gradients bleeding across sections, no glossy gold.
5. **Asymmetry over centered blocks.** Left-align, offset, and overlap. Never a page of identical centered text blocks — that is what made v1 generic.
6. **Imagery is required.** Abstract gold-chrome renders for hero/statement moments; real photography for team and proof. No section should be pure text where an image belongs.
7. **The crest stays small.** The gilded heraldic logo is heritage, shown small and clean. Never blown up as a giant gold hero graphic.

---

## 3. Color tokens

**Darks (base):**
| Token | Hex | Role |
|---|---|---|
| `--black` | `#0E0E0E` | Hero and the darkest sections. |
| `--charcoal` | `#1F2020` | Primary brand dark. Default section background. |
| `--charcoal-deep` | `#141515` | Statement bands and alternate dark sections. |
| `--charcoal-raised` | `#262726` | Raised cards / bento tiles on dark. |

**Accent:**
| Token | Hex | Role |
|---|---|---|
| `--gold` | `#FFCC00` | The single accent. Dots, hairlines, active indicators, stat numbers, hovers, object inner ring. Sparing. |
| `--gold-chrome` | `#C9A227` | Muted metallic gold for the hero object's outer rings and any "chrome" rendering. |

**Lights (relief):**
| Token | Hex | Role |
|---|---|---|
| `--white` | `#FFFFFF` | Text on dark; primary button fill on dark; relief section background. |
| `--bone` | `#F7F6F2` | Off-white relief section background. |
| `--line-dark` | `rgba(255,255,255,0.10)` | Hairlines and grid lines on dark. |
| `--line` | `#E4E3DE` | Hairlines on light relief sections. |
| `--text-dim` | `rgba(255,255,255,0.62)` | Secondary text on dark. |
| `--text-faint` | `rgba(255,255,255,0.40)` | Labels, captions, "scroll down" on dark. |
| `--text-muted` | `#5C5C5A` | Secondary text on light relief. |
| `--gold-ink` | `#7A6100` | Gold-toned text ONLY on white (passes contrast). Never use `#FFCC00` as text on white. |

**Accessibility:** text on a gold fill is always charcoal/black, never white. Gold is a background/accent, not a text color on dark or white.

---

## 4. Typography

**Fonts (Google Fonts):** Bricolage Grotesque (display headlines), Geist (body, UI, labels, buttons), Geist Mono (optional — small technical labels, stat units, eyebrows).

- **Bricolage Grotesque** — headlines only, set large and tight. Weights 600–800. Letter-spacing −0.02em on big sizes, line-height 0.92–1.05. This is the character of the brand.
- **Geist** — everything else. Weights 400/500/600. Body 17px/1.7.
- **Eyebrows/labels** — Geist or Geist Mono, 11–13px, uppercase, letter-spacing 0.14–0.16em, often gold or faint.

**Type scale (desktop; scale down ~40% on mobile):**
| Element | Font | Size / line-height | Weight |
|---|---|---|---|
| Hero H1 | Bricolage Grotesque | 88–120px / 0.92 | 700 |
| Section H2 | Bricolage Grotesque | 44–56px / 1.0 | 700 |
| Big stat number | Bricolage Grotesque | 48–72px / 1.0 | 700 |
| H3 | Bricolage Grotesque | 20–24px / 1.15 | 600 |
| Eyebrow/label | Geist / Geist Mono | 12px, uppercase, 0.15em | 500–600 |
| Lead paragraph | Geist | 19px / 1.6 | 400 |
| Body | Geist | 17px / 1.7 | 400 |
| Caption | Geist | 13px / 1.5 | 400–500 |

Sentence case everywhere except small eyebrow labels (uppercase).

---

## 5. Logo usage

Assets in the Global VLA folder: `vla_logo` / `vla_logo_alt` (+ `_black` / `_white`), `vla_submark` (crest only).

- **Nav (dark):** the white horizontal logo, small (~34px tall) — or a simple "Visionnaire." wordmark with a gold dot.
- **Footer:** white logo on charcoal.
- **Favicon / small marks:** the submark.
- **Never** enlarge the gilded crest as a hero background; never recolor the gold; never add glow/shadow.

---

## 6. Layout & components

- **Container:** max-width ~1240px, 24px gutters mobile / 48px desktop. Prose measure ~640px.
- **Section rhythm:** ~120–140px vertical padding desktop, ~72px mobile. Space is the point.
- **Blueprint grid lines:** thin vertical `--line-dark` rules dividing hero and key sections into 4 columns. A signature texture — use on the hero and at least one other section.
- **Corners:** fully square. `border-radius: 0` on all buttons, cards, inputs, images. No rounded corners, no pills, anywhere.
- **Borders:** 1px hairlines (`--line-dark` on dark, `--line` on light) are the primary way to separate content — not shadows.
- **Bento grids:** offerings and stats use asymmetric grids — different tile sizes, some carrying imagery, at most one gold-accented tile, a wide tile spanning the row. Never a uniform 2×2 of identical cards.
- **Side labels:** rotated social labels (LinkedIn, Instagram) on the hero's left edge, faint.
- **Stat callouts:** big Bricolage numbers with a small Geist label; gold optional on the number.

**Buttons (square, Geist 600):**

- _Primary on dark:_ white fill, charcoal text. Hover: gold fill, charcoal text. Include a trailing ↗ on CTAs.
- _Secondary on dark:_ transparent, 1px `--line-dark`/white border, white text.
- _Primary on light relief:_ charcoal fill, white text. Hover: gold fill, charcoal text.
- One primary button per view.

**Motion:** calm. 200–300ms ease-out fades/reveals on scroll; subtle underline and border transitions; optional slow drift/rotation on the hero object. No bounce, parallax, or flashy effects.

---

## 7. Imagery system

- **Hero & statement moments:** abstract gold-chrome sculptural object built from the crest's target/shield motif. Ship now as a refined SVG/vector; upgrade later to a produced 3D chrome render. This is the "abstract" half of the mix.
- **Team & proof:** real photography (Israel, the team, VLC conference). Duotone or desaturated toward charcoal for consistency, framed square.
- **Client logos:** monochrome (white at ~45% opacity on dark), even sizing, in a single row strip.
- Until real assets exist, use clearly-labelled placeholders — never leave a bare text section where an image belongs.

---

## 8. Voice & copy guardrails (non-negotiable)

**Two load-bearing lines — verbatim, never paraphrased:**

- "The individual has changed; the system has not. The system usually wins."
- "Forming people inside a system that contradicts the formation is how organizations end up with well-trained leaders and unchanged results."

**Sequence always: the system before the training, then formation of the leaders within it.** Never reverse it or describe formation without the system layer. Do not use "systems before individuals" — it implies people come second; the system is designed _for_ the individual. Frame it as sequence of work ("systems before training"), not priority of people.

**Locked hero headline:** "Design the system. Form the leader." (Two-part, splits across the hero layout. The full positioning line — "Formation begins with the system, not the individual." — appears in the statement band directly below.)

**Never use:**

- "Only 10% of training transfers to the job." (Fabricated / discredited.)
- Any "first 100 days" promise on transition work.

**Also:** no regional qualifiers; no jargon labels for clients ("B2B"/"B2G") in visible copy; no hype words ("revolutionary", "unlock", "empower", "world-class"); no exclamation marks; em dashes minimal (prefer colons/semicolons); sentence case for headings and buttons.

---

## 9. Sitemap (first release)

1. **Home** — Axium-style dark hero; statement band; **client-logos strip**; offerings bento (4); methodology; evidence/stats; who-we-work-with (light relief); closing CTA.
2. **About** — the formation-problem argument in full; methodology; how we engage; who we work with.
3. **Offerings** — the four public engagement types (detail below).
4. **Team** — the six leaders, with real photography.
5. **Contact** — discovery-call framing + form, email, scheduling link.

Global nav (dark, sticky): Home · About · Offerings · Team · Contact + a "Book a discovery call ↗" button. Footer: charcoal, white logo, one-line descriptor, nav, contact, social.

---

## 10. Client logos strip (new section)

A single-row "trusted by" / "selected clients" strip near the top of the homepage (right under the hero or the statement band). Monochrome logos, evenly sized, ~45% white opacity on dark, brightening to full on hover. Eyebrow label above: "Trusted by leaders across" or "Selected engagements". Use placeholder logo blocks until real client logos are supplied. If named clients can't be shown for confidentiality, fall back to sector labels (Financial services · Private equity · Public sector · Development) rather than fake logos.

---

## 11. Contact details

- Email: info@thevisionnaires.org · Phone/WhatsApp: +234 907 706 5722
- Instagram: @visionnaire.la · LinkedIn: /company/visionnairela · Website: thevisionnaires.org

---

## 12. Public offering framing (the four)

1. **Transition Leadership Advisory** — leadership advisory during ownership/structural change (acquisitions, mergers, integration). Commits to what VLA controls (roles/reporting/decision rights, a retention risk map, a documented transition plan); measures honestly (key-talent retention, decision speed). No "first 100 days" promise.
2. **Leadership Capability Development** — structured development inside the organization, anchored by the Visionnaire Leadership Immersion. Session areas: Executive Presence; Accountability & Ownership Culture; Communication Mastery; Time, Energy & Priority Management; People Coaching & Development.
3. **Strategic Leadership & Culture Transformation** — org-wide, multi-month/year mandate combining training, assessment, coaching, culture measurement under one governed programme with PMO rigour and board-reportable outcomes.
4. **Embedded Leadership Advisory Retainer** — standing retained advisory relationship for a CEO/CHRO/board; proximity and counsel. Typically a second engagement after a first project proves delivery.

Methodology pillars: systems before training; formation over instruction; named, structured frameworks; pattern recognition as a leadership skill; rigour and accountability. Evidence base (proof moment): Beer, Finnström & Schrader (Harvard, fallacy of programmatic change); Rouiller & Goldstein (transfer climate = 54% of variance in transfer); Blume et al. (meta-analysis of 89 studies). Never pair this with the discredited "10%" claim.

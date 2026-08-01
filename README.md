# VLA Website

Build the foundation and homepage for a premium B2B leadership-consulting website: Visionnaire Leadership Academy (VLA). Follow the Knowledge Base design spec exactly. Set up the global design system first, then a shared nav and footer, then the homepage. This is a marketing site (React + Vite + Tailwind + shadcn/ui) — no backend or auth yet.

Design system (apply globally)

Fonts (Google Fonts): "Gloock" for display headings only; "Montserrat" (weights 400/500/600) for everything else.

Color tokens (Tailwind theme + CSS variables):

charcoal 
#1F2020 (primary dark / primary text)
black 
#000000
white 
#FFFFFF
gold 
#FFCC00 (single accent — use sparingly)
bone 
#F7F6F2 (alt light section background)
line 
#E4E3DE (hairline borders on light)
line-dark rgba(255,255,255,0.14) (hairline borders on charcoal)
text-muted 
#5C5C5A (secondary text on light)
text-muted-dark rgba(255,255,255,0.72) (secondary text on charcoal)
gold-ink 
#7A6100 (only for gold-toned text on white)

Hard design rules:

CHARCOAL AND WHITE do ~95% of the work. Gold is an accent only: thin rules, small marks, underlines, hover states, and exactly one primary button per screen. If a screen looks gold, it is wrong.
Text on a gold fill is always charcoal or black, never white. Never use pure 
#FFCC00 as text on white.
Corners are fully square: border-radius: 0 on all buttons, cards, inputs, images. No rounded corners, no pills, anywhere.
Flat and sharp: separate content with 1px hairline borders, not drop shadows. No gradients, no glossy effects.
Generous whitespace. Sections have ~120px vertical padding on desktop, ~72px on mobile. Prose max-width ~680px. Page container max-width ~1200px.
Motion is calm: 200–300ms ease-out fades/reveals on scroll, subtle underline/border transitions. No bounce, parallax, or flashy effects.

Typography scale (desktop; scale down ~35% on mobile):

Hero H1: Gloock, 68px, line-height 1.05, weight 400
Section H2: Gloock, 44px, line-height 1.1, weight 400
H3: Montserrat, 23px, weight 600
Eyebrow/label: Montserrat, 13px, uppercase, letter-spacing 0.12em, weight 600
Lead paragraph: Montserrat, 20px, line-height 1.6
Body: Montserrat, 17px, line-height 1.7
Caption: Montserrat, 14px Gloock is never used below 28px and never bold (it has one weight). Sentence case everywhere except small eyebrow labels.

Buttons:

Primary: gold 
#FFCC00 fill, charcoal text, square, padding 14px 28px, Montserrat 600. Hover: charcoal fill with gold text. Use only one per view.
Secondary: transparent, 1px charcoal border, charcoal text (on charcoal backgrounds: 1px line-dark border, white text).
Text link: charcoal with a gold underline that animates in on hover.
Global navigation (sticky, on every page)

Left: VLA logo (I will upload the file — use the horizontal black logo on light backgrounds, small, ~38px tall; leave a text placeholder "Visionnaire Leadership Academy" until uploaded). Right: nav links — Home, About, Offerings, Team, Contact — Montserrat 15px, charcoal, with a thin gold underline indicator on the active/hover item. Far right: a primary gold "Book a discovery call" button. Background white with a 1px bottom hairline (line); condense slightly and keep the hairline on scroll. Mobile: hamburger to a full-screen charcoal overlay menu with white links.

Global footer (charcoal background, on every page)

Charcoal 
#1F2020, white text. Left: white VLA logo (placeholder text until uploaded) + the one-line descriptor "A leadership advisory and formation firm that builds leadership capacity by working on the system before the individual." Columns: nav links; contact (info@thevisionnaires.org · +234 907 706 5722); social (Instagram @visionnaire.la, LinkedIn /company/visionnairela). Thin gold hairline separating a bottom row: "© 2026 Visionnaire Leadership Academy. All rights reserved." Hairlines use line-dark.

Homepage sections (in order)
1. Hero (white background)
Eyebrow (gold): "Leadership advisory & formation firm"
H1 (Gloock): "Formation begins with the system, not the individual."
Lead paragraph: "Visionnaire Leadership Academy works with corporations, boards, investors, and institutions to build the leadership capacity organizations need to perform under pressure, navigate change, and compete at scale."
Buttons: primary "Book a discovery call"; secondary "Explore our offerings".
Keep it spacious and text-forward. Optional: a single thin gold vertical rule or small square gold mark as the only ornament. Do NOT place the gilded crest as a large background graphic.
2. The formation problem (charcoal background — the emphasis moment, white text)

Section eyebrow (gold): "Why sequence matters" Three short stacked paragraphs, generous spacing, prose measure:

"Conventional leadership development treats an organization as a collection of individuals: train enough of them well enough, and performance follows. It seldom does."
"Leaders return from formation into the same decision rights, the same incentives, and the same unspoken rules about who carries risk. The individual has changed; the system has not. The system usually wins."
"So we begin with the leadership system itself: how decisions get made, where accountability sits, and what the structure quietly rewards. Forming people inside a system that contradicts the formation is how organizations end up with well-trained leaders and unchanged results." Set the sentences "The individual has changed; the system has not. The system usually wins." as a larger Gloock pull-quote for emphasis (these words are exact — do not alter them).
3. Offerings overview (bone background)

Section eyebrow (gold): "How we engage" · H2 (Gloock): "Four ways we work" A 2×2 grid of four flat cards (white fill, 1px line border, square, 32px padding, gold top-rule appears on hover). Each card: H3 title, one-line description, and a "Learn more →" text link (gold underline on hover). Cards:

Transition Leadership Advisory — "Steadying the leadership team through acquisitions, mergers, and post-deal integration, when the instability window opens."
Leadership Capability Development — "Structured development inside the organization, anchored by the Visionnaire Leadership Immersion."
Strategic Leadership & Culture Transformation — "Organization-wide leadership and culture change, run as one governed, measured mandate."
Embedded Leadership Advisory Retainer — "A standing strategic partner to a CEO, CHRO, or board — counsel close enough to be useful the moment a decision surfaces."
4. Methodology snapshot (white background)

Section eyebrow (gold): "Our methodology" · H2 (Gloock): "Structure shapes behaviour. Behaviour follows identity." Five compact items in a row (stack on mobile), each a short label + one line, separated by hairlines or thin gold ticks:

Systems before individuals — "We diagnose the leadership architecture before designing any intervention for the people inside it."
Formation over instruction — "We do not lecture people into change; we work with them until they become leaders."
Named, structured frameworks — "Every engagement runs on a documented method, not personality-led facilitation."
Pattern recognition — "We build the capacity to see patterns in an organization, a team, and oneself, then act on them."
Rigour and accountability — "Interventions built to be measured, evaluated, and iterated, not experienced once and forgotten."
5. Evidence strip (charcoal background, white text, restrained)

Section eyebrow (gold): "Evidence-led" One line of copy: "Our core argument is not opinion. It is supported by research on why leadership training fails when the system is left untouched, and quantified: learning and organizational transfer climate together account for 54% of the variance in whether training changes behaviour." Three small attributions in a hairline-separated row: "Beer, Finnström & Schrader — Harvard" · "Rouiller & Goldstein, 1993" · "Blume et al. — meta-analysis of 89 studies". Keep it understated and academic, not flashy.

6. Who we work with (bone background)

H2 (Gloock): "Who we work with" Lead: "We work with organizations that treat leadership as a strategic lever for performance, retention, and value creation rather than a compliance line item." Four quiet labels in a row (hairline dividers, no icons): Corporations · Boards · Investors · Institutions. Below, one line: "What unites them is a conviction we share: leadership is the decisive variable in whether an organization delivers on what it exists to do."

7. Closing CTA (charcoal background, white text)

H2 (Gloock): "Start with a conversation, not a pitch." One line: "Every engagement begins with a diagnostic conversation. Tell us the leadership challenge you are facing." Primary gold button "Book a discovery call".

Copy guardrails (must hold)
Use these two sentences verbatim wherever they appear; never paraphrase: "The individual has changed; the system has not. The system usually wins." and "Forming people inside a system that contradicts the formation is how organizations end up with well-trained leaders and unchanged results."
Never add regional qualifiers. Never use the words "B2B", "revolutionary", "unlock", "empower", "world-class". No exclamation marks. Keep em dashes minimal.
Sentence case for all headings and buttons.

Build it responsive and accessible (semantic landmarks, sufficient contrast, keyboard-navigable nav). Deliver the homepage plus the shared nav and footer; leave About, Offerings, Team, and Contact as empty routed pages for now.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/35391548-2e26-41fe-95e6-8aefa20fff67).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

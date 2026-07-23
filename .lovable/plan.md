
## Audit findings vs. VLA Foundation Spec

**Already correct**
- Color tokens, Gloock + Montserrat wiring, `--radius: 0`, hairline utilities.
- Verbatim load-bearing quotes present; sequence "system → individual" preserved.
- Section rhythm 72/120px, hero H1 68px, section H2 44px, eyebrows 13px / 0.12em uppercase.
- Nav labels (Home · About · Offerings · Team · Contact) + gold "Book a discovery call".
- Four offerings, 5 methodology items, evidence attributions, four audience labels.
- No forbidden claims ("10%", "first 100 days"), no regional qualifiers, no jargon labels.

**Gaps to fix**

1. **Methodology "gold ticks" missing.** The user brief explicitly asked for gold ticks on the 5 items; the current card uses a small gold rule. Replace with a gold ✓ mark (inline SVG, `--gold`) above each label.
2. **Offerings hover rule is 1px, spec says 3px.** Change `h-px` → `h-[3px]` on the gold top-rule.
3. **Container gutters.** Spec: 24px mobile / 48px desktop. Currently `px-6` throughout. Change all section containers, nav, and footer to `px-6 md:px-12`.
4. **Footer separator uses gold/40, spec requires `--line-dark`.** Swap the bottom bar border to `border-[color:var(--line-dark)]`. Keep gold reserved for accents.
5. **Closing CTA H2 is 52px (above Gloock H2 range 40–48).** Reduce to `md:text-[48px]`.
6. **Nav CTA padding off-spec** (`px-6 py-3` = 24×12). Change to `px-7 py-[14px]` to match primary button spec (14×28). Same for the mobile-menu CTA.
7. **Nav & footer CTA target.** Point "Book a discovery call" to `/contact` (spec sitemap has a Contact page) instead of the `#contact` footer anchor; keep the footer's `id="contact"` off since it's not the contact page.
8. **Radius leaks in root fallback components.** `NotFoundComponent` and `ErrorComponent` in `src/routes/__root.tsx` use `rounded-md` and shadcn `bg-primary` classes — violates "border-radius: 0 everywhere" and the neutral palette rule. Rewrite them as flat square buttons using charcoal/gold/hairline tokens, matching site buttons.
9. **Hero side rule alignment.** The 1-col gold vertical rule sits with `hidden md:flex` but the H1 column is `md:col-span-10` (leaving 1 col unused). Keep, but make the rule align to the H1 top (`mt-2 h-24`) so it reads as a small mark, not a decorative bar — consistent with "gold is a scalpel".
10. **Evidence strip pull-paragraph** is set in Gloock 32px, which is fine, but sits at 24px on mobile — bump mobile min to 26px to preserve premium feel (still inside spec).
11. **Body base line-height.** Spec body = 17px/1.7 ✓, but headings inherit `line-height: 1.7` from body. Add `h1..h6 { line-height: 1.1; }` reset in `styles.css` so Gloock lines don't render too airy.
12. **Sentence case check.** All H2s already sentence case ✓ — no change.

**Out of scope for this pass** (spec-aligned but not on homepage): stub pages About/Offerings/Team/Contact remain placeholders; per-route head metadata for stubs; logo asset (still text wordmark since no crest files were uploaded — will keep text placeholder and flag).

## Files to change

- `src/styles.css` — add `h1..h6 { line-height: 1.1; }` reset.
- `src/routes/__root.tsx` — rewrite NotFound + Error components as flat square VLA buttons (charcoal/gold, hairline borders, no radius, no shadcn primary tokens).
- `src/components/site-nav.tsx` — gutters `md:px-12`; CTA padding `px-7 py-[14px]`; CTA `to="/contact"` via `Link` (desktop + mobile).
- `src/components/site-footer.tsx` — gutters `md:px-12`; bottom-bar border `--line-dark`; remove `id="contact"` from the `<footer>`.
- `src/routes/index.tsx` — gutters `md:px-12` on every section; methodology gold-tick SVG; offerings hover rule `h-[3px]`; closing CTA H2 `md:text-[48px]`; hero side rule sized down; evidence mobile size bump; CTAs point to `/contact`.

## Verification

Run typecheck; open `/` in the preview with Playwright at 1280 wide, screenshot each section (hero, formation problem, offerings, methodology with ticks, evidence, who we work with, closing CTA, footer) and confirm: square corners, hairline borders (not shadows), one gold CTA per view, gold used only as accent, quotes verbatim.

## Changes

### 1. Vision & Mission → side-by-side icon cards
In `src/routes/about.tsx`, replace the current two-column hairline layout with two square-cornered cards on `charcoal-raised` with `line-dark` 1px borders, sitting side by side (stack on mobile). Each card gets a Lucide icon at top (gold, ~28px):
- **Vision** — `Eye` icon
- **Mission** — `Target` icon
Card body: gold eyebrow-style icon, Bricolage label, then the existing statement copy (unchanged).

### 2. Remove the /team route and merge team into /about
- Delete `src/routes/team.tsx`.
- Remove the "Team" link from `src/components/site-nav.tsx` (and mobile menu) and any footer reference.
- Add a new **Team** section on `src/routes/about.tsx` placed after Methodology (before "How we engage"), containing:
  - Eyebrow: "The team"
  - H2: "A firm, not a single practice."
  - Subtitle (Geist, text-dim): *"Our diverse team brings together expertise from various backgrounds in global consulting to provide comprehensive and personalized solutions for our clients."*
  - **Direction** subgroup: 2-up grid of Principals (Israel Adeloye — President; **Oghenemaero Oghale** — Vice-President). Name + role only, no bio.
  - **Delivery and development** subgroup: 4-up grid (Oluwatobi Ayodeji, David Bala, Fife Oluwabunmi, Emmanuel Jamaica). Name + role only, no bio.
  - Headshots use **4:5 aspect ratio** (`aspect-[4/5]`), same placeholder style as before (initials, desaturated, `charcoal-raised` with 1px border).

### 3. Cleanup
- Regenerated `src/routeTree.gen.ts` will drop `/team` automatically on next dev run (no manual edit).
- Verify no stale imports/links to `/team` remain in nav, footer, or other routes.

### Files touched
- `src/routes/about.tsx` — Vision/Mission cards + new Team section
- `src/components/site-nav.tsx` — remove Team nav link (desktop + mobile)
- `src/components/site-footer.tsx` — remove Team link if present
- Delete `src/routes/team.tsx`

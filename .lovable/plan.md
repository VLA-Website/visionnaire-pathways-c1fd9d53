Plan: Rename Offerings → Solutions and add testimonial satisfaction line

Goal
1. Replace every user-facing "Offerings" label with "Solutions" (page, nav, footer, links, hero).
2. Change the route URL from `/offerings` to `/solutions`.
3. Add "Client satisfaction is 5 stars" at the bottom of the testimonial section.

Scope of changes

A. Route rename
- Rename `src/routes/offerings.tsx` → `src/routes/solutions.tsx`.
- Update `createFileRoute("/offerings")` to `createFileRoute("/solutions")`.
- Update page `<title>`, `description`, `og:title`, and `og:description` to use "Solutions".
- Update the hero eyebrow from "Offerings" to "Solutions" and the H1 from "Four ways we work" to "Our Solutions".
- Update internal constant/variable names (`OFFERINGS` → `SOLUTIONS`, `Offerings` → `Solutions`) for consistency.
- `src/routeTree.gen.ts` is auto-generated; do not edit it manually. The TanStack Router plugin will regenerate it on the next dev/build run.

B. Navigation & footer
- `src/components/site-nav.tsx`: change desktop link label, mobile link label, and mobile accordion label to "Solutions". Rename internal state variables (`offeringsOpen` → `solutionsOpen`, etc.) and sub-link array (`offeringSubLinks` → `solutionSubLinks`) so the code stays readable. Keep the same four sub-link anchors.
- `src/components/site-footer.tsx`: change footer link label from "Offerings" to "Solutions".

C. Homepage updates
- `src/routes/index.tsx`:
  - Update the secondary hero button text from "Our offerings" to "Our solutions" and its `to` prop to `/solutions`.
  - Update all four bento-card "Learn more" links from `/offerings` to `/solutions`.
  - Update the `import transitionImg from "@/assets/offerings/..."` comment/path only if needed; the asset folder name can stay as-is (it refers to image content, not page naming).
  - Update section comments from "OFFERINGS BENTO" to "SOLUTIONS BENTO" for code clarity.

D. Testimonials component
- `src/components/testimonials.tsx`: add a centered line below the progress dots reading "Client satisfaction is 5 stars", rendered with five gold star icons (e.g. Lucide `Star` filled) and small uppercase eyebrow-style text, matching the existing dark design system.

E. Verification
- Run the dev build/typecheck to confirm the route tree regenerates and no broken imports remain.
- Spot-check the homepage and /solutions route in the preview for correct labels and the new testimonial line.

Out of scope (unless you ask)
- Adding a redirect from the old `/offerings` URL to `/solutions`.
- Renaming the `src/assets/offerings/` image folder.
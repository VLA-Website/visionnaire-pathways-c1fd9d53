# Add ACTD accreditation (quiet proof of rigour)

No redesign: same fonts, colours, spacing and animation style. No badge in the nav bar, pop-ups or a top banner.

## Logo
- Upload the attached ACTD logo to Cloudinary (`vla/actd.png`), the same place as the other site images, and add it to the shared image list.
- One small reusable `ActdMark` piece: logo plus a muted label. Alt text everywhere: "ACTD accreditation badge". The logo is shown slightly muted (lower opacity, partly greyscale) so it reads as quiet proof.

## Placements
1. **Home hero**: under "1,000+ Leaders built", one muted line with a ~20px logo and "ACTD-accredited firm".
2. **Trust strip (home)**: a slim centred row directly above the "Trusted by" marquee: logo plus "Accredited by the American Council of Training and Development". Greyscale/muted, with a subtle fade-in when it scrolls into view. On mobile, the text stacks under the logo. The marquee itself stays unchanged.
3. **Methodology**: the "Rigour and accountability" item (on Home and About) gets the sentence: "Visionnaire Leadership Academy is an ACTD-accredited firm, held to international standards for training and development."
4. **Solutions page header**: one small line under the headline area with the logo and "ACTD-accredited firm". No badges on the individual offering cards.
5. **About page**: a short "Credentials & recognition" block placed next to the Trusted by strip. It has the logo, a heading and this text: "Visionnaire Leadership Academy is accredited at firm level by the American Council of Training and Development (ACTD). The accreditation holds our programmes to international standards for design, delivery and evaluation."
6. **Footer**: a small logo with "Accredited by ACTD" above the copyright line.

## Technical
- `src/components/actd-mark.tsx` (inline and stacked variants). The fade-in uses an IntersectionObserver with an opacity/translate transition that matches the existing easing.
- Edits go in `src/lib/assets.ts`, `src/routes/index.tsx`, `src/routes/about.tsx`, `src/routes/solutions.tsx` and `src/components/site-footer.tsx`.

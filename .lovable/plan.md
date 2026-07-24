## Homepage image updates

**1. Statement band ("Why sequence matters")**
- Upload `user-uploads://DSC07843-2.jpg` via `lovable-assets` → `src/assets/statement-bg.jpg.asset.json` (replace existing pointer so imports keep working).
- In `src/routes/index.tsx` statement section: remove `backdrop-blur-md` from the left overlay. Keep the grayscale background image and the left-to-transparent dark gradient overlay for text contrast.

**2. Hero background**
- Upload `user-uploads://IMG_1478_1.jpg` via `lovable-assets` → `src/assets/hero-bg.jpg.asset.json`.
- In the hero `<section>` of `src/routes/index.tsx`, add a new absolutely-positioned background layer behind everything else: grayscale, very low opacity (~0.08–0.12), `bg-cover bg-center`.
- Keep the existing vertical grid lines, animated `HeroObject` SVG, and mouse-follow radial gradient untouched, layered above the image.

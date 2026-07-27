## Team headshots and new member

1. Download each Cloudinary image and upload as Lovable assets under `src/assets/team/{slug}.jpg.asset.json` (Israel, Oghenemaero, Oluwatobi, David, Fife, Emmanuel, Favour).
2. In `src/routes/about.tsx`:
   - Add `image` field to each `Person` (imported asset URL).
   - Update `Headshot` to render the actual image (`object-cover`, 4:5, grayscale filter to match the desaturated placeholder style) instead of initials; keep border.
   - Add **Favour Waziri — Foundation Manager** to the `TEAM` array (Delivery and development group, making it 5 members). Grid stays `md:grid-cols-4` and wraps to a second row for the 5th; alternatively use `md:grid-cols-5` on desktop. Proposed: keep `md:grid-cols-4` so tiles stay the same size, with Favour wrapping to a new row.

Confirm layout choice or I default to grids-of-4 with wrap.

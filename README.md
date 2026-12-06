# The G.O.A.T Gaming Café — BUILT FOR GREATNESS.

Premium multi-location gaming website for The G.O.A.T Gaming Café, Bengaluru
(Jayanagar + New BEL Road). Next.js 14 + React 18 + TypeScript + Tailwind CSS,
static export (`output: "export"`), CSS/SVG/GSAP-free animation (no 3D, no WebGL).

Cloned from the Classmates Gaming Studio site and fully rethemed: same
animations, features and page patterns (splash intro, experience selector,
hardware showcase, 5-step booking → arcade-ticket player pass → WhatsApp),
new G.O.A.T red/carbon/ivory brand, new 23-route architecture, real venue
photographs supplied by the owner.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export to out/
npm run typecheck  # tsc --noEmit
```

## Publish

- **GitHub Pages (project site):** `GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/goat-gaming-cafe npm run build` — both
  env vars are required: `GITHUB_PAGES` sets basePath/assetPrefix for `_next`
  assets, `NEXT_PUBLIC_BASE_PATH` prefixes `next/image` srcs via the custom
  loader (`src/lib/imageLoader.ts`). A build with only `GITHUB_PAGES=true`
  leaves image srcs unprefixed.
- **Vercel / any static host:** plain `npm run build`, serve `out/`.

## Business configuration

All business facts live in `src/config/business.ts` — branches, phones,
WhatsApp numbers, Google listing, Instagram, advertised specs, reviews, and
the verified/unverified flags. Edit that one file to update rates or details.
Branch choice persists in the visitor's browser (localStorage `goat-branch`).

## Imagery

- `public/images/real/` — 7 REAL venue photographs supplied by the owner
  (WebP, ~1 MB total), captioned on-site as real venue photographs.
- `public/images/sup-*.webp` — 8 generated supplemental product photographs
  (racing wheel, controller, keyboard, mouse, headset, carbon texture, pool,
  snacks; ~2.3 MB), labelled on-site as generated, never as venue photos.
- No remote hotlinks, no stock photos, no text embedded in images.

## What is NOT built (by design)

- No real booking backend / admin dashboard — the site is an enquiry flow
  (WhatsApp deep link + call, per branch). No availability is simulated.
- No Instagram API integration — the official profile is linked; no tokens.
- No prices or cost calculator — no rates are published on the café's
  official website (see VERIFICATION.md). Every rate is an enquiry.
- No game catalogue, tournaments or testimonials — none are confirmed (see
  VERIFICATION.md). Games page is an availability enquiry; events page is an
  honest empty state; reviews are genuine Google quotes from the official site.

## Verification status

See `VERIFICATION.md` — what is verified, what is advertised, and what is
unverified and therefore labelled or hidden on-site.

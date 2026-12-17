# RK Energy Tech India Private Limited — Website

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Three.js / React Three Fiber / Drei · GSAP + ScrollTrigger · Lenis · Lucide.

## Run locally

```bash
npm install
npm run dev          # http://localhost:3000
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build && npm start
```

## Deploy

**Vercel (recommended):** import the repository, keep the defaults, set the environment variables below. Done.

**Any static host (Netlify, S3/CloudFront, cPanel, Cloudflare Pages):**

```bash
STATIC_EXPORT=1 npm run build    # outputs ./out
```

Upload the contents of `out/`. Trailing-slash URLs are used, so each route is a folder with an `index.html`.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production URL, used for canonical links, sitemap and Open Graph (e.g. `https://www.rkenergytech.in`) |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | HTTPS endpoint that accepts JSON `POST`s from the enquiry forms (e.g. Formspree, a CRM webhook, or your own API). Until it is set, forms validate but clearly state that submission is **not yet connected**. Nothing is ever shown as sent when it wasn't. |

## Before launch: required inputs

Everything factual lives in **`src/lib/site.ts`**, **`src/lib/products.ts`** and **`src/lib/content.ts`**.

1. **Brand assets.** Drop these files in and rebuild. The site detects them automatically.
   - `public/images/brand/RK_Mockup_2_HD.webp`: the hero automatically switches from the conceptual 3D scene to the photo, with layered parallax and animated energy lines. Tune the line paths in `HERO_LINES` (`src/components/home/Hero.tsx`) so they follow real cable routes in the photo.
   - `public/images/products/261kwh.webp`, `522kwh.webp`, `5mwh.webp`: product photos extracted from the datasheets. They replace the isometric illustrations everywhere.
   - `public/datasheets/TRUNHEN-261kWh-Datasheet.pdf`, `TRUNHEN-522kWh-Datasheet-EN.pdf`, `TRUNHEN-5MWh-Datasheet-EN.pdf`: download buttons switch from "Request datasheet" to direct downloads, with file size shown.
   - An approved RK logo (replace `src/components/layout/Logo.tsx`, which is a typographic placeholder).
2. **Contact details.** Email, phone, address, CIN, GSTIN and social links in `site.ts`. They are hidden until filled in.
3. **Datasheet verification.** Narrative items marked `verify: true` in `products.ts` (thermal, safety and fire details) show a yellow "Verify against datasheet" tag in `npm run dev`. Check each against the PDF, then set `verify: false` or edit the text. The −30 °C to +55 °C ambient range is applied to all three models and should also be confirmed per model.
4. **Copy approval.** Vision, mission, values and solution text are draft marketing copy.
5. **Legal.** Privacy policy and terms pages are placeholders pending legal review.
6. **Manufacturer relationship.** The datasheets are TRUNHEN-branded. The site makes no OEM, distributor or partner claim. Edit `site.manufacturerNote` only once the relationship is confirmed.

## Architecture notes

- `src/components/three/EcosystemScene.tsx`: the signature interactive ecosystem (procedural low-poly scene, energy pulses along Catmull-Rom curves via instanced meshes, day/night lighting, hotspots). Flow directions and strengths come from `sim.ts`, which also drives the **simulated** metrics. Desktop runs a pinned, scroll-driven sequence through the three modes. Mobile and reduced-motion users get a non-pinned version with tap controls. Browsers without WebGL get an animated SVG schematic.
- Heavy 3D is code-split with `next/dynamic`, mounted only near the viewport, paused off-screen (`frameloop="never"`), and drops DPR automatically on slow devices (`PerformanceMonitor`). Geometries and materials are disposed on unmount.
- One animation system (GSAP) plus CSS. Lenis is enabled only for fine pointers without reduced motion.
- All product specs render from `products.ts`, so there are no hard-coded values in components. Missing values show as "Not specified".

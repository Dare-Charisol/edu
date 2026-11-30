# AFTERFORM® — Independent 3D Artist Portfolio

A responsive editorial portfolio built with Next.js, TypeScript, Tailwind CSS, React Three Fiber, Three.js, GSAP, and Framer Motion.

## Run locally

- `npm install`
- `npm run dev` — start the development server at `http://localhost:3000`
- `npm run lint` — run ESLint
- `npm run typecheck` — validate TypeScript
- `npm run build` — create an optimized production build
- `npm start` — serve the production build

## Replace the placeholder content

- Edit `content/portfolio.ts` to update the artist profile, services, contact details, social links, and project case-study content.
- Project covers, process frames, and the portrait are generated visual placeholders in `components/artwork.tsx` and `app/globals.css`. Replace these with original artwork before publishing.
- The showreel control currently animates a CSS visual study because no video was supplied. Replace it with a real video asset in `components/showreel-preview.tsx` when available.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical production URL for sitemap and robots metadata.

The artist identity, contact address, copy, and project details in this starter are sample content and should be replaced with verified information.

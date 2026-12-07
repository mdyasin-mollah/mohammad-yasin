# Mohammad Yasin — Client-ready Portfolio

Bilingual English / বাংলা freelance portfolio built with Next.js App Router, TypeScript, Tailwind CSS v4, GSAP and Lenis.

## Run locally
```bash
npm ci
npm run dev
```

## Features
- Responsive portfolio using the existing portrait at `public/assets/images/yasin1.png`
- English / Bangla interface and system-preference light/dark theme (manual choice is saved locally)
- Services, project overview, process, quote-based packages, About and contact sections
- Validated inquiry endpoint with honeypot, same-origin check and Resend email delivery
- Metadata, Open Graph, Twitter card, sitemap, robots and Person / ProfessionalService JSON-LD
- Existing GSAP / Lenis experience retained; reduced-motion preference respected in CSS and motion component

## Contact form configuration
Copy `.env.example` to `.env.local` locally, or set the variables in your hosting provider:
- `RESEND_API_KEY`: server-side Resend API key (never expose or commit it)
- `CONTACT_TO_EMAIL`: destination inbox
- `CONTACT_FROM_EMAIL`: sender address on a domain verified in Resend
- `NEXT_PUBLIC_SITE_URL`: actual production URL
- `NEXT_PUBLIC_WHATSAPP_NUMBER`: full country code + phone digits only

## Before production launch
- Add a WhatsApp number to enable the WhatsApp link.
- Add authentic desktop and mobile screenshots and confirmed GitHub / live demo URLs for EliteGadgets, Bangla Boi Showroom, Discover Bangladesh and 3D Bangladesh Heritage.
- Add confirmed project-specific case study facts (role, challenge, features, stack and outcome).
- Confirm the public demo URLs and set the actual canonical production domain.
- Configure Resend and verify the sender domain; without the API key the form displays a clear configuration error and direct email remains available.

No testimonials, client logos, project counts, prices or performance scores are fabricated.

## Quality checks
```bash
npx tsc --noEmit
npm run lint
npm run build
```

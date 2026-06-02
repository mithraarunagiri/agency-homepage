# NovaForge Agency Homepage

A premium, internship-ready **Design Agency Homepage** built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion.

## Why this submission stands out

- Purposeful visual hierarchy inspired by Stripe/Linear aesthetics while maintaining a unique identity.
- Reusable, data-driven architecture (`types` + `data` + modular section components).
- Interview-friendly engineering choices: accessibility, performance, motion restraint, clean state management.
- Fully responsive design with premium details: sticky nav, active section highlight, dark mode, custom cursor, and back-to-top CTA.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React
- Next/Image + Next/Link

## Folder Structure

```text
src/
 ├─ app/
 │   ├─ globals.css
 │   ├─ layout.tsx
 │   └─ page.tsx
 ├─ components/
 │   ├─ navbar/
 │   ├─ hero/
 │   ├─ services/
 │   ├─ portfolio/
 │   ├─ contact/
 │   ├─ footer/
 │   └─ ui/
 ├─ data/
 ├─ lib/
 └─ types/
```

## Design System Decisions (Interview Defense)

1. **Typography**: `Inter` for body readability + `Space Grotesk` for premium display contrast.
2. **Color Strategy**: Brand gradient built from `#6366F1`, `#8B5CF6`, `#06B6D4` with Slate neutrals for high contrast.
3. **Spacing & Rhythm**: Consistent section padding (`py-20`) and max-width container (`max-w-6xl`) to keep scanning effortless.
4. **Motion Philosophy**: Subtle reveal + hover motion to improve perceived quality without harming usability.
5. **Glassmorphism**: Reserved for service cards and overlays to keep premium feel without visual clutter.

## Features Implemented

- Hero with dual CTAs, premium radial background, and scroll indicator
- Services section (4 glassmorphism cards + iconography)
- Portfolio grid (6 projects, optimized with `next/image`, hover overlays)
- Contact form (frontend validation, loading, success, and error states)
- Sticky responsive navbar + mobile hamburger menu
- Dark/Light mode toggle (localStorage persistence)
- Smooth scrolling + active navigation highlight
- Framer Motion reveal and interaction animations
- Lightweight custom cursor for fine pointers
- Back-to-top floating action button
- SEO metadata + Open Graph configuration
- Accessible semantic markup, focus states, and keyboard-friendly controls

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### EmailJS Contact Setup

The contact form sends emails from the frontend using EmailJS.

1. In EmailJS, create an Email Service (already set as `service_g50deuu` in code).
2. Create an Email Template and copy its template ID.
3. Copy your EmailJS public key.
4. Create `.env.local` in the project root:

```bash
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=template_xxxxxxx
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxx
```

Template variables used by the form:
- `from_name`
- `from_email`
- `message`
- `submitted_at`

## Deployment (Vercel)

1. Push this project to GitHub.
2. Go to [Vercel](https://vercel.com/new).
3. Import the repository.
4. Keep default settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output: `.next`
5. Click **Deploy**.
6. Update `metadata.openGraph.url` in `src/app/layout.tsx` with your final deployed URL.

## Performance & Accessibility Notes

- Uses `next/image` with responsive `sizes` to reduce unnecessary bytes.
- Motion enters only when sections come into view.
- Interactive controls include clear `aria-label`s and visible focus states.
- Dark mode and light mode both maintain readable color contrast.

# Mike Angeliki, CPA — Portfolio Website

A modern accountant / bookkeeping portfolio site built with Next.js 16.2, TypeScript, Tailwind CSS v4, and Framer Motion.

## Stack

- **Next.js 16.2** (App Router)
- **TypeScript**
- **Tailwind CSS v4** (CSS-first `@theme` config, no `tailwind.config.js`)
- **Framer Motion** for scroll and entrance animations
- **lucide-react** for icons

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx      # root layout, fonts, metadata
  page.tsx         # assembles all sections
  globals.css      # Tailwind v4 import + design tokens (@theme)
components/
  Nav.tsx
  Hero.tsx
  LedgerCard.tsx   # signature animated "reconciliation" card
  TrustBar.tsx
  About.tsx
  Services.tsx
  Process.tsx
  Portfolio.tsx
  Testimonials.tsx
  Contact.tsx
  Footer.tsx
lib/
  data.ts          # all editable copy: services, clients, testimonials, etc.
```

## Customizing content

All copy — services, pricing, dummy client names, case studies, and testimonials
— lives in `lib/data.ts`. Swap in real content, then update the contact details
in `components/Contact.tsx` (email, phone, location) and the wire-up for the
contact form (currently a client-side demo; connect it to your form handler /
email service of choice, e.g. Resend, Formspree, or a Next.js Route Handler).

## Design

Palette, type, and layout tokens live in `app/globals.css` under `@theme`.
Fonts (Fraunces, Inter, IBM Plex Mono) are loaded via `next/font/google` in
`app/layout.tsx`.

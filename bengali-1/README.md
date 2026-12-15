# Shubho Bibaho — Rukmini & Aritra

A bilingual (English / Bengali) Bengali wedding website for **Rukmini Chatterjee & Aritra Mukhopadhyay**, 5–7 February 2027 at **Chandrachur Rajbari, Bishnupur, West Bengal**.

Built with Next.js (App Router), React, TypeScript and plain CSS. Fonts are self-hosted through `next/font/google` (Cormorant Garamond, Jost, Noto Serif Bengali, Hind Siliguri).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run typecheck  # tsc --noEmit
```

## Routes

| Route | Language |
| ----- | -------- |
| `/`   | English  |
| `/bn` | বাংলা     |

The top-right toggle shows the exact labels `en` and `বাংলা`. Switching language preserves the current `#section` hash (for example `/#events` ↔ `/bn#events`). Both routes share one `WeddingSite` component with copy defined in `lib/content.ts`.

## Sections

- **Invitation cover** – opening gate with a seal button (Esc also opens it); remembered for the browser session.
- **Hero** – couple names, date, venue, CTAs and a terracotta arch illustration with the couple's monogram and fish motif.
- **Countdown** – live countdown to the wedding muhurat (6 Feb 2027, 7:30 PM IST) with an `.ics` download.
- **Patrika** – formal invitation letter from both families.
- **Our Story** – three illustrated chapters.
- **Seven Vows** – interactive saat paak wheel with seven promises.
- **Celebrations** – four event cards (Gaye Holud, Mehendi & Sangeet, Shubho Bibaho, Bou Bhaat & Reception) with dress codes and Google Calendar links.
- **Venue** – illustrated Bishnupur map, address, Google Maps link, travel notes and local guide.
- **RSVP** – validated form with attending/declining paths and a guest pass.

## RSVP and calendar notes

- RSVP submissions are stored in the browser's `localStorage` under `shubho-bibaho-rsvp-v1`; there is no backend or database. The success screen and privacy note say the response is saved on this device. A guest can edit their response at any time.
- The invitation gate state is kept in `sessionStorage` under `shubho-bibaho-invite-opened`.
- A ready-to-import calendar file lives at `public/rukmini-aritra.ics` (`/rukmini-aritra.ics`). Each event card also links to a pre-filled Google Calendar entry.

## Project layout

```
app/
  layout.tsx            fonts, metadata, invite pre-paint script, CSS imports
  page.tsx              English route
  bn/page.tsx           Bengali route
  globals.css           tokens, typography, buttons, scroll reveal
  styles/chrome.css     header, mobile menu, gate, countdown, footer
  styles/hero.css       hero, patrika, story
  styles/lower.css      seven vows, events, venue, rsvp
  styles/responsive.css breakpoints (1120 / 980 / 900 / 760 / 640 / 600 / 460 / 360)
components/             Header, InvitationGate, Countdown, SevenVows, RsvpForm, WeddingSite, Ornaments, Icons
lib/content.ts          bilingual copy, event metadata, calendar + digit helpers
public/rukmini-aritra.ics
```

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the production origin so metadata and Open Graph URLs resolve correctly (defaults to `https://bengali-1.vercel.app`). The project builds as fully static pages for `/`, `/bn` and `/icon.svg`.

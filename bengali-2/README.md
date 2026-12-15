# রাজকীয় শুভ বিবাহ — ইশানী ও আর্যমান

A Bengali-first, English-second royal wedding website for **ইশানী সেনগুপ্ত / Ishani SenGupta** and **আর্যমান ঠাকুর / Aryaman Thakur**, 11–13 February 2027 at **কোচবিহার রাজপ্রাসাদ / Cooch Behar Palace**, West Bengal.

Built with Next.js (App Router), React, TypeScript and plain CSS. Fonts are self-hosted through `next/font/google` (Cormorant Garamond, Jost, Noto Serif Bengali, Hind Siliguri); all artwork is inline SVG.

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
| `/`   | বাংলা (default) |
| `/en` | English |

The top-right toggle shows `বাংলা | en` and preserves the current `#section` hash when switching (for example `/#gallery` ↔ `/en#gallery`). Header and footer language links behave the same way. Both routes share one `WeddingSite` component with all copy defined in `lib/content.ts`.

## Highlights

- **Royal envelope gate** – wax-seal button (Enter/Space or Esc also opens it); remembered for the browser session, with a pre-paint script so it does not flash on reload.
- **Hero** – couple names, date, venue, CTAs, royal arch backdrop and a live countdown to the wedding lagna (9:40 AM IST, 13 February 2027) with Bengali/English numerals.
- **Invitation edict** – formal invitation from both families with an illustrated palace card.
- **Our Story** – four chapters (meeting, letters, question, forever) with accessible tabs and keyboard arrows/Home/End.
- **Celebrations** – four events (Mehendi & Sangeet, Gaye Holud, Shubho Bibaho, Royal Reception) with dress codes, timeline, Google Calendar links, Google Maps link and an `.ics` download.
- **Royal Feast** – three menu tabs (আমিষ / নিরামিষ / মিষ্টি) with dish notes and an illustrated thali.
- **Travel** – palace map illustration, route notes, stay guidance and directions.
- **Gallery** – six illustrated keepsakes with a keyboard-accessible lightbox (arrows, Esc, backdrop close, focus restore, body scroll lock).
- **Blessings** – six flip cards with traditional wishes; click, Enter or Space flips them and reveals the blessing text for assistive tech.
- **RSVP** – validated attendance form with guest count, event selection, meal preference and optional note; produces an on-device royal guest pass that can be edited, cancelled or removed.
- **Responsive & accessible** – mobile menu below 1120px, layouts collapse cleanly down to 320px, reduced-motion support, labelled controls and visible focus states.

## RSVP, privacy and calendar notes

- There is no backend or database. RSVP replies are saved only in the guest's browser under `localStorage` key `royal-bibaho-rsvp-v1`; the form shows a privacy note explaining this. Guests can edit or delete their reply at any time.
- The gate state is stored in `sessionStorage` under `royal-bibaho-gate-v1` (with the `royal-invite-opened` class on `<html>`).
- A four-event calendar file lives at `public/ishani-aryaman.ics` (`/ishani-aryaman.ics`). Each event card also builds a pre-filled Google Calendar template URL.
- All names, family details, story and venue programme are **fictional** and created for this showcase site.

## Project layout

```
app/
  layout.tsx            fonts, metadata, pre-paint gate script, CSS imports
  page.tsx              Bengali route (/)
  en/page.tsx           English route (/en)
  icon.svg              monogram favicon
  globals.css           tokens, typography, buttons, header, gate, hero, footer
  styles/sections.css   invitation, story, events, feast, travel
  styles/interactive.css gallery, lightbox, blessings, RSVP, guest pass
  styles/responsive.css breakpoints and reduced-motion rules
components/
  WeddingSite.tsx       page composition
  Header.tsx            nav, scroll spy, mobile menu, hash-preserving language toggle
  RoyalGate.tsx         envelope gate
  Countdown.tsx         live countdown
  Interactive.tsx       story/event/feast tabs, gallery lightbox, blessings
  RsvpForm.tsx          RSVP validation, guest pass, edit/remove
  Ornaments.tsx         inline SVG artwork
  SectionHeading.tsx
lib/content.ts          bilingual copy, event metadata, calendar/date helpers
public/ishani-aryaman.ics
```

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the production origin so canonical and Open Graph URLs resolve correctly (defaults to `https://bengali-2.vercel.app`). The project builds as fully static pages for `/`, `/en` and `/icon.svg`.

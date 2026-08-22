# Cybersec Field Manual

A single-page cybersecurity student field manual & cheat sheet, built with Next.js (App Router), Tailwind CSS v4, and lucide-react — dark terminal theme.

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## What's inside

- `app/page.tsx` — the entire app: header/search, tab navigation, cheat-sheet cards,
  Reverse Shell Generator, CIDR reference table, and Hash/Encoder playground.
  All cheat-sheet content lives in the `CHEAT_SHEET_DATA` array at the top of the file —
  add more objects there to extend it.
- `app/layout.tsx` — root layout & metadata.
- `app/globals.css` — terminal theme tokens (scanline texture, scrollbars, blink-cursor animation).

## Notes

- Press `/` anywhere to jump into the search bar.
- The reverse-shell and CLI examples are standard educational pentesting/CTF content
  (the same one-liners found in OSCP courseware, HackTricks, revshells.com, etc.) —
  intended for authorized labs, CTFs, and coursework only.

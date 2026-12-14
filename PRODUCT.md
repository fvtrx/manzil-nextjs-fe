# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Malaysian Muslims who recite the Manzil as a daily ruqyah routine (typically morning and/or evening) for protection and healing. Mostly on a phone, often following the Arabic while the recitation audio plays. Reading in Bahasa Melayu.

## Product Purpose
Quran Manzil (quran-manzil.com) presents the Manzil, a fixed collection of 60 Quranic ayat traditionally recited for protection ("penawar dan pelindung dari segala kejahatan"), with Uthmani Arabic text, Malay translation and verse-by-verse audio recitation. Success means a reciter can open the site and complete the whole recital, reading or listening along, without friction.

## Positioning
A single-purpose, focused Manzil reader in Malay: not a general Quran app. The fixed verse set, Malay translation and continuous recitation are the whole product.

## Operating Context
- Daily ritual use, repeated, often on mobile; one-handed, sometimes in low light (night recital).
- Users follow the Arabic while audio plays, then move to the next ayah; auto-advance carries the recital forward.
- Data comes from the quran.com API v4 (`NEXT_PUBLIC_QURAN_BASE_URL`): Uthmani text, Malay translation id 134, Alafasy recitation id 7.

## Capabilities and Constraints
- Verse set is fixed in `lib/manzil.ts` (with each surah's names and colour): Al-Fatihah 1-7, Al-Baqarah 1-5, 102, 163, 255-257, 284-286, Ali Imran 18, 26-27, Al-Mukminun 115-118, As-Saffat 1-10, Al-Hasyr 21-24, Al-Jinn 1-4, Al-Ikhlas 1-4, Al-Falaq 1-5, An-Nas 1-6.
- Audio auto-advance must stay: when an ayah's recitation ends, the next ayah loads and keeps playing.
- Verses from the same surah are grouped together (confirmed requirement for the redesign).
- Previous/next navigation, including swipe on mobile.
- Stack: Next.js (App Router), React 18, Tailwind 3, Zustand, TanStack Query, shadcn/ui primitives.
- Single route (`/`); URL stays.

## Brand Commitments
- Name: Quran Manzil / منزل.
- All interface copy in Bahasa Melayu.
- Buy Me a Coffee donation widget (`fvtrx`) stays.
- Footer credit to the developer (@fvtrx, fvtrx.com).
- Visual identity: none binding; a full visual overhaul was approved (2026-12-15).

## Evidence on Hand
- Real content: Arabic text, Malay translation and audio from quran.com.
- Assets: `public/manzil-logo.png`, `public/quran.png`, favicons.
- No testimonials, user counts or press. Do not fabricate any.

## Product Principles
1. The ayat are the content; the interface serves recitation and steps aside.
2. Respect for the text: Arabic is legible, large, correctly shaped, never decorative.
3. Continuity: a recital should flow from start to finish without the user fighting the UI.
4. Calm and dependable for a daily ritual, including at night.

## Accessibility & Inclusion
Arabic text must render with proper shaping and generous size; must work well on small phones, in dark environments, and with reduced-motion preferences.

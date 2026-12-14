---
name: Quran Manzil
description: The Manzil as ten coloured volumes, read and recited on a quiet stone ground.
colors:
  stone-ground: "#efedea"
  card-white: "#ffffff"
  ink: "#1e1d1b"
  ink-muted: "#5f5b56"
  hairline: "#e7e4e0"
  skeleton: "#e2dfdb"
  player-charcoal: "#1e1d1b"
  player-ink: "#f6f4f1"
  player-muted: "#bab5ae"
  player-line: "#3a3835"
  player-error: "#ffb4a8"
  night-ground: "#141312"
  night-card: "#1e1c1a"
  night-ink: "#f1eeea"
  night-ink-muted: "#aba59e"
  night-hairline: "#2d2a27"
  night-player: "#2a2825"
  night-player-line: "#403d39"
  surah-default: "#b3204f"
  volume-al-fatihah: "#A3195B"
  volume-al-baqarah: "#B04A0C"
  volume-ali-imran: "#736400"
  volume-al-mukminun: "#2B7046"
  volume-as-saffat: "#1F5BA6"
  volume-al-hasyr: "#5A3A9C"
  volume-al-jinn: "#0D6E75"
  volume-al-ikhlas: "#8E2E8A"
  volume-al-falaq: "#B3261E"
  volume-an-nas: "#3B4A5E"
typography:
  display:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "22px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.3
    fontFeature: "\"tnum\" 1"
  ayah-arabic:
    fontFamily: "Amiri Quran, Amiri, serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 2.15
    letterSpacing: "0em"
    fontFeature: "\"kern\", \"liga\", \"clig\", \"calt\""
  surah-arabic:
    fontFamily: "Amiri Quran, Amiri, serif"
    fontSize: "30px"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  chip: "10px"
  button: "16px"
  card: "22px"
  pill: "28px"
  full: "9999px"
spacing:
  gap-tight: "4px"
  gutter-mobile: "12px"
  card-gap: "12px"
  gutter: "16px"
  card-pad: "20px"
  gutter-wide: "24px"
  card-pad-wide: "28px"
components:
  card-surah-group:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  surah-opener:
    backgroundColor: "{colors.surah-default}"
    textColor: "{colors.card-white}"
    typography: "{typography.display}"
    padding: "20px 20px 20px 20px"
  ayah-row:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    padding: "16px 20px 24px 20px"
  ayah-number:
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    typography: "{typography.label}"
    height: "36px"
  ayah-number-current:
    backgroundColor: "{colors.surah-default}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.full}"
    height: "36px"
  button-primary:
    backgroundColor: "{colors.surah-default}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.button}"
    padding: "12px 20px"
    typography: "{typography.title}"
  button-ghost:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.button}"
    padding: "10px 12px"
  player-pill:
    backgroundColor: "{colors.player-charcoal}"
    textColor: "{colors.player-ink}"
    rounded: "{rounded.pill}"
    padding: "8px"
  button-play:
    backgroundColor: "{colors.surah-default}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.full}"
    size: "52px"
  button-player-step:
    textColor: "{colors.player-ink}"
    rounded: "{rounded.full}"
    size: "48px"
  surah-band:
    backgroundColor: "{colors.surah-default}"
    rounded: "{rounded.full}"
    height: "8px"
  rail-item-current:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "10px 12px"
  rail-number-chip:
    textColor: "{colors.card-white}"
    rounded: "{rounded.chip}"
    size: "36px"
  next-surah-card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "16px 20px"
---

# Design System: Quran Manzil

## Overview

**Creative North Star: "Ten Coloured Volumes"**

The Manzil is shown as a shelf of ten volumes. Each surah is one rounded white card with a solid cover in that surah's colour, followed by every ayah of the surah in order. The page around it is warm stone. Text is near-black ink. Only one thing carries saturated colour at a time: the volume being read. Its colour fills the cover, the play button, the current ayah's number, the progress line and the focus ring. When the reciter moves to the next surah, the whole screen changes colour with it.

The system is calm and dense enough for a phone. Large Uthmani Arabic sits above Malay translation in a single column. A dark pill-shaped player floats at thumb height and carries the recital. Desktop keeps the same column and adds a rail of the ten surahs on the left. There is no ornament: no arabesques, no gold, no emerald. The colour of each volume is the only decoration.

Depth is soft and physical. Cards rest on the ground with a low, warm, diffuse shadow. The player sits higher with a deeper shadow. The sticky header is a frosted material that content scrolls under. Motion is short, settles quickly and is always fully replaced when reduced motion is requested.

**Key Characteristics:**
- One volume colour on screen at a time, carried by a single `--surah` variable.
- Stone ground, white cards at 22px radius, warm near-black ink; charcoal versions of each at night.
- Hanken Grotesk for every Latin word, Amiri Quran for every Arabic word.
- A dark floating player pill is the one control surface.
- Wayfinding is the colour row itself: ten bands on mobile, a numbered rail on desktop.

## Colors

A neutral, warm stone palette with ten saturated volume colours. Only one volume colour is active at a time.

### Primary
- **Volume Colour (active surah)**: the current surah's entry from the ten volume colours below. It is set as `--surah` on the reader root and on the player and resume card. It fills the surah opener, the play button, the current ayah's number disc, the player progress line, primary buttons, the "next surah" arrow disc, the focus outline and the selection tint. **Surah Default Crimson** (`surah-default`) is only the root fallback before data loads; it is not one of the volumes.
- **The ten volumes**: Al-Fatihah Magenta, Al-Baqarah Burnt Orange, Ali Imran Ochre Olive, Al-Mukminun Green, As-Saffat Blue, Al-Hasyr Violet, Al-Jinn Teal, Al-Ikhlas Plum, Al-Falaq Red, An-Nas Slate. All ten carry white text at WCAG AA or better (measured 5.5:1 to 9.0:1). The same values are used in light and dark mode.

### Neutral
- **Stone Ground** (`stone-ground`; night: `night-ground`): page background, header material base, browser theme colour.
- **Card White** (`card-white`; night: `night-card`): surah cards, resume card, next-surah card, current rail item.
- **Ink** (`ink`; night: `night-ink`): Arabic text, titles, wordmark.
- **Muted Ink** (`ink-muted`; night: `night-ink-muted`): Malay translation, counters, range labels, secondary buttons. It reads at 6.7:1 on white and 5.8:1 on stone.
- **Hairline** (`hairline`; night: `night-hairline`): the 1px rule between ayah rows. This is the only border in the reader.
- **Skeleton** (`skeleton`; night uses `night-player`): loading placeholders.
- **Player Charcoal / Player Ink / Player Muted / Player Line** (night: `night-player`, `night-player-line`): the floating player, its text, its status line and its progress track.
- **Player Error Coral** (`player-error`): the status line text when audio fails to load. It is only used on the charcoal player.

### Named Rules
**The One Volume Rule.** The current surah's colour is the only saturated colour on screen and the only colour for actions. Never introduce a separate brand accent, and never show two volume colours at full strength except in the wayfinding row, where they stand for the surahs themselves, and on the resume card, whose button wears the colour of the surah it returns to.

**The Faint Band Rule.** In the band row and the desktop rail, a surah not yet reached is shown faded: the volume colour mixed into a base with `color-mix(in srgb, <volume> var(--band-faint-pct), var(--band-faint-base))`. Light mode uses 32% mixed into stone ground. Dark mode uses 40% mixed into a light stone (#b3ada5) with dark ink (#141312) numerals, so faint bands stay visible on charcoal and every faint tile keeps at least 4.5:1. Surahs already recited and the current one are shown solid.

**The Tint, Not Bar Rule.** The current ayah row is marked by tinting its whole background (8% volume colour mixed into the card) and filling its number disc. Do not use a coloured side stripe.

## Typography

**Display Font:** Hanken Grotesk (weights 400, 500, 700, 800; fallback system-ui)
**Arabic Font:** Amiri Quran (400; fallback Amiri, serif)

**Character:** A friendly, sturdy grotesque at heavy weights with tight tracking for headings, beside a classical Naskh made for Quranic text. The Latin type stays plain so the Arabic is the most beautiful thing on the page.

### Hierarchy
- **Display** (800, 32px rising to 40px from 640px, line-height 1.05, tracking -0.03em, balanced wrap): the surah's Malay name in white on its cover.
- **Headline** (800, 22px, tracking -0.02em): the title of an error or empty state.
- **Title** (700, 15–17px): the player's current ayah label, resume card heading, next-surah link, rail names, wordmark (17px, 800).
- **Body** (400, 16px rising to 17px, line-height 1.65, max 65ch): Malay translation in muted ink. Footer and state messages use 15–16px at 1.55–1.6.
- **Label** (500–700, 13–14px, tabular figures): ayah numbers, "Ayat n / 60", range labels, player status, time.
- **Ayah Arabic** (Amiri Quran 400, 28px rising to 34px, line-height 2.15, word-spacing 0.04em, kerning and ligatures on): right-aligned Uthmani text above the translation.
- **Surah Arabic** (Amiri Quran 400, 30px rising to 36px on the cover; 18px in the rail; 26px in the wordmark).

### Named Rules
**The Arabic Leads Rule.** Arabic is always larger than any Latin text near it, in Amiri Quran with ligatures on and line height of at least 2. Always mark it `lang="ar" dir="rtl"`.

**The Numbers Align Rule.** Every counter, ayah number and time uses tabular figures.

## Layout

There is one reading column, 680px at most. On phones the page gutter is 12px (16px inside the header) and grows to 24px from 640px. From 1024px the content becomes a two-column grid inside a 1032px container: a 264px surah rail on the left and the reading column on the right, justified to the edges. The rail is sticky 24px below the header. The player pill follows the same grid so it sits under the reading column, never under the rail.

Vertical rhythm: 16px above the first card (24px from 640px), 12px between stacked cards. Inside a card, the padding is 20px (28px from 640px). Ayah rows use 16px top and 24px bottom padding. The 3.5rem sticky header holds the wordmark and the ayah counter, and on mobile the band row below it. The footer leaves 144px at the bottom so the player never covers text. Scroll targets are offset by the header height so a newly selected ayah or surah lands below it.

Mobile safe areas are respected: `viewport-fit=cover`, and the player's bottom padding is `max(14px, env(safe-area-inset-bottom))`. The Buy Me a Coffee widget is placed 104px from the bottom so it clears the player.

## Elevation & Depth

Depth is built from soft, warm shadows and one frosted material. Cards rest on the ground; the player floats above them; the header is translucent. There are no outlines around cards.

### Shadow Vocabulary
- **Card rest** (`--shadow-card`): a 1px contact shadow plus a wide, soft drop (warm brown at 5% and 18%; black at 30% and 60% at night). Used on every card and on the current rail item.
- **Player float** (`--shadow-player`): a deeper version (12% and 38%; 30% and 70% at night). Used only on the player pill.

### Material
- **Reader header**: stone ground at 80% opacity with an 18px blur and 160% saturation, plus a 14px gradient fade below it. With `prefers-reduced-transparency: reduce` it becomes solid stone with no blur.

### Named Rules
**The Two Heights Rule.** There are only two lifts: cards at rest, and the player floating above. Do not add a third.

## Shapes

Corners are generous and soft. Cards are 22px. The player pill is 28px. Buttons with text and rail items are 16px. Rail number chips are 10px squircle-like squares. Play, step, ayah-number and arrow buttons are full circles, and surah bands are fully rounded 8px bars inside 28px tap rows. A card clips its coloured cover to its own corners. The only lines are the 1px hairlines between ayah rows, and the 2px ring of the ayah number disc in the volume colour.

## Components

### Buttons
- **Primary:** volume colour with white bold 14–15px text, 16px radius, 12×20px padding (10×16px in the resume card). Hover brightens by 10%.
- **Ghost:** no fill, muted ink, semibold, 16px radius; hover turns the text to ink.
- **Press:** every pressable element shrinks to 94% on press (120ms ease-out). Disabled controls drop to 30% opacity and do not shrink.
- **Focus:** a 2px outline in the volume colour, offset 2px, on every focusable element.

### Surah Group Card (signature)
- A white 22px card. The cover is solid volume colour with the Malay name in white display type on the left, the Arabic name at the top right, and below it "Ayat 1-5, 102, … · surah n daripada 10" at 90% white.
- Below the cover, each ayah row has its number disc, the Arabic, then the Malay translation, separated by hairlines. Tapping anywhere on a row selects that ayah.
- **Current ayah:** the row is tinted 8% with the volume colour; the number disc fills with the volume colour, turns white, and settles in with a small overshoot (0.86 → 1.08 → 1, 420ms). While audio plays, "Sedang dibaca" appears with a waveform icon in the volume colour.

### Player Pill (signature)
- A charcoal 28px pill, at most 560px wide, fixed 14px above the bottom edge (or the safe area), with the deeper player shadow. It stays dark in both themes.
- From left to right: a 48px previous button, a 52px play button in the volume colour, the label "Surah, ayat n" with a live status line, a 3px progress track filled in the volume colour, then a 48px next button.
- The play button and status show each state differently: play, pause, a spinning loader while loading, retry with coral status text on error, and restart when the recital has finished.

### Surah Bands (mobile navigation)
- Ten 8px rounded bars in one row with 4px gaps, each in a 28px tap target. The current surah's bar is 3.5 times wider; passed surahs are solid; upcoming ones are faint (see The Faint Band Rule). The width change animates over 500ms. Each band jumps to its surah.

### Surah Rail (desktop navigation)
- A list of ten 16px-radius rows: a 36px numbered chip (solid volume colour with white number when current or passed, faint mix with ink number when upcoming), the Malay name and range, and the Arabic name in muted ink. The current row is a white card with the rest shadow; others show a 60% white wash on hover.

### Resume Card and Next-Surah Card
- White 22px cards with the rest shadow. The resume card offers a ghost "Mula dari awal" and a primary "Sambung" in the colour of the saved surah. The next-surah card is a full-width link showing "Seterusnya: <surah>" with a 40px arrow disc in the current volume colour.

### Loading and Messages
- The skeleton has the same shape as the reader (header, ten bands with the first wider, a card with a cover and two rows), and its blocks fade between 100% and 55% opacity over 1.6s. Error and empty states are a single white card at most 420px wide, with a headline, a muted message and one primary button.

### Motion and Swipe
- **Card entrance:** fades in and rises 14px over 460ms with `cubic-bezier(0.16, 1, 0.3, 1.04)`. This is turned off during a swipe.
- **Swipe between surahs (touch):** the card follows the finger 1:1 after a 10px direction lock (horizontal must exceed vertical by 1.2×). Vertical scrolling stays native. On release, the drag plus the projected velocity (deceleration 0.998) must pass 40% of the card's width. The card leaves in 220ms with `cubic-bezier(0.4, 0, 1, 1)`; the next card enters from 60% on the other side and settles in 420ms with `cubic-bezier(0.2, 0.9, 0.25, 1.04)`. At the first and last surah the card rubber-bands (constant 0.55) and springs back. A swipe never also triggers a tap.
- **Reduced motion:** entrance, ayah settle, skeleton fade, press shrink, the loading spinner, progress and band transitions are all turned off. A swipe changes the surah without moving the card, and scrolling jumps instead of animating.
- **Keyboard:** the left and right arrow keys move one ayah back or forward.

## Do's and Don'ts

### Do:
- **Do** set `--surah` once at the root of a surface and let every action read from it.
- **Do** use white text on all ten volume colours; all ten were picked to pass AA with white.
- **Do** keep cards at 22px radius on stone ground with the rest shadow, and keep the player as the only element with the float shadow.
- **Do** set Arabic in Amiri Quran, larger than the Latin around it, with line height of at least 2.
- **Do** give every motion a reduced-motion version and give the header material a solid fallback.
- **Do** keep a 144px bottom margin (or more) so the floating player never covers the last text.

### Don't:
- **Don't** introduce a fixed brand accent, emerald-and-gold styling or arabesque ornament; the active volume colour is the only accent.
- **Don't** mark the current ayah with a coloured side bar; tint the row and fill its number.
- **Don't** show two volume colours at full strength outside the wayfinding row and the resume card.
- **Don't** add borders around cards; use the hairline only between ayah rows.
- **Don't** put coloured text on the stone ground or cards; colour is for fills, rings and icons, with white text on top.

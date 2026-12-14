---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/Main.tsx"]
---

# Reader (home, /)

Scope: the single Manzil reading/recital surface. Visitor mode: Read.
Audience/job: Malaysian Muslims doing their daily Manzil ruqyah recital on a phone, reading along with Alafasy audio, morning or night.
Constraints: Malay-only UI copy; audio auto-advance; Buy Me a Coffee widget; ayat grouped by surah (user steer).
Chosen direction: Warm Consumer App fused with Jilid Iqra' features (user steer over the rolled assignment).
Memorable moment: the surah colour bands; the current surah's colour is the only saturated colour on screen and it is what you press.
Unresolved: none.

## Direction contract

THESIS: The Manzil as a set of ten coloured volumes. Each surah is one rounded card group in its own volume colour holding all its ayat; that colour is the only action colour on screen. Refuses the category default: emerald-and-gold verse list with arabesque ornament.

OWN-WORLD: Stone ground (#EFEDEA light, #141312 dark), white or charcoal cards at 22px radius, ink #1E1D1B. Ten surah colours (magenta, orange, ochre-olive, green, blue, purple, teal, brown, red, slate), each white-text safe. Hanken Grotesk for UI, Amiri Quran for ayat. Dark floating play pill.

STORY: The reciter sees where they are in the ten surahs, reads the large Arabic with Malay below, presses play once and the recital carries itself; tomorrow it offers to resume where they stopped.

FIRST VIEWPORT: Sticky header: wordmark, "Ayat n / 60", band row of ten surah colours (current wide, passed solid, upcoming faint). Resume card when a saved position exists. Surah group card: coloured opener (Malay name 32px, Arabic name, ayat range), then ayat rows. Floating play pill at thumb height: previous, play in surah colour, current ayah label, next. Desktop: left rail of surahs beside the reading column.

FORM: fused challenger digital-design-canon-warm-consumer-app-surface with assigned grounded candidate 7 (Jilid Iqra') features, per user steer; seed:59218f8bc06fbd2d. Signature interaction: swipe the group sideways to step one surah with 1:1 tracking, velocity projection and rubber-band at the ends; ayah changes step once and settle; loading, playing, paused, ended each visibly distinct.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

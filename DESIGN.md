# DESIGN.md — Spirited Away (千と千尋の神隠し)

> Awwwards SOTD Architecture & Art Direction Specification for `ghibli-storyteller`

---

## Phase 0 · Brief & Assumptions

### Core Intent
- **What the site is:** A bilingual (Indonesian `/` & English `/en/`) interactive storytelling editorial and visual archive celebrating Hayao Miyazaki's *Spirited Away (千と千尋の神隠し, 2001)*, built around Studio Ghibli's official non-commercial image gallery.
- **Primary visitor job:** Cross from the ordinary afternoon road into the twilight spirit realm (逢魔が時 *Ōmagatoki*) — uncover Chihiro's five narrative acts, study key bathhouse figures, inspect official film frames up close, and browse production field notes in the visual archive.
- **Audience:** Film lovers, animation students, art directors, and general Studio Ghibli readers across desktop pointer devices and mobile touchscreens.
- **Material metaphor:** An **Aburaya bathhouse guest ledger & vermilion hanko ledger (油屋芳名録)**: warm fibrous *washi* paper (`#e0dbce`), deep roasted *sumi* ink (`#111111`), cinnabar bathhouse lacquer (`#c93412`), and golden lantern glow (`#f2c549`).

### Explicit User Decisions & Editorial Constraints Preserved
1. **Uncluttered Hero:** No eyebrow badge banner above the `SPIRITED AWAY` title, no Hero loading counter/progress bar HUD, and no secondary Hero CTA button.
2. **Direct Portrait Interaction:** Character portraits in `#characters` open the lightbox directly on click (`aria-label` accessible) without redundant visible button pills underneath.
3. **Calm Kinetic Rhythm:** No pause-button UI chrome around the hero ticker or gallery carousel. Hero marquee pauses cleanly on hover/focus and stays static under `prefers-reduced-motion: reduce`; the film gallery moves strictly on user command (buttons, keyboard, drag/touch).
4. **Dwell Pauses in Act Stack:** The five-act fullscreen chapter deck (`#chapters`) uses `pin: true`, `start: 'top top'`, and explicit reading dwell holds (`holdDuration = 0.6`) between act covers so every explanation stays readable even on casual scrolling.
5. **Attribution:** Preserve non-commercial Studio Ghibli attribution and footer credit (`Develop by laputaa`).

---

## Phase 1 · Concept Exploration & Selection

### Three Divergent Concept Territories

| Territory | Concept | Core Metaphor & Mechanic | Originality | Fit | Feasibility | Portability | Total |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Print & Physical Artifact (Selected)** | **Buku Tamu & Segel Lentera Aburaya** (*Ōmagatoki Ledger*) | Polygonal film plates cut like paper slips; a single-clock WebGL dry-brush lacquer layer with subtle lantern breath reveals the twilight street; stacked act covers hold at dusk; page swaps slide like fusuma seals. | 9.0 | 9.5 | 9.5 | 9.0 | **9.25** |
| **2. Spatial Architectural Elevation** | **Lift Vertikal Delapan Lantai Aburaya** | Continuous scroll elevator shaft passing floors (Boiler Room → Bath Floor → Yubaba Penthouse), locking viewport inside an ornate brass shaft frame. | 8.5 | 8.5 | 7.5 | 6.5 | **7.75** |
| **3. Horizontal Cinema Scrub** | **Jalur Tunggal Kereta Laut Stasiun Keenam** | Entire site mapped along a single horizontal flooded-track rail, scrubbing sideways across stations and cottages. | 8.5 | 8.0 | 7.0 | 6.5 | **7.50** |

### Chosen Concept Card
- **Concept:** **Buku Tamu & Segel Lentera Aburaya (逢魔が時 · Ōmagatoki Ledger)**
- **Why it wins:** Instead of trapping wide 16:9 Studio Ghibli animation stills inside tiny vertical UI chrome or gimmicky shafts, the physical-print ledger treats every official frame like an archival contact plate pinned to hand-torn washi and sumi board, connected by one tactile dusk interaction — brushing open vermilion lacquer to cross the threshold.
- **Signature Concept Driver (`src/scripts/main.ts`):** One `gsap.ticker` clock coordinates smooth Lenis inertia, the live **Spirit-Hour Seal (`[data-spirit-seal]`)** tracking the active chapter kanji (`序 → 境 → 幕 → 人 → 景 → 記`), ambient breathing along the dry-brush WebGL lacquer contour at rest, and auto-receding header/quick-nav rails that step aside before colliding with content or the footer.

---

## Phase 2 · Art Direction, Tokens, & Architecture

### 1. Palette (WCAG 2.1 AA Contrast Verified)
| Token | Hex | Role | Paired Foreground / Background Ratio |
| :--- | :--- | :--- | :--- |
| `--color-washi` | `#e0dbce` | Primary tactile paper canvas | With `#111111` sumi: **13.5 : 1** |
| `--color-paper-white` | `#f7f4ec` | Elevated cards, headlines on dark | With `#111111` sumi: **16.9 : 1** |
| `--color-sumi` | `#111111` | Primary ink, theater stage, footer | Base dark ground |
| `--color-vermilion` | `#c93412` | Aburaya lacquer accents, CTAs, Almanac ground | With `#f7f4ec` paper-white text: **4.82 : 1** (AA pass) |
| `--color-vermilion-ink` | `#ad280a` | Small vermilion eyebrows & numerals on `#e0dbce` washi | On `#e0dbce` washi: **4.98 : 1** (AA pass) |
| `--color-lantern` | `#f2c549` | Warm festival gold highlights, focus rings | On `#111111` sumi: **11.6 : 1** (AAA pass) |
| `--color-sea` | `#5ebfd7` | Flooded Sixth Station rail accent | Decorative / badge on `#111111`: **9.1 : 1** |

### 2. Self-Hosted Typography (`public/fonts/`, 100% `.woff2`, Zero External Google Font TTFs)
- **Display:** `Anton` (weight `400`, condensed poster impact for Monumental Hero & Section titles).
- **Body / UI Sans:** `Plus Jakarta Sans` (weights `400, 500, 600, 700` variable/subset `.woff2`, crisp geometric clarity for bilingual ID/EN reading).
- **Kanji / Editorial Quote Serif:** `Shippori Mincho` (weights `500, 700` — custom CJK character-subset `.woff2` built exclusively from glyphs present across `src/`, eliminating 55+ MB CJK bundles while preserving authentic Mincho calligraphy).
- **Type Scale & Rhythm:** Fluid `clamp()` display scale (`3.25rem` to `9.5rem` Hero, `2.4rem` to `5.4rem` Section headers) with `text-wrap: balance` on headings and `text-wrap: pretty` on prose.

### 3. Motion Language & One-Clock Discipline
- **Verb:** *Geser dan segel seperti pintu kertas fusuma dan talisman ofuda* (slide and seal like fusuma sliding paper screens and pressed paper charms).
- **Single Clock:** No standalone `requestAnimationFrame` loops (`brushWebGL.ts` exposes `tick(nowMs, idleSec)` invoked inside `gsap.ticker`), no native scroll event listeners inside animation logic.
- **Tactile Feedback (No Color-Only Primary Hovers):**
  - `.btn-ofuda`: Horizontal seal wipe (`scaleX`), slight `-2px` lift with offset hard shadow shift, and directional icon nudge inside `@media (hover: hover)`.
  - `.link-sumi`: Ink-stroke underline draw with origin reversal (`transform-origin: right` -> `left`).
- **Route Transitions (`ClientRouter` + `#curtain`):** Persistent vermilion lacquer fusuma curtain (`transition:persist="curtain"`) wipes smoothly across swaps between `/`, `/en/`, `/archive/`, and `/en/archive/`, while `#loader` runs only once per initial browser session and clears in `<= 1.5s`.
- **Reduced Motion:** Under `prefers-reduced-motion: reduce`, loader, curtain wipes, smooth scroll inertia, shader ambient drift, ScrollTrigger pins, and kinetic tickers remain static with all text at `opacity: 1`.

### 4. Section Cadence & ASCII Composition Map (Home & Archive)

```text
+-----------------------------------------------------------------------+
| <header> [油] SPIRITED AWAY  [境 · LENTERA]       [ARSIP] [ID|EN] [MENU] |
+-----------------------------------------------------------------------+
| HERO (#top, 100svh, Washi ground)                                     |
|  [Polygonal Frame 01]   [Polygonal Frame 02]   [Polygonal Frame 03]   |
|  Cursor parallax tracks across 4 dusk-to-night scenes                 |
|  <h1> SPIRITED AWAY / 千と千尋の神隠し                                |
|  [ Mulai Baca ↓ ] (.btn-ofuda)                                        |
|  [✦ TICKER STRIP — pauses on hover/focus ✦]                           |
+-----------------------------------------------------------------------+
| BRUSH THRESHOLD (#concept, Washi ground + torn paper seam)            |
|  [ 4:5 Vermilion Lacquer WebGL Canvas ] | Eyebrow + <h2> + Quote Box  |
|  [ Breathing contour + dry-brush sweep] | Lead + Body Narrative       |
|  [ Caption · Lihat Gambar Penuh ]                                     |
+-----------------------------------------------------------------------+
| FIVE-ACT DECK (#chapters, 100svh pinned Sumi theater, start:'top top')|
|  Full-bleed 16:9 Plate 01..05 + Bottom-Left Narrative Scrim + Kanji   |
|  Dwell Pause (0.6u) -> Cover Rise (1.0u) -> Dwell Pause (0.6u)        |
+-----------------------------------------------------------------------+
| CHARACTERS (#characters, Alternating asymmetric editorial spread)     |
|  Left/Right 16:10 Slanted Portrait Plate (click -> Lightbox) | Copy   |
+-----------------------------------------------------------------------+
| FAVORITE MOMENTS (#gallery, Sumi theater + user-driven Embla strip)   |
|  Header + [01 / 12] [← Kembali] [Lanjut →]                            |
|  Horizontal 16:9 Scene Cards (click -> Lightbox + arrow key stepping) |
+-----------------------------------------------------------------------+
| ALMANAC (#almanac, Vermilion grid 6/6)                                |
|  Film Fact Ledger (<dl>) + Exclusive <details> Motifs | Closing Still |
+-----------------------------------------------------------------------+
| <footer> SPIRIT AWARD DISCLAIMER · Develop by laputaa · Nav + ID|EN  |
+-----------------------------------------------------------------------+
```

### 5. Routes
- `/` — Indonesian interactive story (`id`)
- `/en/` — English interactive story (`en`)
- `/archive/` — Indonesian visual contact sheet & Aburaya production field notes (`id`)
- `/en/archive/` — English visual contact sheet & Aburaya field notes (`en`)
- `/404` — Designed *Sixth Station (第六番目の駅)* dusk rail error page with bilingual recovery links

### 6. Genericness Test
If you swap all 22 film stills and copy to a SaaS or generic agency, the polygonal Aburaya card cuts, vermilion lacquer dry-brush FBO reveal, bilingual Meiji-Taishō Kanji ledger seals, exclusive festival-gold & cinnabar ink discipline, and five-act fullscreen theater hold immediately collapse in meaning — proving the craft belongs strictly to *Spirited Away*.

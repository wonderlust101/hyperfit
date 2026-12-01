# Brand Kit: HyperFit

> **Provisional until HF-23 closes.** This records the brand as the school version has it, extracted from `src/assets/styles`. HF-23 evolves it (keeping the logo, Bebas Neue, Montserrat and the blue accent) and HF-24 turns it into tokens. Until then, use these values and do not invent new ones.

## Mood & tone

**Energetic, confident, no-nonsense.** Bold condensed headings over calm, readable body text. The gym screen is used one-handed, sweaty and between sets: big targets, high contrast, nothing to read twice.

- Strong but not aggressive
- Dense data, but never cluttered
- Plain language, British spelling, no fitness-bro copy

## Logo

- `public/images/hyperfit-icon.png` (will move to the web app's public assets and gain an SVG version in HF-23)

## Typography

| Role                | Font                             | Notes from the school version                             |
| ------------------- | -------------------------------- | --------------------------------------------------------- |
| Headings, labels    | **Bebas Neue** 400               | Uppercase display face. h1 3.25rem, h2 2.5rem, h3 1.35rem |
| Body, inputs, links | **Montserrat** (variable weight) | Line height 1.5, letter spacing 0.00625rem                |

Font files are self-hosted in `public/fonts/`. In the rebuild, load them with `next/font/local`.

Bebas Neue has no lowercase and no weights: use it only for short headings, numbers on stat tiles and labels, never for running text.

## Colour (school version)

| Use                            | Value                           | Contrast on white          |
| ------------------------------ | ------------------------------- | -------------------------- |
| Accent / primary               | `#2A3FF4`                       | 6.74:1                     |
| Accent hover / pressed         | `#192692`                       | 12.11:1                    |
| Accent light (decorative only) | `#5163FC`, `#5565F6`, `#3A52FF` | ~4.6:1                     |
| Accent tint background         | `#F0F1FF`                       | —                          |
| Ink (all text)                 | `#1D1D1B`                       | 16.88:1                    |
| Danger                         | `#DA3232`, hover `#C42D2D`      | 4.68:1 / 5.58:1            |
| Borders                        | `#DBDBDB`, `#E9E9E9`            | decorative only            |
| Muted grey                     | `#B7B7B7`                       | **2.01:1, fails for text** |
| Surface                        | `#FFFFFF`, subtle `#F8F8F8`     | —                          |

For HF-23 to settle: dark mode, a success colour, a full accent scale, a text-safe muted grey (≥ 4.5:1), and chart and muscle-map colours (the map's intensity scale needs to work for colour-blind people too).

## Shape & space (school version)

- Radius: `0.25rem` on almost everything; pill (`50rem`) for tags; circle for avatars
- Breakpoints: 30rem, 48rem, 75rem, 95rem (were max-width, desktop-first). **The rebuild is mobile-first: use min-width queries**
- No spacing scale existed. HF-24 defines one

## Imagery

- No per-exercise photos. The **SVG muscle map** is the main illustration (HF-47)
- The old stock photos in `public/images` are not carried over unless HF-23 says so

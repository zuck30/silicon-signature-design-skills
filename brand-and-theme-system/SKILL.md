---
name: brand-and-theme-system
description: Apply and extend the brand and theme system. Use when defining colors, surfaces, typography, spacing, radii, shadows, dark mode behavior, Tailwind theme tokens, generated CSS, or visual consistency across pages and components.
---

![skill preview](./screenshot.webp)

# Brand and Theme System

The visual identity is quiet, slate-based, and intentionally restrained. Brand consistency comes from shared tokens and restrained surfaces, not from adding more colors.

## Palette

Current core tokens:

| Role | Value |
| --- | --- |
| Ink | `#16191D` |
| Dark panel | `#16191D` |
| Deep slate | `#454D57` |
| Slate brand | `#55606D` |
| Muted slate | `#6B7280` |
| Light slate | `#9AA5B1` |
| Hairline slate | `#C9CED6` |
| Soft line | `#E5E7EB` |
| Canvas grey | `#F6F7F9` |
| Card grey | `#EEF0F3` |
| Soft surface | `#F5F6F8` |
| Shell grey | `#F3F4F6` |
| Inset grey | `#F7F8FA` |
| White | `#FFFFFF` |

Rules:

- One brand family, slate and ink. Do not introduce random accent colors.
- Status colors are allowed only for semantic states such as success, warning, error, interview, and offer.
- Dark panels use white or white at 70 to 80 percent opacity. Never use dark ink on ink.
- White page background plus light grey panels is the current dashboard direction.
- Hairline borders use `#E5E7EB` for structure and `#C9CED6` for signature dual edges.

## Typography

- Primary font is loaded through `next/font/local` from `src/fonts/e-mobility`.
- CSS variables point Tailwind font tokens to the local font.
- Headings use tight tracking and strong weight. Body copy stays relaxed and readable.
- Use weight, spacing, and color before adding more font sizes.
- Labels and eyebrows are uppercase, small, and letter-spaced.
- Do not mix more than two display styles on one section.

## Theme pipeline

- `src/config/theme.json` stores theme configuration.
- `scripts/themeGenerator.mjs` generates `src/styles/generated-theme.css`.
- `src/styles/main.css` imports Tailwind, plugins, generated theme, then defines component utilities and signature classes.
- Do not hand-edit generated theme output. Update source config or generator.
- Keep component classes such as `.mac-card`, `.mac-btn-primary`, `.mac-btn-secondary`, `.mac-input`, `.mac-chip`, `.dual-edge`, `.liquid-edge`, and `.liquid-glow` consistent with tokens.

## Spacing and radii

- Page sections use generous vertical rhythm, usually 64px to 96px.
- Dashboard cards use compact spacing, around 12px to 20px padding.
- Primary cards use restrained radii, around 6px to 10px.
- Most controls use 6px radii. Pills are reserved for intentionally capsule-shaped buttons, chips, and tags.
- Avoid large rounded corners on cards unless a specific marketing card calls for it.

## Imagery

- Prefer WebP for photographic and screenshot assets.
- Convert heavy PNG files with `cwebp` and delete the source PNG when it is no longer needed.
- Keep width and height attributes to prevent layout shift.
- Use `next/image` for site imagery unless an asset is already a tiny icon or needs strict raw styling.
- Do not leave unused brand or legacy images in `public/images`.

## Iconography

- Flaticon only. Use the shared `FlaticonIcon` map or direct Flaticon assets.
- Do not mix Lucide or another icon family into polished product surfaces.
- Keep icons bare unless an existing badge pattern is explicitly required.

## Verification checklist

1. Check colors against tokens; no stray hex values unless intentionally semantic.
2. Check light surfaces and dark panels for contrast.
3. Confirm typography uses the local font variables.
4. Confirm theme JSON edits regenerate CSS.
5. Confirm cards, buttons, inputs, and chips all use shared classes.
6. Confirm radii and icon styles are consistent with Silicon Signature rules.

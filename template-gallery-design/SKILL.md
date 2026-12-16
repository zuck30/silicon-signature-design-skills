---
name: template-gallery-design
description: Build searchable template galleries and preview grids in the Silicon Signature style. Use for CV template catalogs, product gallery sections, filterable card grids, hover preview actions, framed previews, and matching search bars across /templates and /product.
---

![skill preview](./screenshot.webp)

# Template Gallery Design

A focused catalog of visual templates with a consistent search experience, clean framed previews, and one primary action per card.

## Shared search pattern

The `/templates` page and `/product` Template Gallery must use the same search bar design:

- Centered container, max width around 700px
- Input plus dark slate Search button inside one framed container
- Quick search pills below for terms like Harvard, Modern, Engineer, Graduate
- Result count below the pills
- Active quick search pill uses slate fill and white text
- Clear search button in the empty state

Use dual thin hairline borders on the search container. Keep corners restrained, not oversized pills.

## Template card

Each card contains:

- Aspect ratio preview image around 1:1.414, usually A4
- `object-cover` image with gentle scale on hover
- Dark translucent hover overlay with one centered Use Template action
- Optional bottom accent bar on hover
- Clean label area below the preview when the page design calls for it

Framing:

- Outer card gets a 1px border in `#C9CED6` at 70 to 80 percent opacity.
- Add an explicit inner border span at 3px inset with `#C9CED6` at 40 to 50 percent opacity, `pointer-events-none`, and high z-index above the image.
- Do not rely on inner outline alone when preview images cover the card area.
- Corner radius stays small, around 2px to 6px.
- Do not add extra rotated planes or thick glass slabs.

## Interaction states

- Hover: slight card lift, elevated shadow, stronger outer border, preview scale.
- Hover CTA: high contrast white pill or slate button with arrow Flaticon.
- Focus-visible: clear outline on the CTA link.
- Empty query state: dashed card with query text, helpful suggestion, and clear search action.
- Keep loading and image failure predictable with fixed aspect ratio containers.

## Page layout

- `/templates` uses a centered page container with a header row containing title, subtitle, and back link.
- `/product` embeds the same gallery inside the "Professional Templates for Every Career Stage" section.
- Keep grid responsive: 1 column mobile, 2 columns tablet, 4 columns desktop.
- Page background stays quiet. Use white or grey panels from the design tokens.
- Do not mix icon families when adding arrows or controls.

## Content rules

- Template names should be short and scannable.
- Search placeholders should explain whether users can search by name, style, category, or color.
- Quick search terms should reflect real template names or common styles.
- Use commas, periods, and colons instead of em dashes or en dashes.

## Source files

- `src/app/templates/page.tsx`
- `src/layouts/components/home/TemplateGallery.tsx`
- `src/lib/data/cvTemplateGallery.ts`
- `public/cv-templates`
- `src/app/api/cv/latex-templates/route.ts`

## Verification checklist

1. Confirm `/templates` and `/product` search bars look identical.
2. Confirm the dual-edge inner border stays visible over preview images.
3. Check hover overlay CTA does not block keyboard focus.
4. Check search, quick pills, count, and empty state all update together.
5. Verify responsive grid at mobile, tablet, and desktop widths.
6. Confirm corners stay tight and no extra decorative planes appear.
7. Confirm preview images are optimized and dimensions match their containers.

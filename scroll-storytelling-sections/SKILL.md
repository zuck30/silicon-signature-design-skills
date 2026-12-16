---
name: scroll-storytelling-sections
description: Build scroll-driven marketing sections in the Silicon Signature style. Use for sticky stacked feature cards, alternating image and copy layouts, typed descriptions, scroll progress transforms, fades, image frames, and workflow storytelling on landing pages.
---

![skill preview](./screenshot.webp)

# Scroll Storytelling Sections

A narrative system where full-height cards stack, scale, and reveal as the page scrolls. Each section pairs one large visual with concise copy and a few concrete features.

## Core pattern

Use a scroll-linked wrapper with `position: sticky; top: 0; height: 100vh`. Compute scale from scroll progress so earlier cards compress slightly as later cards arrive.

```tsx
const container = useRef<HTMLDivElement>(null);
const { scrollYProgress } = useScroll({
  target: container,
  offset: ["start end", "start start"],
});

const targetScale = 1 - (total - index) * 0.04;
const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

return (
  <div ref={container} className="sticky top-0 h-screen w-full">
    <motion.div style={{ scale }} className="flex h-full w-full origin-top flex-col bg-white">
      {children}
    </motion.div>
  </div>
);
```

Important: pass the current total number of cards to the wrapper. When adding another card, the total must update so compression stays consistent.

## Alternating composition

- Each card has one visual column and one copy column.
- Alternate image left and image right by index.
- Use a wide image column around 66% to 72% and copy around 28% to 34% for visual-first cards.
- Keep vertical padding sufficient so the card breathes without clipping at shorter viewport heights.
- Copy column contains: dark slate eyebrow pill, large heading with one slate accent phrase, typed description, feature list, and one clear CTA.
- Use tight card radii and quiet surface colors. Do not over-round.

## Typed text

Reserve space for the full text with an invisible copy so typing never shifts layout.

- Start typing only when in view with `useInView(..., { once: true })`.
- Keep typing speed readable, around 16ms to 20ms per character.
- Render screen-reader text separately with `sr-only`.
- Cursor is a thin current-color block that blinks while typing and disappears when done.
- Respect reduced motion if implementing additional scroll animations.

## Image frames

- Use the Silicon Signature double hairline border around workflow images.
- One outer 1px line, a 3px gap, one inner 1px line.
- Do not add duplicate rotated glass planes.
- Corners stay tight: outer around 6px, inner around 4px, image around 3px.
- Use optimized WebP assets. Convert oversized PNG screenshots with `cwebp` and remove the source PNG when done.
- Keep `sizes`, `width`, and `height` on `next/image` to avoid layout shift.
- Use `object-contain` so UI screenshots are never cropped.

## Adding a new workflow card

1. Add the card data to the card array with eyebrow, title, accent, description, image, alt, dimensions, feature items, and action.
2. Ensure the image lives under `public/images` in WebP.
3. Keep icon assets Flaticon-only.
4. Confirm the wrapper receives the updated total card count.
5. Verify alternating direction still looks balanced.
6. Check the full-page scroll transition on desktop and mobile.

## Step cards

For short process overviews, a two-column grid of tall cards works better than sticky stacking:

- Alternate dark ink cards and light grey cards.
- Put a numbered badge in the top corner.
- Use oversized step titles with short supporting copy.
- Keep one card visually lighter and one darker to pace the page.
- On dark cards, use subtle line work or progress bars instead of decorative noise.

## White fades

Use `WhiteFades` or equivalent soft gradient masks between sections when the background changes or scroll content needs a softer transition. Keep fades pointer-events-none and never cover interactive elements.

## Source files

- `src/layouts/components/home/WhyKonnect.tsx`
- `src/layouts/components/home/HowItWorks.tsx`
- `src/layouts/components/WhiteFades.tsx`
- `src/layouts/components/home/ResumeHighlights.tsx`
- `src/styles/main.css`

## Verification checklist

1. Scroll the entire section slowly and fast; sticky handoffs should not jump.
2. Confirm total card scaling updates when cards are added or removed.
3. Check copy remains readable while cards scale.
4. Confirm images are not cropped or stretched.
5. Confirm reduced motion handling where animations are significant.
6. Test at mobile, tablet, laptop, and large desktop heights.
7. Confirm every image has double thin borders if it is part of the workflow section.

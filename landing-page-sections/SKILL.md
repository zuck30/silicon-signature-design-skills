---
name: landing-page-sections
description: Compose and refine marketing landing pages in the Silicon Signature style. Use for hero banners, feature sections, workflow storytelling, testimonials, partner logos, FAQ blocks, call-to-action bands, pricing sections, and page section ordering.
---

![skill preview](./screenshot.webp)

# Landing Page Sections

The landing page is a sequence of calm, high-contrast sections that move from promise to proof to action. Each section has one job and one primary visual idea.

## Current home composition

1. `Banner`: hero promise and primary conversion path
2. `HowItWorks`: four-step process cards
3. `WhyKonnect`: sticky scroll storytelling cards, including dashboard preview
4. `HomeTestimonials`: social proof
5. `BackedBy`: partner and ecosystem credibility
6. `HomeCallToAction`: closing conversion band
7. `KonnectFAQ`: objection handling

Keep this rhythm when adding sections. Do not place multiple heroes or repeat the same CTA in adjacent bands.

## Hero rules

- Strong single headline, short supporting paragraph, clear primary action.
- Keep secondary actions quieter than primary.
- Use one visual focus, either an interface preview or a clean typographic composition.
- Avoid stock-heavy collages unless the image is optimized and art-directed.
- Ensure mobile hero messages stay above the fold without clipped controls.

## Feature and workflow sections

- Use real product outcomes rather than abstract feature lists.
- Pair each feature card with one visual and a small set of concrete labels.
- Use tight radii and dual thin border frames when framing screenshots.
- Alternate or stack layouts slowly; do not animate everything on scroll.
- One sticky scroll system is enough for a page.

## Testimonials and proof

- Testimonials should be short, credible, and scannable.
- Use a clean swiper or carousel with quiet pagination.
- Partner logos should sit on quiet surfaces and never overpower the content.
- Prefer named roles and companies where available.

## FAQ and conversion

- FAQ answers should be direct and practical.
- Use accordion interactions with clear open states.
- Closing CTA repeats the primary promise and one action.
- Pricing cards should show one recommended path clearly.
- Keep legal and billing details readable and honest.

## Imagery and media

- Convert large screenshots to WebP. Check quality and dimensions.
- Delete unused source PNGs after conversion.
- Use meaningful alt text for informative screenshots, empty alt for decoration.
- Reserve aspect ratios to avoid layout shift.
- Keep image borders and corners aligned with the surrounding card system.

## Motion

- Use Framer Motion for scroll reveals, stacked cards, and subtle hover lifts.
- Use `viewport={{ once: true }}` for reveals.
- Respect reduced motion preferences for large animations.
- Avoid animating layout properties that cause reflow.

## Content and tone

- Use plain, confident English. Avoid hype and filler.
- Use commas, periods, and colons instead of em dashes or en dashes.
- Headlines should be short enough to read in one glance.
- Buttons should start with a clear verb and describe the outcome.

## Source files

- `src/app/page.tsx`
- `src/app/product/page.tsx`
- `src/app/pricing/page.tsx`
- `src/layouts/components/home/*`
- `src/layouts/components/audience/*`
- `src/lib/data/homepageData.ts`
- `src/layouts/components/WhiteFades.tsx`

## Verification checklist

1. Check section order and vertical rhythm from hero to footer.
2. Confirm one primary CTA per section.
3. Check mobile stacking, text wrapping, and image cropping.
4. Confirm screenshots and images are WebP and optimized.
5. Confirm scroll reveals do not jitter or hide content.
6. Check accessibility of accordions, sliders, and buttons.

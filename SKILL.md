---
name: silicon-signature-design-skills
description: Apply the Silicon Signature design language to web UI work. Use when designing or polishing cards, panels, image frames, search bars, buttons, navigation, job listings, dashboards, template galleries, or mobile docks. The signature is dual thin hairline borders, quiet grey surfaces on white canvases, restrained corner radii, Flaticon-only iconography, and selective Apple liquid glass.
---

![skill preview](./screenshot.webp)

# Silicon Signature Design

A precise UI language for interfaces that should feel engineered, quiet, and recognisable by a repeatable visual signature. The signature is not decoration. It is a small set of edge, surface, and icon rules applied consistently.

## The Signature

### 1. Dual-edge borders

The defining move is a pair of thin hairline borders with a small gap between them.

- Outer line: 1px, usually `#C9CED6` at 70 to 80 percent opacity, or a neutral border token.
- Inner line: 1px, usually `#C9CED6` at 40 to 50 percent opacity.
- Gap: 3px on cards and image frames, 4px when using an inset outline on panels, search bars, and buttons.
- Corners: tight and calm. Use 6px for primary cards, 4px for inner lines and small panels, and 3px on images when needed. Do not drift into large pill shapes unless the control is intentionally a pill.

Two implementation patterns:

```html
<!-- Card or image frame with explicit inner line -->
<div class="relative rounded-md border border-[#C9CED6]/80">
  <span
    aria-hidden="true"
    class="pointer-events-none absolute inset-[3px] rounded border border-[#C9CED6]/45"
  ></span>
  <!-- content or image -->
</div>
```

```css
/* Panels, search bars, cards, and buttons without overlay conflicts */
.surface {
  outline: 1px solid rgba(201, 206, 214, 0.45);
  outline-offset: -4px;
}
```

Rules:

- Use the explicit inner span when an image, overlay, or positioned child could hide the outline.
- Do not create two separate rotated "glass planes" behind an image. One plane with two hairline edges is the signature.
- Do not add a thick glass slab, heavy gradient fill, or double card stack to imitate this effect.
- If a card or image already has an outer border, add only the inner hairline, not another wrapper card.

### 2. Surfaces on white

The page canvas stays white. Panels and cards carry a quiet grey tint so structure reads without heavy chrome.

- Canvas: `#FFFFFF`
- Sidebar and topbar surfaces: `#F3F4F6`, `#F7F8FA`, or white when the app shell calls for it
- Cards and panels: `#EEF0F3`, `#F5F6F8`, or `#F6F7F9`
- Inner meta boxes and inputs: `#F7F8FA`
- Hairlines: `#E5E7EB` outer structure, `#C9CED6` signature edges
- Ink: `#16191D`
- Slate: `#55606D`
- Secondary ink: `#454D57`
- Muted ink: `#6B7280`

Do not leave large structural divs white on a white canvas. Give them a grey surface or a dual-edge frame so hierarchy is visible.

### 3. Flaticon-only iconography

Use the project Flaticon component or direct Flaticon assets. Do not mix Lucide, Heroicons, Font Awesome, or hand-drawn SVG icons into the same interface.

- Prefer the shared `FlaticonIcon` component when one exists.
- Tint only through the component mask API when a flat monochrome icon is needed.
- Keep icons bare. Do not wrap them in circles, rounded squares, or gradient badges unless the existing design system explicitly does so.
- Use full opacity and a darker tint for active navigation, not low-opacity ghost icons.
- Loading states can use a simple CSS spinner when a Flaticon loader would look out of place.

### 4. Restrained component rhythm

- Body and heading type follow the project font stack. Use weight and spacing before adding size variety.
- Primary actions use the existing button primitive. Secondary actions stay quiet.
- Pills are reserved for tags, status chips, and deliberately capsule-shaped controls. Most cards, search bars, and panels use tight radii.
- Avoid extra visual noise: no unnecessary gradients, no random shadows, no multiple competing containers.
- Empty states should keep the same border and surface language as populated states.

### 5. Liquid glass, used sparingly

Liquid glass is for floating navigation docks and occasional overlays, not for every card.

For a mobile dock:

- Frosted capsule with `backdrop-filter: blur(28px) saturate(190%) brightness(1.08)`
- Layered translucent white and cool blue radial highlights
- Specular top edge and a thin prismatic rim using a mask
- Soft ambient shadow with a bright inset edge
- One active glass pill with a subtle lift and press scale
- Icon labels bold, readable, and never floating on low contrast glass

Keep the dock readable. Glass should feel like light passing through a material, not like a blurry white box.

## Application Recipes

### Cards and job listings

- Outer card: tight radius, grey surface on dashboard or white on public pages, 1px border.
- Inner line: absolute inset span at 3px with `pointer-events-none`, placed above media with a high z-index.
- Content padding should exceed 3px so text never touches the inner line.
- Hover can lift gently and strengthen the outer border, but keep the inner line unchanged.

### Image frames and media panels

- One outer border plus one inner hairline at 3px.
- No extra back planes, no glass gradient slab, no large shadow.
- If the image needs emphasis, grow the image column and reduce surrounding padding before adding decoration.
- Background image heroes should place the inner hairline in a `z-20` pointer-events-none span so it stays visible over the image and overlay.

### Search bars

- Apply the dual-edge treatment to the search form container.
- Keep the input itself borderless inside the framed container.
- Keep submit buttons and quick-filter pills consistent with the same hairline language.
- Ensure dropdown panels and suggestion chips inherit the same surface tokens.

### Buttons

- Apply the dual edge to rounded buttons and button-like links.
- Preserve the project's primary and secondary button primitives.
- On dark nav bars, do not add the outline to every nav item. Keep the normal links clean and apply the dual edge only where the product explicitly calls for it.
- Do not add outlines to bare icon buttons such as collapse, close, or menu controls. Those controls should stay as clean icons.

### Mobile bottom navigation

- Use the liquid glass dock recipe.
- Keep the bar and the active item visually distinct.
- Use a More item to open the full navigation drawer when the sidebar is hidden on mobile.
- Bold navigation labels and icon contrast in both desktop and mobile navigation.
- When dual edges are requested on the dock, apply them to the dock container only, not to every icon button inside it.

## Common Mistakes to Avoid

- Wrapping icons in circular or rounded badges when the user wants bare Flaticon icons.
- Adding two tilted glass planes behind images. The request is one plane with two thin edges.
- Making cards or buttons heavily rounded by default.
- Leaving white cards on a white canvas with no surface differentiation.
- Mixing icon families.
- Adding dual edges to the normal public navbar links.
- Applying dual edges to rounded icon-only controls.
- Forgetting overlays and z-index: an outline can disappear behind a fill image or video, so use an explicit inset span.
- Using thick borders, large shadows, and busy gradients to fake sophistication.
- Writing em dashes or en dashes in UI copy, docs, or comments. Use commas, periods, colons, or parentheses.

## Verification Checklist

Before finishing a UI task:

1. Check the page at desktop and narrow mobile widths.
2. Confirm the canvas is intentionally white or grey and that panels separate clearly from it.
3. Confirm every requested card, image frame, search bar, and button has the dual hairline treatment, including states covered by overlays.
4. Confirm the public navbar was not accidentally decorated unless requested.
5. Confirm all icons come from the project's Flaticon set and are not wrapped in unwanted circles.
6. Confirm corner radii stay tight and consistent.
7. Check empty, loading, hover, active, and error states.
8. Run typecheck and lint before committing.
9. Keep commit messages direct and free of em dashes.

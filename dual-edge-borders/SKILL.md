---
name: dual-edge-borders
description: apply the dual-edge border treatment to cards, panels, image frames, search bars, buttons, and tables. use when a ui needs a pair of thin hairline borders with a small gap between them.
---

![skill preview](./screenshot.webp)

# dual-edge borders

dual-edge borders are one repeatable edge treatment: a pair of thin hairline borders with a small gap between them. this skill applies only that treatment. preserve the existing colors, typography, icons, surfaces, radii, shadows, and motion unless the request explicitly asks to change them.

## the rule

- outer line: 1px, `#C9CED6` at 70 to 80 percent opacity, or the project's neutral border token.
- inner line: 1px, `#C9CED6` at 40 to 50 percent opacity.
- gap: 3px on cards and image frames, 4px when using an inset outline on panels, search bars, and buttons.
- corners: tight and calm. use 6px for primary cards, 4px for inner lines and small panels, and 3px for images when needed. do not drift into pill shapes unless the control is already intentionally a pill.

## implementation

### cards and frames with overlays

use an explicit inset span when an image, overlay, or positioned child could hide the inner line. place the inner span above media with a high z-index.

```html
<div class="relative rounded-md border border-[#C9CED6]/80">
  <span
    aria-hidden="true"
    class="pointer-events-none absolute inset-[3px] z-10 rounded border border-[#C9CED6]/45"
  ></span>
  <!-- content or image -->
</div>
```

### panels, search bars, and buttons

use an inset outline when nothing will cover it.

```css
.surface {
  outline: 1px solid rgba(201, 206, 214, 0.45);
  outline-offset: -4px;
}
```

## rules

- one outer border and one inner hairline. do not add a wrapper card, a second back plane, rotated glass planes, a thick glass slab, or heavy gradients to imitate the effect.
- if the component already has an outer border, add only the inner hairline. do not add another outer wrapper.
- keep content padding larger than the gap so text never touches the inner line.
- keep the inner line visible across hover, focus, active, and disabled states.
- keep the existing button primitives. on dark nav bars do not outline every nav link. do not add dual edges to bare icon buttons such as close, collapse, or menu controls unless explicitly requested.
- this skill does not change surfaces, fonts, icon families, theme colors, liquid glass, shadows, or layout unless the request asks for those changes too.

## where to apply it

### cards and listings

- outer border on the card, inner hairline inset by 3px or an inset outline at -4px.
- content padding exceeds the gap. hover can strengthen the outer border, but the inner line stays unchanged.

### image frames and media panels

- one outer border plus one inner hairline at 3px, or padding 3px with an inner outline.
- if the image or video is absolute or has an overlay, place the inner hairline above it with `pointer-events: none` and a higher stacking order.

### search bars

- apply the treatment to the search form container. keep the input borderless inside the frame.
- keep submit buttons and filter chips in the same hairline language.

### buttons

- apply the outer border and inset outline to rounded buttons and button-like links when requested.
- preserve the existing primary and secondary button primitives and states.
- do not add outlines to bare icon-only controls unless explicitly requested.

### tables and panels

- frame the table or panel container with the outer border and inset outline so rounded corners and scrolling stay intact.
- keep cell borders quiet. the dual edge belongs to the container, not every cell.

## common mistakes

- wrapping icons or controls in new containers just to draw the second line.
- using two separate rotated glass planes behind an image.
- making cards or buttons heavily rounded by default.
- hiding the inner line behind a fill image, video, or overlay.
- adding thick borders, large shadows, or busy gradients to fake sophistication.
- restyling unrelated surfaces, fonts, colors, or icons when only the dual edge was requested.

## verification checklist

1. check desktop and narrow mobile widths.
2. confirm every requested card, panel, image frame, search bar, button, and table has both the outer line and the inner line.
3. confirm the inner line stays visible over images, videos, overlays, and hover states.
4. confirm corners are tight and consistent.
5. confirm no unrelated colors, fonts, icons, spacing, or layout were changed.
6. check the component at rest, hover, focus, active, and disabled states.

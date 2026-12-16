---
name: apple-liquid-glass-ui
description: Build Apple-style liquid glass UI surfaces for floating docks, navigation, modal controls, buttons, popups, and install prompts. Use when an interface needs frosted translucency, specular rims, soft refraction, and restrained liquid motion instead of flat blur boxes.
---

![skill preview](./screenshot.webp)

# Apple Liquid Glass UI

Liquid glass should look like a physical material with light passing through it. It is not a white card with `backdrop-blur`.

## When to use

- Floating mobile bottom navigation docks
- Modal close controls and overlay dismiss buttons
- Install prompts, conversion popups, and payment or auth cards
- Primary call-to-action buttons with animated rim light
- Small floating chrome that needs to separate from busy content

Do not turn every card into glass. Use it for floating or layered controls, then keep normal cards quiet.

## Glass anatomy

A convincing liquid glass surface has five layers:

1. **Frosted body**: translucent white or cool grey gradient with `backdrop-filter: blur(24px to 32px) saturate(180% to 200%) brightness(1.05)`.
2. **Specular rim**: 1px bright border or masked gradient border that reads like light catching the edge.
3. **Inner volume**: inset top highlight, soft bottom shade, and a faint inner glow.
4. **Drifting highlight**: a slow radial sheen that moves across the surface.
5. **Ambient shadow**: a wide soft shadow under the object plus a tighter contact shadow.

## Dock recipe

```css
.liquid-dock {
  border-radius: 28px;
  background:
    linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.82) 0%,
      rgba(255, 255, 255, 0.46) 36%,
      rgba(242, 246, 251, 0.38) 62%,
      rgba(255, 255, 255, 0.56) 100%
    );
  backdrop-filter: blur(28px) saturate(190%) brightness(1.08) contrast(1.02);
  -webkit-backdrop-filter: blur(28px) saturate(190%) brightness(1.08) contrast(1.02);
  border: 1px solid rgba(255, 255, 255, 0.82);
  box-shadow:
    0 22px 46px -18px rgba(22, 25, 29, 0.38),
    0 10px 22px -14px rgba(22, 25, 29, 0.28),
    inset 0 1px 1px rgba(255, 255, 255, 0.98),
    inset 0 10px 22px rgba(255, 255, 255, 0.28),
    inset 0 -12px 24px rgba(85, 96, 109, 0.09);
}
```

Use a masked gradient ring for a prismatic edge instead of doubling the border. Keep the rim thin.

## Motion rules

- Sheen animations should be slow, 8s to 12s, and low contrast.
- Press feedback should be short and physical, usually `scale(0.93)` to `scale(0.97)`.
- Hover on glass should raise contrast or brightness, not jump in size.
- Respect `prefers-reduced-motion: reduce` by disabling sheen, wobble, and morph animations.
- Do not animate blur radius every frame.

## Liquid buttons

Use a wraparound glow ring, a solid inner button, and one arrow or icon. The rim can animate with a moving linear gradient, but the button text must stay high contrast.

```css
.liquid-glow::before {
  content: "";
  position: absolute;
  inset: -3px;
  z-index: 0;
  border-radius: inherit;
  padding: 3px;
  background: linear-gradient(
    120deg,
    #16191d 0%,
    rgba(22, 25, 29, 0.35) 16%,
    rgba(255, 255, 255, 0.95) 32%,
    rgba(85, 96, 109, 0.75) 48%,
    #16191d 64%,
    rgba(255, 255, 255, 0.6) 80%,
    rgba(22, 25, 29, 0.35) 92%,
    #16191d 100%
  );
  background-size: 220% 220%;
  -webkit-mask-image: linear-gradient(#000 0 0), linear-gradient(#000 0 0);
  -webkit-mask-clip: content-box, border-box;
  -webkit-mask-composite: xor;
  mask-image: linear-gradient(#000 0 0), linear-gradient(#000 0 0);
  mask-clip: content-box, border-box;
  mask-composite: exclude;
  animation: liquid-edge-flow 9s ease-in-out infinite;
  pointer-events: none;
}
```

## Layout and contrast

- Keep labels bold and dark enough on light glass.
- Dark glass is acceptable for overlay controls, but primary text must remain readable without hover.
- Avoid glass panels behind long dense forms. Use a quiet solid surface for reading.
- Keep glass corners capsule-like only for docks and pills. Modal cards and panels should use tighter radii.
- On mobile, account for safe area insets and keep dock controls at least 44px tall.
- Use `pointer-events-none` for decorative sheen and rim layers.

## Source patterns in this workspace

- `src/styles/main.css`: `.liquid-edge`, `.liquid-glow`, `.liquid-close`, `.bottom-nav` recipes
- `src/layouts/components/ui/LiquidButton.tsx`
- `src/layouts/components/ui/BottomNav.tsx`
- `src/layouts/components/InstallPrompt.tsx`
- the popup component under `src/layouts/components/ui/`
- `src/layouts/partials/Header.tsx` overlay surfaces

## Verification checklist

1. Check the glass on both white and busy backgrounds.
2. Confirm text contrast in default, hover, focus, and active states.
3. Confirm only one rim and one sheen layer exist, without stacked duplicate planes.
4. Check mobile safe areas and touch target sizes.
5. Confirm reduced motion disables decorative animation.
6. Confirm raster images use WebP or optimized formats and do not block first paint unnecessarily.

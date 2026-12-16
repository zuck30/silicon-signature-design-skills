---
name: flaticon-icon-system
description: Use the Silicon Signature Flaticon icon convention. Use whenever adding, replacing, or reviewing icons in navigation, cards, buttons, jobs, dashboards, download pages, or marketing sections. Covers the shared FlaticonIcon map, tinting, sizing, active states, and avoiding icon-family mixing.
---

![skill preview](./screenshot.webp)

# Flaticon Icon System

The project uses Flaticon icons exclusively. Consistency of icon family matters more than finding a bespoke icon for every action.

## Core rule

Use `FlaticonIcon` from `src/layouts/components/ui/FlaticonIcon.tsx` or a direct Flaticon asset from the same family. Do not mix Lucide, Heroicons, Font Awesome, or custom SVG icons into product surfaces.

## Shared component

`FlaticonIcon` exposes:

- `name`: key from the icon map
- `size`: pixel size
- `className`: layout and sizing classes
- `tint`: optional monochrome color via CSS mask

When `tint` is provided, the component renders a span using the icon as a CSS mask. This makes color states easy but flattens multicolor icons. When the original Flaticon colors are desired, omit `tint` and render the image directly.

## Icon map

Maintain all new icon aliases in `FLATICON_MAP`.

Current common keys include:

- Navigation: `dashboard`, `jobs`, `my-cv`, `applications`, `skill-gap`, `folder`, `settings`, `logout`
- Account: `user`, `mail`, `lock`, `notifications`
- Jobs: `briefcase`, `bookmark`, `company`, `calendar`, `salary`
- Actions: `search`, `arrow-right`, `arrow-left`, `close`, `menu`, `check`, `copy`, `download`, `save`, `edit`
- Sidebar: `sidebar-open`, `more-mobile`

Before referencing a file path or CDN URL, confirm the asset exists or the existing map already uses it. Do not silently link deleted local icons.

## Sizing and layout

- Standard inline icon: 14px to 18px.
- Card or metadata icon: 14px to 20px.
- Header or button icon: 16px to 20px.
- Large empty-state icon: 32px to 44px.
- Keep icon and adjacent text vertically aligned with flexbox.
- Use `object-contain` so icons never stretch.
- Do not wrap icons in circles or rounded badges unless the existing component explicitly calls for it.
- Keep icon-only buttons as clean icon controls with an accessible label.

## Color and active states

- Inactive nav icons may use slate `#454D57`.
- Active nav icons use ink `#16191D` or brand slate with full opacity.
- Do not use low opacity such as `opacity-55` for nav icon contrast. Use tint and full opacity.
- On dark or colored buttons pass white tint only when the button background requires it.
- Keep the source icon recognizable. Avoid changing multicolor icons to flat masks when color carries meaning.

## Sizing examples

```tsx
<FlaticonIcon
  name="map-pin"
  size={14}
  tint="#55606D"
  className="h-3.5 w-3.5 object-contain"
/>
```

```tsx
<FlaticonIcon
  name="company"
  size={36}
  className="mt-0.5 h-9 w-9 shrink-0 object-contain opacity-80"
/>
```

## Loading states

When no suitable Flaticon loader exists, use a small CSS spinner instead of importing a Lucide loader.

```tsx
<span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
```

## Auditing

Search for forbidden icon imports and inline SVG icon components before finishing:

```bash
rg -n "lucide-react|react-icons|fontawesome|heroicons" src
```

Some legacy areas may still contain old icons, but any new or edited surface should use Flaticon only.

## Source files

- `src/layouts/components/ui/FlaticonIcon.tsx`
- `src/layouts/components/ui/Sidebar.tsx`
- `src/layouts/components/ui/BottomNav.tsx`
- `src/layouts/components/jobs/*`
- `public/icons/flaticon`

## Verification checklist

1. Every icon in the edited surface comes from the Flaticon map or Flaticon CDN.
2. All referenced icon keys exist in the map and resolve to a valid asset.
3. Tinted icons use the correct color for background and state.
4. Icons are not wrapped in unwanted circles or rounded badges.
5. Icon size and alignment match adjacent text.
6. Active states are clear and accessible.
7. Loading indicators do not introduce a different icon library.

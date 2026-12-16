---
name: dashboard-shell-design
description: Build and refine dashboard shells in the Silicon Signature style. Use for authenticated app layouts with a collapsible desktop sidebar, mobile drawer and bottom dock, quiet surfaces, dashboard cards, stats, list rows, settings panels, and responsive content widths.
---

![skill preview](./screenshot.webp)

# Dashboard Shell Design

A calm, macOS-inspired workspace shell. The structure is quiet, surfaces are light grey on white, and navigation stays accessible on every screen size.

## Core architecture

- Root container fills `100svh`, uses `overflow-hidden`, and applies the `mac-ui` theme wrapper.
- Desktop sidebar is fixed width, collapsible, with the collapsed state persisted in local storage.
- Mobile sidebar becomes a fixed drawer with a backdrop and closes on link activation.
- Mobile bottom nav exposes primary destinations and a More action that opens the full drawer.
- Topbar remains simple and white. Do not reintroduce a breadcrumb unless the product asks for it.
- Main content scrolls independently from the shell and owns page padding.

Source files:

- `src/app/dashboard/layout.tsx`
- `src/layouts/components/ui/Sidebar.tsx`
- `src/layouts/components/ui/DashboardTopbar.tsx`
- `src/layouts/components/ui/BottomNav.tsx`
- `src/styles/main.css`

## Sidebar rules

- Desktop open width is about 260px. Collapsed width is about 76px.
- Persist collapse state with `useSyncExternalStore` or an equivalent hydration-safe store.
- Use one clean door icon for both open and close controls. Do not wrap sidebar toggle or logout icons in circular or bordered badges.
- Keep active nav links visually distinct with a quiet grey fill and strong text.
- Nav links and icons are bold in both desktop and mobile navigation. Active icons use full opacity and darker tint.
- The sidebar profile footer links to profile and shows name, email, avatar, and sign out.
- Collapsed sidebar should show icon-only nav with tooltips and no New CV button unless explicitly requested.
- Mobile drawer must include every sidebar section, including Settings and admin links, even when bottom nav only shows a subset.

## Bottom dock rules

- Bottom nav is visible below `lg` and hidden on desktop.
- Remove Settings from the dock; Settings lives in the More drawer.
- The More item uses the requested Flaticon and opens the mobile sidebar drawer.
- Bottom nav uses the liquid glass dock treatment from `apple-liquid-glass-ui`.
- Admin dock can include Admin and More in addition to primary mobile items.

## Surfaces and tokens

- Page canvas stays white in the current light theme.
- Cards and panels use light grey such as `#EEF0F3` or `.mac-card`.
- Sidebar and shell chrome can use `#F3F4F6` or white depending on page context.
- Inputs, chips, and secondary buttons use quiet grey surfaces instead of stark white when the canvas is white.
- `.mac-card` contains the card border, radius, shadow, and optional dual-edge outline.
- Use `.mac-card-tight` for tighter 6px corners in dense areas such as jobs pages.
- Keep corner radii restrained. Use pills only for genuinely capsule-shaped controls.

## Buttons and inputs

- `.mac-btn-primary`: slate filled pill or rounded action with inset highlight and subtle outer glow.
- `.mac-btn-secondary`: quiet bordered action with grey background.
- `.mac-input`: compact 34px control with 6px radius, muted grey background, and accessible focus ring.
- `.mac-chip`: compact metadata chip.
- `.mac-icon-badge`: small icon container used only when the existing design calls for it. Do not invent new circular icon wrappers.
- Add dual-edge outlines on dashboard buttons and panels through the shared CSS rules, not by repeating one-off styles.

## Responsive width

- Standard dashboard pages use a centered max width near `1040px`.
- Dense pages like jobs can opt into full width when needed. The shell should support route-aware container width without duplicating layouts.
- On mobile, reserve bottom padding for the dock and safe area.
- Use `min-w-0` on flex children and grid children that contain long text.

## State and data loading

- Fetch dashboard widgets in parallel with `Promise.all`.
- Check each response independently so one failed widget does not blank the page.
- Show skeletons for loading and useful empty states with a primary path forward.
- Admin accounts redirect away from the user dashboard in the current product.

## Verification checklist

1. Test desktop expanded and collapsed sidebar states.
2. Test mobile drawer from both the top bar menu button and bottom nav More action.
3. Confirm every sidebar link closes the mobile drawer after navigation.
4. Check active states for nested routes such as `/dashboard/jobs/[slug]`.
5. Confirm no horizontal overflow at 320px, 390px, 768px, 1024px, and 1440px.
6. Confirm surfaces, outlines, and icons match the Silicon Signature language.

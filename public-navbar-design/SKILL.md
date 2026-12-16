---
name: public-navbar-design
description: Preserve and extend the public product navbar exactly as it looks in the product. Use when editing the marketing header, announcement bar, centered dark nav dock, active nav states, language toggle, account dropdown, overlay menu, download button, mobile menu, or navbar behavior across public pages.
---

![skill preview](./screenshot.webp)

# Public Navbar Design

The public navbar is a fixed transparent header with a separate announcement strip above a centered dark pill dock. It should stay visually exact. Do not redesign it into a grey dashboard topbar or add decoration to normal nav links.

## Structure and visibility

- Root is a fixed full-width `<header>` at top, high z-index, with `pointer-events-none`.
- The inner interactive wrappers restore pointer events.
- Header is hidden on `/dashboard/*` and `/cv-builder/*`.
- The main bar is transparent and spans up to `1600px` with horizontal padding of `16px` on mobile and `32px` on `md`.
- Main bar height is `64px` mobile and `72px` desktop.
- Logo sits on the left. The dark navigation dock sits to the right on smaller screens and is absolutely centered on `xl` screens.
- On dark pages (`/pricing`, `/login`, `/register`) the logo is inverted with `brightness-0 invert`.

Source file:

- `src/layouts/partials/Header.tsx`
- `src/layouts/components/Logo.tsx`
- `src/layouts/components/LanguageToggle.tsx`
- `src/config/menu.json`

## Announcement banner

- Sits above the main bar as its own opaque strip with `#F6F7F9` background and ink text.
- Text is `12px` mobile and `13px` on desktop, with vertical padding around `10px`.
- The banner is a horizontal marquee animated over `25s` linear infinite.
- The marquee contains duplicated links to `/product` using the translated `nav.banner` string.
- Link text is underlined with offset and dark decoration, changing hover color to `#55606D`.
- A close button sits at the right using the Flaticon close asset, black via `brightness-0`.
- Banner collapses with height and opacity animation using `0.35s` ease `[0.16, 1, 0.3, 1]`.
- Banner hides after scroll position passes `40px` and also hides while the full overlay menu is open.

## Centered dark navigation dock

The nav dock is a dark rounded rectangle:

- Background `#2A2A2A`
- Padding `6px`
- Radius `12px` (compact rounded rectangle, not a pill)
- Subtle `shadow-sm`
- Desktop centered absolute positioning at `xl`
- Contains desktop nav links, a divider, session controls, language toggle, and overlay menu button

### Desktop nav links

- Only shown at `xl`.
- Filtered from `menu.json`: About Us, Contact, FAQ, and Backed By are hidden from the desktop dock.
- Visible order: Home, Jobs, Guide, Product, Skill Gap, Pricing, then Download.
- Each link uses `14px` on smaller screens and `15px` on `xl`, medium weight, tight rounded corners (`rounded-md`).
- Inactive: light grey `text-gray-300`, hover white text and `bg-white/5`.
- Active: black background, white text, `shadow-md`.
- Guide link performs a full page navigation to `/guide`.
- Nav links stay clean. Do not add the dual-edge outline to normal navbar links.

### Download button

- Download is a button, not a route link, in the main dock. It triggers the PWA install flow.
- It matches the nav link typography and dark hover state.
- It is the only item in the public navbar that carries the dual-edge hairline outline.
- If installation is accepted, show a success toast.
- If iOS, show Share then Add to Home Screen instructions.
- If dismissed, show a calm info toast.
- Otherwise explain that installation is already present or point to browser install instructions.

### Logged-out controls

- Login is a text link with muted grey text, hover white and `bg-white/5`.
- Register uses black fill, white text, rounded-md, shadow, and a subtle hover lightening.
- Both are hidden below `sm`; mobile uses the overlay menu instead.

### Logged-in control

- Shows a Flaticon user icon and first name.
- User icon is inverted white with `brightness-0 invert`.
- Trigger is transparent with grey text, white hover text and `bg-white/5`.
- Dropdown is a white panel, `240px` wide, right aligned, tight `rounded-md`, thin black border, and strong shadow.
- Dropdown sections: signed in as label in uppercase 10px, email, Dashboard link, Admin link for admins, My Profile, Settings, divider, Sign Out in red.
- Dropdown items use Flaticon icons at 16px with muted slate text and hover slate background.
- Click outside closes the dropdown. Route change also closes it.

## Language toggle

- Hidden below `sm` unless forced visible through props.
- Outer frame has a thin slate gradient border and `rounded-lg`.
- Inner control is dark `#111111` with `rounded-md` overflow hidden.
- A white glossy indicator slides between Swahili and English using spring motion.
- Swahili and English icons are Flaticon flag assets.
- Accessible labels describe switching language.

## Overlay menu button

- Always visible in the dock on mobile and desktop.
- `44px` by `44px`, transparent background, no border, rounded-lg hover surface.
- Uses the Flaticon menu icon and close icon, inverted white.
- Spring hover scale `1.12`, tap scale `0.92`.
- While the menu is open, page body scroll is locked.

## Full overlay menu

The overlay is a separate opaque surface under the main bar, not a transparent full-screen scrim.

- Margin inline `12px` mobile and `20px` desktop, top margin `8px`.
- Tight radius around `6px`.
- White background with thin black border and large soft shadow.
- Height constraints: min height `75vh`, max height `calc(100vh - 140px)`, scrollable.
- Background image uses `opportunity-tower-1.png` at 20 percent opacity with a white 75 percent veil over it.
- Content max width `1600px`, horizontal padding `24px` mobile and `40px` desktop, vertical padding `64px` to `80px`.
- Opens with `0.25s` opacity and y-translate animation.

### Link columns

- Links split into two columns across a 12-column layout: first half in 5 columns, second half in 4 columns.
- Link typography is `32px` mobile, `38px` tablet, `42px` large desktop, light weight, tight leading.
- Each link pairs a Flaticon icon at 40px to 48px with translated label text.
- Hover moves color to brand slate and scales icon slightly.

### Explore card

- Third column is a dark promotional card in the 3-column slot.
- Background `#16191D`, border `#55606D`, small radius, min height `340px`.
- Uses `liquid-edge` animated rim and a faint bot image background at low opacity.
- Displays a white Flaticon talk icon, explore heading, short description, and a Build CV Now CTA.
- CTA is wrapped in a dark dock style pad and uses black button fill with AI Flaticon icon.

### Menu footer

- Logged-out menu shows Login and Register as liquid glow pills.
- Download appears as a black liquid glow pill with the download Flaticon.
- Bottom marquee repeats the brand line with Flaticon banner icons, black filtered.
- Social links sit at bottom right as circular liquid-edge buttons with Flaticon social icons and hover scale.

## Mobile behavior

- Desktop links are hidden below `xl`.
- Mobile has logo on the left and the dark dock with the overlay menu button on the right.
- The overlay menu is the primary navigation on phones.
- Keep overlay scroll inside its own max-height container and do not allow background page scroll.

## Icon rules

- Flaticon only.
- Use local Flaticon assets from `public/icons/flaticon` where available.
- Do not introduce Lucide or inline SVG icons into the navbar.
- Do not wrap nav icons in circular badges.
- Keep the Download button as the only dual-edge element in the main navbar.

## Copy and localization

- All user-facing labels come from `useLanguage` translation keys.
- English and Swahili labels must both be preserved.
- Use commas, periods, and colons instead of em dashes or en dashes.
- Do not change the existing nav order or hidden desktop items without an explicit request.

## Verification checklist

1. Confirm header hides on dashboard and CV builder.
2. Confirm announcement marquee scrolls, links to `/product`, closes, and hides after scroll and while menu is open.
3. Confirm desktop dock is centered at `xl` and nav active states match route.
4. Confirm only Download has the dual-edge treatment in the navbar.
5. Confirm logged-in dropdown and logged-out login/register states.
6. Confirm language toggle slides and switches labels.
7. Confirm overlay menu columns, promo card, marquee, social links, and body lock.
8. Confirm mobile shows logo plus menu dock button and overlay menu navigation.
9. Confirm no Lucide icons or unintended circular icon wrappers were introduced.

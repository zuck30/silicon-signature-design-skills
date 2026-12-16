---
name: pwa-install-and-offline-experience
description: Design and improve a progressive web app install and offline experience. Use for install prompts, the download page, service worker caching, offline page, manifest icons, app shortcuts, installation analytics, and shareable install links.
---

![skill preview](./screenshot.webp)

# PWA Install and Offline Experience

Make installing the app feel as polished as the product itself, without requiring an app store.

## Core pieces

- Web app manifest with public marketing and private authenticated routes handled appropriately
- Service worker for offline public pages and static assets
- Install prompt component for compatible browsers
- Dedicated `/download` page with instructions for Android/Chrome and iPhone/Safari
- Offline fallback page
- Install event analytics and optional install count
- Shareable download link copy action

Source files:

- `src/app/manifest.ts`
- `public/sw.js`
- `src/layouts/components/InstallPrompt.tsx`
- `src/layouts/components/PWAProvider.tsx`
- `src/layouts/components/PWAInstallProvider.tsx`
- `src/app/download/page.tsx`
- `src/app/offline/page.tsx`
- `public/icons/pwa/*`

## Install prompt behavior

- Capture `beforeinstallprompt` and present install at a sensible moment, not immediately on first paint.
- Detect iOS and show clear Share then Add to Home Screen instructions.
- Respect dismissed state so prompts do not nag on every visit.
- Show success, cancelled, and unsupported states clearly.
- Provide a toast or inline confirmation when installation is triggered.
- Keep the prompt visually aligned with product surfaces and glass rules.

## Download page

- Use a centered install card with app icon, clear heading, short value proposition, and one primary install action.
- If already installed, change primary action to Open the app.
- Include install count social proof only when data exists.
- Share section displays the current origin download URL and has a copy button with copied feedback.
- Step cards explain Android/Chrome and iPhone/Safari separately.
- Icons are Flaticon only.
- Apply the Silicon Signature border system to install and step cards.

## Service worker policy

- Public marketing pages: network-first with cached fallback.
- Signed-in dashboard, builder, auth, and API requests: never cache private content.
- Hashed static assets and fonts: cache-first.
- Images and icons: stale-while-revalidate.
- Offline page caches its required styles and scripts during installation.
- Keep cache versioning explicit and bump version when cache assumptions change.

## Manifest

- Include app name, short name, start URL, display mode, theme color, background color, and icons.
- Include 192px, 512px, maskable 512px, and Apple touch icon.
- Keep icon files optimized and non-empty.
- Ensure shortcuts point only to public or correctly protected routes.

## Analytics and consent

- Use simple events for install prompt shown, accepted, dismissed, and app installed where supported.
- Do not block install flow on analytics failures.
- Install count endpoint failures are non-fatal.

## Verification checklist

1. Check manifest icons load on mobile and desktop.
2. Test install card, share copy, and installed state on `/download`.
3. Confirm offline fallback still renders styled when network is disabled.
4. Confirm private dashboard and auth routes are never served from cache.
5. Confirm service worker updates clear stale assets predictably.
6. Confirm all icons and card edges follow Silicon Signature rules.

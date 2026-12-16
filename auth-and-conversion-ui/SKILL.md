---
name: auth-and-conversion-ui
description: Design and implement authentication and conversion surfaces. Use for login, register, password reset or magic-code help, install and PWA prompts, popups, toasts, pricing cards, and other high-intent onboarding or conversion UI.
---

![skill preview](./screenshot.webp)

# Auth and Conversion UI

High-intent surfaces should remove doubt. They use the same brand palette as the rest of the product, with stronger visual focus, clear primitives, and minimal distractions.

## Auth screens

- Login and register are focused single-task pages.
- Use dark or high-contrast typographic presentation only where the existing page supports it.
- Primary submission button is full width and clearly states the action.
- Secondary methods, such as Google or other auth providers, are visually quieter.
- Provide a clear link between login and register.
- Preserve `callbackUrl` safely and route users back to the page they intended to visit.
- Show loading, invalid credentials, network failure, and success states clearly.
- Inputs have labels, autocomplete hints, and visible focus states.

Source files:

- `src/app/(auth)/login/page.tsx`
- `src/app/(auth)/register/page.tsx`
- `src/app/help/sign-in/page.tsx`
- `src/app/copy-code/page.tsx`
- `src/layouts/components/ui/PasswordInput.tsx`

## Conversion popups

- Show one idea per popup with one primary action and one easy dismiss.
- Do not block the whole page with multiple competing prompts.
- Use local storage or server state to avoid repeating a dismissed prompt.
- Keep popup copy short and product-specific.
- Use liquid glass or liquid edge treatment selectively, not on every popup simultaneously.
- Respect reduced motion and mobile viewport constraints.

Source files:

- the popup component under `src/layouts/components/ui/`
- `src/layouts/components/InstallPrompt.tsx`
- `src/layouts/components/PWAInstallProvider.tsx`
- `src/layouts/components/PWAProvider.tsx`

## Toasts

- Use toast for fast feedback: saved, copied, installed, export started, error.
- Keep toast copy short and specific.
- Do not use a toast for information the user must act on; use inline UI for errors that require recovery.

Source files:

- `src/layouts/components/ui/Toast.tsx`

## Pricing and plan cards

- Show the recommended plan first or mark it clearly if multiple plans exist.
- Use one price hierarchy and clear unit labels.
- Avoid hiding billing terms in tiny text.
- Primary CTA should describe the next step.
- Coming soon or disabled plans must look intentionally unavailable, not broken.

Source files:

- `src/app/pricing/page.tsx`
- `src/layouts/partials/CallToAction.tsx`
- `src/layouts/components/home/HomeCallToAction.tsx`

## Visual language

- Follow the brand slate palette.
- Use tight radii on cards and panels. Pills are for primary capsule buttons or compact tags only.
- Use dual thin hairline borders on cards and buttons where the Silicon Signature system applies.
- Use Flaticon icons only.
- Do not wrap icons in decorative circles.
- Ensure dark sections have sufficient contrast and focus rings.

## Verification checklist

1. Test form validation, loading, error, and success paths.
2. Confirm callback URLs are preserved and safe.
3. Check keyboard navigation and focus visibility.
4. Confirm popups do not reappear after dismiss unless intended.
5. Confirm no layout shift on mobile when keyboard opens.
6. Confirm pricing and agreement copy matches actual product behavior.
7. Confirm icons and borders follow the shared design system.

---
name: kenja-chat-widget
description: Design and refine the Kenja AI chat companion widget. Use for floating chat launchers, chat panels, message bubbles, suggested prompts, loading states, bilingual controls, mobile chat layouts, and interactions connected to the chat API.
---

![skill preview](./screenshot.webp)

# Kenja Chat Widget

Kenja is the product's floating career assistant. The widget should feel present but not intrusive, friendly but product-focused, and readable on both mobile and desktop.

## Entry point and layout

- Floating launcher anchored bottom-right with safe offsets on mobile.
- Launcher uses a clean Flaticon asset or brand mark and accessible label.
- Chat panel opens above the launcher, fits within viewport, and does not cover critical navigation on mobile.
- Respect mobile keyboard and safe area insets.
- Close and minimize actions use bare icons without extra circular backgrounds unless already part of the design.

## Conversation UI

- Message bubbles distinguish user and assistant with calm surface contrast.
- Assistant messages support markdown and links when the API returns them.
- Show timestamps or status only when useful.
- Provide starter prompts or quick actions before the first message.
- Show typing or thinking state clearly without jumping layout.
- Errors show a short recovery message and allow retry.
- Keep the composer pinned at the bottom of the panel.

## Scope and copy

Kenja only answers product, CV, cover letter, job search, interview, and career questions. Keep the assistant honest about product features and pricing.

- Use plain, concise language.
- Match the user's English or Swahili preference when language context supports it.
- Link to relevant product pages such as pricing, templates, jobs, or dashboard where helpful.
- Do not invent account data or promise unavailable actions.

## Accessibility

- Launcher and close controls need aria-labels.
- Chat panel behaves as a dialog with focus management.
- Enter sends when appropriate and Shift+Enter inserts newline.
- Live region announces new assistant responses when practical.
- Color is not the only cue for message state.

## Visual tokens

- Use brand slate `#55606D` and ink `#16191D`.
- Keep surfaces quiet. Do not turn the chat panel into a neon widget.
- Match card radii and border rules with the surrounding page.
- Use Flaticon icons only.
- Use the same motion restraint as other overlays, with reduced motion support.

## Source files

- `src/layouts/components/chat/KenjaChat.tsx`
- `src/layouts/components/LanguageToggle.tsx`
- `src/context/LanguageContext.tsx`
- `src/app/api/chat/message/route.ts`
- `supabase/functions/kenja-chat/index.ts`

## Verification checklist

1. Test open, close, send, retry, and keyboard behavior.
2. Check mobile height with keyboard open.
3. Verify links inside messages work and route correctly.
4. Confirm language toggles behave consistently.
5. Confirm launcher does not overlap bottom navigation or install prompts.
6. Confirm icons are Flaticon only and focus states are visible.

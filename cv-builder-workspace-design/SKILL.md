---
name: cv-builder-workspace-design
description: Design and extend a CV builder workspace. Use for CV editing screens, section navigation, live previews, template selection, import and tailor dialogs, progress rings, export actions, save flows, and guided career tooling.
---

![skill preview](./screenshot.webp)

# CV Builder Workspace Design

A dense, task-focused editor where the user can move from blank page to export with low friction. The builder is quieter than the marketing site and prioritizes clarity, progress, and confidence.

## Workspace structure

- Persistent navigation for CV sections and builder modes
- Editing form column paired with preview or template surface
- Clear save state and export actions in the top bar
- Template selector with preview thumbnails and design families
- Dialogs for import, tailored changes, warnings, and unsaved feedback
- Progress and score rings only where they communicate real status

## Editing flow

- Use controlled inputs with clear labels and compact helper text.
- Group entries by CV section: personal details, summary, experience, education, skills, projects, certifications, languages, references.
- Provide add, remove, reorder, and duplicate actions where appropriate.
- Preserve user work with local or server save states and indicate saving clearly.
- Keep actions close to the data they affect, not buried at page bottom.

## Import and tailor flows

The current builder supports importing an existing CV and importing a tailored CV through storage handoff:

- Imported CV data is passed through local storage or session storage keys.
- Tailored changes and gaps are displayed in a dialog after redirect.
- Show a clear success message and let the user review before download.
- Do not silently overwrite a saved CV without a clear save or fork strategy.

Sources to inspect:

- `src/app/cv-builder/page.tsx`
- `src/layouts/components/cv/ImportCvDialog.tsx`
- `src/layouts/components/cv/TailoredChangesDialog.tsx`
- `src/app/api/cv/save/route.ts`
- `src/app/api/cv/tailor/route.ts`

## Template selection

- Show template families with color variants rather than a flat wall of duplicates.
- Keep preview aspect ratios consistent.
- Use restrained radii and dual thin border frames on preview cards.
- Search should filter by design, category, and color where supported.
- Selected template state must be obvious.

## Exports and preparation

- Primary export action should be clear and persistent.
- Show progress and error states for PDF or LaTeX export.
- Explain pricing or access rules before export if a paid step is required.
- Export result should provide a clear next action: download, share, or open.

## Alerts and dialogs

- Dialogs use a clear title, short explanation, action row, and dismiss path.
- Destructive actions use red semantics and require confirmation.
- Loading states use a simple spinner or disabled button state.
- Toasts confirm save, copy, export, and error outcomes.

## Accessibility

- Every input has an associated label.
- Keyboard focus order follows the visual flow.
- Dialog traps focus and closes with Escape.
- Status changes use accessible text, not color alone.
- Icon-only controls have aria-labels and tooltips.

## Icon and visual conventions

- Flaticon only.
- Keep toolbar and action icons bare, without unnecessary circular backgrounds.
- Use the brand slate palette and local font.
- Use tight radii on cards and panels.
- Use dual-edge borders on core workspace panels where the surrounding surface system uses them.

## Verification checklist

1. Edit each CV section and confirm data persists after save and reload.
2. Test import, tailor, and export happy paths plus failure states.
3. Check empty CV, no saved CVs, and resume draft states.
4. Confirm dialogs are keyboard accessible.
5. Check desktop split layout and mobile flow.
6. Confirm icons are Flaticon-only and labels are readable.

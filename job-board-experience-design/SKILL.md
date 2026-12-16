---
name: job-board-experience-design
description: Design and implement job board flows across public pages and authenticated dashboards. Use for job listings, search and filters, saved jobs, application tracking, job detail pages, apply actions, CV tailoring, job alerts, role explainers, and dashboard job summaries.
---

![skill preview](./screenshot.webp)

# Job Board Experience Design

One job experience shared between public and authenticated contexts, with different shells and layouts but identical card semantics and behavior.

## Shared components

Use the shared job components instead of duplicating cards:

- `src/layouts/components/jobs/JobsExplorer.tsx`
- `src/layouts/components/jobs/JobsSearch.tsx`
- `src/layouts/components/jobs/JobsDirectory.tsx`
- `src/layouts/components/jobs/JobActions.tsx`
- `src/layouts/components/jobs/JobAlertsForm.tsx`
- `src/layouts/components/jobs/JobTailor.tsx`
- `src/layouts/components/jobs/RoleExplainer.tsx`

Pass a `basePath` such as `/jobs` or `/dashboard/jobs` so shared components route filters, pagination, save login callbacks, and detail links inside the correct surface. The public and dashboard cards should be the same component. Only radius and background may differ by context.

## Listing page rules

- Public `/jobs` and dashboard `/dashboard/jobs` share the same card markup and dual-edge border.
- Dashboard job routes can use a wider container than standard dashboard pages.
- Hero mirrors the public jobs hero: background image, centered headline, short description, and job search.
- Do not add extra CTA buttons to the dashboard hero unless the product asks for them.
- Search bar uses the shared search frame, filters, quick pills, and preserved query params.
- Pagination Previous and Next controls also carry the dual-edge treatment.
- Empty states use a clear heading, one sentence of guidance, and an alert CTA.

## Search and filtering

- Sync filters to URL query params: `q`, `location`, `category`, `type`, `remote`, `sort`, `page`.
- Filters: keyword search, category scope dropdown, location, employment type, remote only, and sort by newest or deadline.
- Preserve active filters in pagination links.
- Clear filters must reset to the base path.
- Keep results count visible.

## Job card design

Each card contains:

- Company icon using Flaticon only
- Job title linking to the detail route
- Company name and optional category chip
- Short snippet
- Location or remote label, employment type, salary, and deadline metadata
- Save job button with saved and unsaved states
- Posted date and View role or View details link

Use double thin hairline borders: outer 1px `#C9CED6` at high opacity and inner 1px at 3px inset with lower opacity. Keep corners tight. Do not wrap company or bookmark icons in circular badges.

## Job details page

Two-column layout after the hero:

- Left column: AI role explainer, expired notice, role overview, job facts grid, source note.
- Right sticky column: apply card with primary apply action, tailor CTA, save, share, alert prompt, and closing date.
- Below: similar roles using the same radius, surface, and border language.
- Every icon is a Flaticon from the shared icon map.
- The hero background image gets an explicit inset border span so dual edges remain visible above the image.
- Share action copies the public job URL.

## Application and saved job state

- Saving requires authentication. Redirect to login with a callback URL that returns to the current surface.
- Applying opens the employer URL immediately when signed in, then records the application in the background.
- Track application statuses: applied, interview, offer, rejected, withdrawn.
- Saved jobs and applications appear in `/dashboard/applications`.
- Dashboard home shows application summary counts, recent applications with status chips, and saved jobs with loading and empty states.

## Tailoring and alerts

- Tailoring uses saved CVs, calls the tailor API, saves the tailored CV automatically, then redirects into the builder import flow.
- Alerts use the shared alert form in both public and dashboard contexts.
- Alert success state gives a clear path back to browse jobs.
- Role explainer supports language switching and clear loading/error states.

## Content and wording

- Keep job copy direct and practical.
- Use commas, periods, and colons instead of em dashes or en dashes.
- Avoid vague filler. Say what the role is, where it is, and what to do next.
- Status labels should be human and consistent.

## Verification checklist

1. Confirm the same job card renders on public and dashboard job listings.
2. Check search, sort, filter, and pagination preserve `basePath`.
3. Confirm save toggles without breaking navigation.
4. Check detail pages on mobile and desktop, including sticky sidebar behavior.
5. Confirm apply, tailor, share, and alert flows all return to the right surface.
6. Verify empty states, expired jobs, missing apply URLs, and unauthorized states.
7. Confirm every icon comes from the Flaticon map and no Lucide icons remain in the job flow.

# silicon signature design skills

a collection of reusable design and ui implementation skills extracted from the toppa ai codebase and the silicon signature visual language.

## skills

| skill | focus |
| --- | --- |
| root `SKILL.md` | core silicon signature rules: dual thin borders, grey surfaces on white, tight radii, flaticon-only icons |
| `apple-liquid-glass-ui/` | frosted glass docks, specular rims, liquid buttons, popups, and reduced motion |
| `toppa-dashboard-shell/` | collapsible sidebar, mobile drawer, bottom dock, dashboard surfaces, and responsive content widths |
| `scroll-storytelling-sections/` | sticky stacked cards, typed text, scroll transforms, workflow images, and fades |
| `job-board-experience-design/` | shared public and dashboard job listings, filters, details, apply, alerts, tailoring, and saved jobs |
| `template-gallery-design/` | searchable template catalog, preview cards, hover actions, and matching `/templates` and `/product` search |
| `toppa-brand-and-theme-system/` | brand palette, typography, surfaces, corners, theme generator, and shared css primitives |
| `toppa-landing-page-sections/` | landing page composition, heroes, features, proof, faq, cta, pricing, and section rhythm |
| `cv-builder-workspace-design/` | cv editor layout, template selection, import and tailor dialogs, exports, accessibility |
| `flaticon-icon-system/` | shared flaticon icon map, tinting, active states, sizing, and audit rules |
| `pwa-install-and-offline-experience/` | install prompts, download page, manifest, service worker caching, and offline fallback |
| `kenja-chat-widget/` | floating ai chat companion, conversation ui, bilingual controls, and accessibility |
| `toppa-auth-and-conversion-ui/` | login, register, pricing, popups, toasts, install prompts, and conversion surfaces |
| `toppa-public-navbar-design/` | public marketing header, announcement marquee, centered dark nav dock, account dropdown, language toggle, overlay menu, and download behavior |

## contents

- `SKILL.md` - core silicon signature skill
- `references/tokens.css` - starter css tokens and utility classes
- per-skill folders - each contains a `SKILL.md` with rules, recipes, source file references, and verification checklists

## use

point an agent at the relevant `SKILL.md`, or start with the root `SKILL.md` for the core silicon signature rules and then load the specific skill for the feature area being built.

# silicon signature design skills

a collection of reusable design and ui implementation skills extracted from the product codebase and the silicon signature visual language.

## skills

| skill | focus |
| --- | --- |
| root `SKILL.md` | core silicon signature rules: dual thin borders, grey surfaces on white, tight radii, flaticon-only icons |
| `apple-liquid-glass-ui/` | frosted glass docks, specular rims, liquid buttons, popups, and reduced motion |
| `dashboard-shell-design/` | collapsible sidebar, mobile drawer, bottom dock, dashboard surfaces, and responsive content widths |
| `scroll-storytelling-sections/` | sticky stacked cards, typed text, scroll transforms, workflow images, and fades |
| `job-board-experience-design/` | shared public and dashboard job listings, filters, details, apply, alerts, tailoring, and saved jobs |
| `template-gallery-design/` | searchable template catalog, preview cards, hover actions, and matching `/templates` and `/product` search |
| `brand-and-theme-system/` | brand palette, typography, surfaces, corners, theme generator, and shared css primitives |
| `landing-page-sections/` | landing page composition, heroes, features, proof, faq, cta, pricing, and section rhythm |
| `cv-builder-workspace-design/` | cv editor layout, template selection, import and tailor dialogs, exports, accessibility |
| `flaticon-icon-system/` | shared flaticon icon map, tinting, active states, sizing, and audit rules |
| `pwa-install-and-offline-experience/` | install prompts, download page, manifest, service worker caching, and offline fallback |
| `kenja-chat-widget/` | floating ai chat companion, conversation ui, bilingual controls, and accessibility |
| `auth-and-conversion-ui/` | login, register, pricing, popups, toasts, install prompts, and conversion surfaces |
| `public-navbar-design/` | public marketing header, announcement marquee, centered dark nav dock, account dropdown, language toggle, overlay menu, and download behavior |
| `markdown-small-caps/` | lowercase small-capitals prose for `.md` docs: headings, tables, labels, and body copy, while preserving code, paths, and identifiers |

## previews

| skill | preview |
| --- | --- |
| silicon signature | <img src="./screenshot.webp" width="320" alt="silicon signature preview"> |
| apple liquid glass ui | <img src="./apple-liquid-glass-ui/screenshot.webp" width="320" alt="apple liquid glass ui preview"> |
| dashboard shell design | <img src="./dashboard-shell-design/screenshot.webp" width="320" alt="dashboard shell design preview"> |
| scroll storytelling sections | <img src="./scroll-storytelling-sections/screenshot.webp" width="320" alt="scroll storytelling sections preview"> |
| job board experience design | <img src="./job-board-experience-design/screenshot.webp" width="320" alt="job board experience design preview"> |
| template gallery design | <img src="./template-gallery-design/screenshot.webp" width="320" alt="template gallery design preview"> |
| brand and theme system | <img src="./brand-and-theme-system/screenshot.webp" width="320" alt="brand and theme system preview"> |
| landing page sections | <img src="./landing-page-sections/screenshot.webp" width="320" alt="landing page sections preview"> |
| cv builder workspace design | <img src="./cv-builder-workspace-design/screenshot.webp" width="320" alt="cv builder workspace design preview"> |
| flaticon icon system | <img src="./flaticon-icon-system/screenshot.webp" width="320" alt="flaticon icon system preview"> |
| pwa install and offline experience | <img src="./pwa-install-and-offline-experience/screenshot.webp" width="320" alt="pwa install and offline experience preview"> |
| kenja chat widget | <img src="./kenja-chat-widget/screenshot.webp" width="320" alt="kenja chat widget preview"> |
| auth and conversion ui | <img src="./auth-and-conversion-ui/screenshot.webp" width="320" alt="auth and conversion ui preview"> |
| public navbar design | <img src="./public-navbar-design/screenshot.webp" width="320" alt="public navbar design preview"> |

## contents

- `SKILL.md` - core silicon signature skill
- `references/tokens.css` - starter css tokens and utility classes
- per-skill folders - each contains a `SKILL.md` with rules, recipes, source file references, and verification checklists

## install

each folder is a standard agent skill (`<skill-id>/SKILL.md`). copy the skill folders into your agent's skills directory, keeping each folder intact because `references/` and `screenshot.webp` are resolved relative to `SKILL.md`. the root `SKILL.md` is installed as its own folder named `silicon-signature` so its references stay beside it.

```sh
SRC="$(pwd)"                          # run from the repo root
DEST="$HOME/.config/opencode/skills"  # change per agent, see the table below

# root silicon signature skill (includes references/ and preview)
mkdir -p "$DEST/silicon-signature"
cp "$SRC/SKILL.md" "$SRC/screenshot.webp" "$DEST/silicon-signature/"
cp -R "$SRC/references" "$DEST/silicon-signature/"

# the feature-area skills
for d in "$SRC"/*/; do
  [ -f "$d/SKILL.md" ] || continue
  name=$(basename "$d")
  mkdir -p "$DEST/$name"
  cp -R "${d%/}/." "$DEST/$name/"
done

# verify: should print 14
find "$DEST" -maxdepth 2 -name SKILL.md | wc -l
```

| agent | global (all projects) | project-only |
| --- | --- | --- |
| opencode | `~/.config/opencode/skills` | `<project>/.opencode/skills` |
| claude code | `~/.claude/skills` | `<project>/.claude/skills` |
| codex | `~/.agents/skills` | `<repo>/.agents/skills` |
| other agent skills clients | `~/.agents/skills` | `<project>/.agents/skills` |

opencode also auto-discovers `~/.claude/skills`, `~/.agents/skills`, `.claude/skills`, and `.agents/skills`, so installing into `~/.agents/skills` works for opencode, codex, and claude code at once. for a single repository, use the project-only column and commit the copied folders.

### use

- opencode: skills load automatically from their descriptions, or mention an id such as `@silicon-signature` or `@apple-liquid-glass-ui`.
- claude code: skills load automatically, or mention the skill name in the prompt.
- codex: run `/skills` to list, or mention `$skill-name` to invoke.

the root `SKILL.md` has id `silicon-signature` (display name `silicon-signature-design-skills`). start there for the core rules, then load the specific feature skill.

point an agent at the relevant `SKILL.md`, or start with the root `SKILL.md` for the core silicon signature rules and then load the specific skill for the feature area being built.

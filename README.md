# design skills

four reusable skills: dual-edge borders, lowercase small-caps markdown, web asset compression, and unsloppy prose.

## skills

| skill | focus |
| --- | --- |
| `dual-edge-borders/` | a pair of thin hairline borders with a small gap on cards, panels, images, search bars, buttons, and tables |
| `markdown-small-caps/` | lowercase small-capitals prose for markdown docs while preserving code, paths, and identifiers |
| `compress-web-assets/` | shrink oversized images, video, audio, fonts, documents, and other static assets; encode images to webp or avif with responsive sizes for faster pages |
| `unsloppy-prose/` | edit prose to remove ai-sounding flags such as em dashes, buzzwords, filler transitions, and formulaic phrasing |

## previews

| skill | preview |
| --- | --- |
| dual-edge-borders | <img src="./dual-edge-borders/screenshot.webp" width="320" alt="dual-edge-borders preview"> |
| markdown-small-caps | <img src="./markdown-small-caps/screenshot.webp" width="320" alt="markdown-small-caps preview"> |
| compress-web-assets | <img src="./compress-web-assets/screenshot.webp" width="320" alt="compress-web-assets preview"> |
| unsloppy-prose | <img src="./unsloppy-prose/screenshot.webp" width="320" alt="unsloppy-prose preview"> |

## contents

- `dual-edge-borders/SKILL.md` - the dual-edge skill
- `dual-edge-borders/references/tokens.css` - dual-edge css variables and utility classes
- `dual-edge-borders/screenshot.webp` - dual-edge skill preview
- `markdown-small-caps/SKILL.md` - the markdown small-caps skill
- `markdown-small-caps/screenshot.webp` - markdown small-caps skill preview
- `compress-web-assets/SKILL.md` - the asset compression skill
- `compress-web-assets/references/formats.md` - format choices, quality starting points, budgets, and responsive ladders
- `compress-web-assets/references/recipes.md` - audit, conversion, video, audio, svg, font, pdf, wiring, and verification commands
- `compress-web-assets/scripts/optimize-images.mjs` - batch image encoder using sharp
- `compress-web-assets/screenshot.webp` - asset compression skill preview
- `unsloppy-prose/SKILL.md` - the unsloppy prose skill
- `unsloppy-prose/references/ai-tells.md` - catalog of ai tells, plain replacements, and before/after examples
- `unsloppy-prose/scripts/check-slop.mjs` - prose scanner for suspicious punctuation, phrases, and patterns
- `unsloppy-prose/screenshot.webp` - unsloppy prose skill preview

## install

copy the skill folders into your agent's skills directory.

```sh
SRC="$(pwd)"                          # run from the repo root
DEST="$HOME/.config/opencode/skills"  # change per agent, see the table below

mkdir -p "$DEST"
cp -R "$SRC/dual-edge-borders" "$DEST/"
cp -R "$SRC/markdown-small-caps" "$DEST/"
cp -R "$SRC/compress-web-assets" "$DEST/"
cp -R "$SRC/unsloppy-prose" "$DEST/"

# verify: should print 4
find "$DEST/dual-edge-borders" "$DEST/markdown-small-caps" "$DEST/compress-web-assets" "$DEST/unsloppy-prose" -maxdepth 1 -name SKILL.md | wc -l
```

| agent | global (all projects) | project-only |
| --- | --- | --- |
| opencode | `~/.config/opencode/skills` | `<project>/.opencode/skills` |
| claude code | `~/.claude/skills` | `<project>/.claude/skills` |
| codex | `~/.agents/skills` | `<repo>/.agents/skills` |
| other agent skills clients | `~/.agents/skills` | `<project>/.agents/skills` |

opencode also auto-discovers `~/.claude/skills`, `~/.agents/skills`, `.claude/skills`, and `.agents/skills`, so installing into `~/.agents/skills` works for opencode, codex, and claude code at once. for a single repository, use the project-only column and commit the copied folders.

### use

- opencode: skills load automatically from their descriptions, or mention `@dual-edge-borders`, `@markdown-small-caps`, `@compress-web-assets`, or `@unsloppy-prose`.
- claude code: mention the skill name in the prompt.
- codex: run `/skills` to list, or mention `$dual-edge-borders`, `$markdown-small-caps`, `$compress-web-assets`, or `$unsloppy-prose` to invoke.

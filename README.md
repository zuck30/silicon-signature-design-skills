# design skills

two reusable skills: dual-edge borders and lowercase small-caps markdown.

## skills

| skill | focus |
| --- | --- |
| `dual-edge-borders/` | a pair of thin hairline borders with a small gap on cards, panels, images, search bars, buttons, and tables |
| `markdown-small-caps/` | lowercase small-capitals prose for markdown docs while preserving code, paths, and identifiers |

## contents

- `dual-edge-borders/SKILL.md` - the dual-edge skill
- `dual-edge-borders/references/tokens.css` - dual-edge css variables and utility classes
- `markdown-small-caps/SKILL.md` - the markdown small-caps skill

## install

copy the skill folders into your agent's skills directory.

```sh
SRC="$(pwd)"                          # run from the repo root
DEST="$HOME/.config/opencode/skills"  # change per agent, see the table below

mkdir -p "$DEST"
cp -R "$SRC/dual-edge-borders" "$DEST/"
cp -R "$SRC/markdown-small-caps" "$DEST/"

# verify: should print 2
find "$DEST/dual-edge-borders" "$DEST/markdown-small-caps" -maxdepth 1 -name SKILL.md | wc -l
```

| agent | global (all projects) | project-only |
| --- | --- | --- |
| opencode | `~/.config/opencode/skills` | `<project>/.opencode/skills` |
| claude code | `~/.claude/skills` | `<project>/.claude/skills` |
| codex | `~/.agents/skills` | `<repo>/.agents/skills` |
| other agent skills clients | `~/.agents/skills` | `<project>/.agents/skills` |

opencode also auto-discovers `~/.claude/skills`, `~/.agents/skills`, `.claude/skills`, and `.agents/skills`, so installing into `~/.agents/skills` works for opencode, codex, and claude code at once. for a single repository, use the project-only column and commit the copied folders.

### use

- opencode: skills load automatically from their descriptions, or mention `@dual-edge-borders` or `@markdown-small-caps`.
- claude code: mention the skill name in the prompt.
- codex: run `/skills` to list, or mention `$dual-edge-borders` or `$markdown-small-caps` to invoke.

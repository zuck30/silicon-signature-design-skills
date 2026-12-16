# dual-edge-borders

one skill: a pair of thin hairline borders with a small gap between them.

## skill

| skill | focus |
| --- | --- |
| `dual-edge-borders/` | dual-edge borders: an outer line and an inner hairline with a small gap |

## contents

- `dual-edge-borders/SKILL.md` - the dual-edge skill
- `dual-edge-borders/references/tokens.css` - dual-edge css variables and utility classes

## install

copy the `dual-edge-borders/` folder into your agent's skills directory.

```sh
SRC="$(pwd)"                          # run from the repo root
DEST="$HOME/.config/opencode/skills"  # change per agent, see the table below

mkdir -p "$DEST"
cp -R "$SRC/dual-edge-borders" "$DEST/"

# verify: should print 1
find "$DEST/dual-edge-borders" -maxdepth 1 -name SKILL.md | wc -l
```

| agent | global (all projects) | project-only |
| --- | --- | --- |
| opencode | `~/.config/opencode/skills` | `<project>/.opencode/skills` |
| claude code | `~/.claude/skills` | `<project>/.claude/skills` |
| codex | `~/.agents/skills` | `<repo>/.agents/skills` |
| other agent skills clients | `~/.agents/skills` | `<project>/.agents/skills` |

opencode also auto-discovers `~/.claude/skills`, `~/.agents/skills`, `.claude/skills`, and `.agents/skills`, so installing into `~/.agents/skills` works for opencode, codex, and claude code at once. for a single repository, use the project-only column and commit the copied folder.

### use

- opencode: skills load automatically from their descriptions, or mention `@dual-edge-borders`.
- claude code: mention the skill name in the prompt.
- codex: run `/skills` to list, or mention `$dual-edge-borders` to invoke.

point an agent at `dual-edge-borders/SKILL.md` to apply only the dual-edge border treatment.

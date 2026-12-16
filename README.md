# silicon signature design skills

one skill: the silicon signature dual-edge border treatment.

## skill

| skill | focus |
| --- | --- |
| root `SKILL.md` | dual-edge borders: an outer line and an inner hairline with a small gap |

## contents

- `SKILL.md` - the dual-edge skill
- `references/tokens.css` - dual-edge css variables and utility classes

## install

copy the root `SKILL.md` and `references/` into your agent's skills directory as `silicon-signature`.

```sh
SRC="$(pwd)"                          # run from the repo root
DEST="$HOME/.config/opencode/skills"  # change per agent, see the table below

mkdir -p "$DEST/silicon-signature"
cp "$SRC/SKILL.md" "$DEST/silicon-signature/"
cp -R "$SRC/references" "$DEST/silicon-signature/"

# verify: should print 1
find "$DEST/silicon-signature" -maxdepth 1 -name SKILL.md | wc -l
```

| agent | global (all projects) | project-only |
| --- | --- | --- |
| opencode | `~/.config/opencode/skills` | `<project>/.opencode/skills` |
| claude code | `~/.claude/skills` | `<project>/.claude/skills` |
| codex | `~/.agents/skills` | `<repo>/.agents/skills` |
| other agent skills clients | `~/.agents/skills` | `<project>/.agents/skills` |

opencode also auto-discovers `~/.claude/skills`, `~/.agents/skills`, `.claude/skills`, and `.agents/skills`, so installing into `~/.agents/skills` works for opencode, codex, and claude code at once. for a single repository, use the project-only column and commit the copied folder.

### use

- opencode: skills load automatically from their descriptions, or mention `@silicon-signature`.
- claude code: mention the skill name in the prompt.
- codex: run `/skills` to list, or mention `$silicon-signature` to invoke.

point an agent at `SKILL.md` to apply only the dual-edge border treatment.

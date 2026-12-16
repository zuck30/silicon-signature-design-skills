---
name: markdown-small-caps
description: Write markdown documentation in the lowercase small-capitals prose style used by this repository. Use when creating or editing README files, docs, guides, tables, headings, or any .md file. Applies only to markdown prose; never change code, paths, identifiers, or UI copy.
---

# Markdown Small Capitals

Markdown docs in this repository read in the lowercase small-capitals voice: calm, plain, and free of decorative casing. The style is the same one used by the root `README.md`.

## Core rule

All prose inside `.md` files uses lowercase letters, including headings, table cells, list items, labels, and alt text. Do not use Unicode small-capital glyphs (`ꜱᴍᴀʟʟ ᴄᴀᴘꜱ`); they break search, copy, and screen readers. Lowercase plain letters are the implementation.

## What changes

- Headings: `## install`, not `## Install`.
- Body copy and list items: `copy the skill folders into your agent's skills directory`, not `Copy the skill folders...`.
- Table headers and cells: `| skill | focus |`, not `| Skill | Focus |`.
- Acronyms and product words in prose: `ui`, `css`, `faq`, `cta`, `api`, `pwa`, `ai`, `flaticon`.
- Labels, eyebrows, captions, image alt text, callouts, and notes.

## What stays exact

- Inline code and fenced code blocks, including commands and config keys.
- File paths, folder names, skill ids, URLs, route paths such as `/templates`, env vars, and package names.
- Frontmatter keys (`name`, `description`, `metadata`, `opencode/autoinvoke`) and any value whose casing is an identifier.
- Markdown syntax: heading hashes, table pipes, link targets, HTML tags, and code fences.
- Application UI strings and code files. This skill applies to `.md` files only; never lowercase component copy, labels, tests, or source code.

## Example

```md
## install

copy the skill folders into your agent's skills directory. keep `SKILL.md` and `references/` together.

| agent | skills folder |
| --- | --- |
| opencode | `~/.config/opencode/skills` |
```

## Verification checklist

1. Confirm every edited file is a markdown file.
2. Scan headings, tables, list items, and alt text for stray capitals in prose.
3. Confirm backticked identifiers, paths, commands, and config keys kept original casing.
4. Confirm no Unicode small-capital glyphs were used.
5. Confirm no source code or UI copy was changed.

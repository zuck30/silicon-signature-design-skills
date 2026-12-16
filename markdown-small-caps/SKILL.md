---
name: markdown-small-caps
description: write markdown documentation in the lowercase small-capitals prose style used by this repository. use when creating or editing readme files, docs, guides, tables, headings, or any .md file. applies only to markdown prose; never change code, paths, identifiers, or ui copy.
---

![skill preview](./screenshot.webp)

# markdown small capitals

markdown docs in this repository read in the lowercase small-capitals voice: calm, plain, and free of decorative casing. the style is the same one used by the root `README.md`.

## core rule

all prose inside `.md` files uses lowercase letters, including headings, table cells, list items, labels, and alt text. do not use unicode small-capital glyphs (`ꜱᴍᴀʟʟ ᴄᴀᴘꜱ`); they break search, copy, and screen readers. lowercase plain letters are the implementation.

## what changes

- headings: `## install`, not `## Install`.
- body copy and list items: `copy the skill folders into your agent's skills directory`, not `Copy the skill folders...`.
- table headers and cells: `| skill | focus |`, not `| Skill | Focus |`.
- acronyms and product words in prose: `ui`, `css`, `faq`, `cta`, `api`, `pwa`, `ai`, `flaticon`.
- labels, eyebrows, captions, image alt text, callouts, and notes.

## what stays exact

- inline code and fenced code blocks, including commands and config keys.
- file paths, folder names, skill ids, urls, route paths such as `/templates`, env vars, and package names.
- frontmatter keys (`name`, `description`, `metadata`, `opencode/autoinvoke`) and any value whose casing is an identifier.
- markdown syntax: heading hashes, table pipes, link targets, html tags, and code fences.
- application ui strings and code files. this skill applies to `.md` files only; never lowercase component copy, labels, tests, or source code.

## example

```md
## install

copy the skill folders into your agent's skills directory. keep `SKILL.md` and `references/` together.

| agent | skills folder |
| --- | --- |
| opencode | `~/.config/opencode/skills` |
```

## verification checklist

1. confirm every edited file is a markdown file.
2. scan headings, tables, list items, and alt text for stray capitals in prose.
3. confirm backticked identifiers, paths, commands, and config keys kept original casing.
4. confirm no unicode small-capital glyphs were used.
5. confirm no source code or ui copy was changed.

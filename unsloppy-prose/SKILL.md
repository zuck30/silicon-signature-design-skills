---
name: unsloppy-prose
description: rewrite and edit text to remove ai-sounding slop and telltale flags such as em dashes, buzzwords, formulaic transitions, and forced rhythm. use when asked to unslop, de-ai, humanize, tighten, or review copy while keeping the original meaning and voice.
---

![skill preview](./screenshot.webp)

# unsloppy prose

this skill edits prose so it sounds like a person wrote it on purpose. remove the recognizable flags of generated text: em dashes, buzzword fog, filler transitions, template phrasing, and inflated claims. keep the meaning, facts, and voice intact. fixing slop is not a license to rewrite the author into someone else.

## core rule

- strip the flag, keep the point. if a sentence says something real, preserve the claim and replace the packaging around it. if a sentence says nothing, cut it.
- replace punctuation, do not mass-substitute it. every em dash needs its own decision: comma, colon, period, parentheses, or a short rewrite. never swap them all for semicolons or comma splices.
- remove em dashes and spaced en dashes from authored prose by default. leave numeric ranges, minus signs, code flags, and quoted speech alone. leave an em dash in dialogue, titles, or quoted material if it belongs to that source or the user confirms it is intentional.
- prefer plain words and concrete verbs. say what something does, who it helps, or what changes. if a claim cannot be made concrete, cut it rather than decorating it.
- do not introduce new tells while removing old ones. no forced sentence fragments, no fake casual tone, no quirky typos, no thesaurus swaps, no uniform choppy rhythm, no emoji or bold used as decoration.
- preserve protected content exactly: fenced code, inline code, commands, file paths, urls, identifiers, numbers, names, links, frontmatter keys, table structure, and direct quotes. fix prose only unless asked to change structure too.
- match the author's voice, formality, dialect, and paragraph shape. use a supplied sample as the target; when none exists, keep the existing text's level of formality and only sand down the slop.
- do not invent facts, sources, examples, anecdotes, dates, statistics, or opinions. if a vague claim needs evidence, flag it for verification instead of fabricating support.

## what to cut

| flag | fix |
| --- | --- |
| em dashes and dash pileups | split into two sentences, use a comma or colon, use parentheses, or rewrite the clause |
| filler openers and closers | delete lines like `in today's fast-paced world`, `when it comes to`, `in conclusion`, and `key takeaways`; start with the point |
| buzzwords and inflated words | replace `delve`, `tapestry`, `seamless`, `robust`, `leverage`, `elevate`, `unlock`, `game-changer`, and similar with plain verbs or a concrete description |
| template contrasts | rewrite `it's not just x, it's y`, `not only x but also y`, and `whether you're x or y` as direct statements |
| fake authority and hype | cite the source or cut `experts agree`, `studies show`, `revolutionary`, `unparalleled`, and unsupported absolutes |
| formatting noise | remove decorative emoji, bold lead-in bullets, dramatic one-line paragraphs, and headings or summaries that only restate the body |
| assistant voice | remove `great question`, `i hope this helps`, `as an ai`, `let's dive in`, and `here's a breakdown` |
| wordy phrasing | cut `in order to`, `due to the fact that`, `at this point in time`, and `has the ability to`; use `to`, `because`, `now`, and `can` |

the full catalog with replacement guidance is in `references/ai-tells.md`.

## workflow

### 1. read and mark what stays

read the whole piece before editing. note the requested depth: a light cleanup keeps structure and wording close; a full rewrite can reshape paragraphs. default to preserving structure unless the structure itself is sloppy. mark protected spans, the author's characteristic phrases, and any technical terms that happen to look like buzzwords.

if a sample of the author's writing is available, match its sentence length, directness, punctuation, and formality. do not upgrade the vocabulary or add personality that is not there.

### 2. scan for flags

optionally run the included scanner on markdown, text, or html files. it strips code blocks, inline code, urls, and markup before checking for punctuation flags, ai phrases, formulaic contrasts, unsourced claims, and assistant voice.

```sh
node <skill-dir>/scripts/check-slop.mjs path/to/file.md --report
```

use `--json` for machine-readable output. without `--report` the script exits nonzero when it finds something, which is useful in checks. treat matches as review prompts, not automatic deletions: `leverage` in finance and `robust` in engineering can be the precise term.

### 3. edit in passes

1. lexicon and filler: delete empty openers and closers, cut filler transitions, replace buzzwords with concrete wording, and tighten wordy phrases.
2. punctuation and formatting: replace each em dash with the best plain punctuation, remove dash pileups and decorative symbols, flatten bold-lead-in lists into sentences when a list is not needed, and remove recaps.
3. sentence shape: break up template contrasts, rhetorical question setups, forced triads, paired opposites, and paragraphs that all have the same shape. let short sentences stand when they earn it; do not turn every line into a fragment.
4. claims: turn hype and vague authority into specific, sourced statements, or cut them. keep necessary caveats and uncertainty. never add a citation or number you cannot verify.
5. voice pass: read the result aloud in your head. smooth repeated replacement words, check that transitions follow the argument instead of announcing it, and confirm the piece still sounds like the same author.

### 4. deliver

- when editing a file in a project, apply the edits in place and keep the diff focused on prose.
- when the user asks for a review, list the real issues with short suggested rewrites instead of silently rewriting everything.
- return the clean text and a short note on the main changes. mention any claims you flagged for verification and anything you deliberately left alone, such as quoted speech or numeric ranges.

## edge cases

- direct quotes and dialogue: leave the speaker's punctuation and wording alone unless asked. in fiction, em dashes may be the author's dialogue convention; do not strip them as if they were slop.
- technical, legal, and medical text: keep terms of art, defined terms, and necessary qualifications. `shall`, `must`, `leverage`, and `robust` can be precise; rewrite only the filler around them.
- non-english text: apply the principles in the target language. remove cliches and filler that are actually slop in that language, not english idioms pasted in. if a phrase's tone is unclear, choose the conservative edit.
- lists, tables, and ui copy: keep the container's shape. tighten strings in place, don't turn a table cell into a paragraph. keep labels consistent.
- short texts: if the message is two lines, fix the one em dash and stop. do not add structure or a summary.
- code comments and commit messages: apply the same plainness, but leave code tokens, commands, and identifiers untouched.

## common mistakes

- replacing every em dash with a semicolon, hyphen, or comma splice so the text reads worse than before.
- synonym-swapping to dodge a detector: `delve` becomes `unpack`, `seamless` becomes `frictionless`, and the slop survives.
- adding fake flaws, slang, rhetorical questions, or personal anecdotes to sound human.
- making every sentence short and punchy, which is its own ai cadence.
- stripping precise technical or legal terms just because a word list flags them.
- flattening all formatting, including lists and tables that genuinely help, or adding headings and bullets to a short note.
- removing a caveat because it sounds hedgy when the uncertainty is real.
- changing numbers, names, links, quoted speech, code, or paths while smoothing the prose.

## verification checklist

1. authored prose has no em dashes or spaced en dashes used as punctuation; numeric ranges and quoted material are untouched.
2. no flagged buzzwords, filler openers, closers, or assistant phrases remain unless they are deliberate domain terms or quotes.
3. template contrasts, rhetorical setups, forced triads, and repetitive paragraph shapes are gone.
4. claims are concrete and sourced, or flagged for verification; no facts or sources were invented.
5. code, links, paths, numbers, names, quotes, frontmatter, and tables are intact.
6. the tone still matches the author or sample, and no new verbal tics were introduced.
7. grammar and spelling are clean, and the meaning is preserved.

## references

- `references/ai-tells.md`: catalog of punctuation, phrase, structure, and tone tells with plain replacements and before/after examples.
- `scripts/check-slop.mjs`: scanner for prose files that reports suspicious punctuation, phrases, and patterns.

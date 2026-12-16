#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';

const HELP = `Usage:
  node check-slop.mjs <path...> [options]

Scans markdown, text, or html files for common ai-writing flags: em dashes,
buzzwords, cliche phrases, formulaic contrasts, unsourced claims, assistant
voice, wordy phrases, decorative emoji, and bold lead-in bullets. Code blocks,
inline code, urls, markup, and frontmatter are stripped before scanning.

Arguments:
  <path...>       files or directories; use - to read markdown from stdin
  --json          print machine-readable json
  --report        always exit 0, even when findings exist
  -h, --help      show this help

By default the script exits 1 when it finds something. Treat every hit as a
review prompt, not an automatic edit.
`;

const PROSE_EXTENSIONS = new Set([
  '.md',
  '.mdx',
  '.markdown',
  '.txt',
  '.rst',
  '.adoc',
  '.html',
  '.htm',
]);

const HTML_LIKE_EXTENSIONS = new Set(['.html', '.htm', '.vue', '.svelte', '.jsx', '.tsx']);
const MARKDOWN_EXTENSIONS = new Set(['.md', '.mdx', '.markdown']);
const SKIP_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  'build',
  '.next',
  '.nuxt',
  'coverage',
  'vendor',
]);

const blank = (match) => match.replace(/[^\n]/g, ' ');

function decodeEntities(text) {
  return text
    .replace(/&mdash;|&#8212;|&#x2014;/gi, '\u2014')
    .replace(/&ndash;|&#8211;|&#x2013;/gi, '\u2013')
    .replace(/&nbsp;|&#160;/gi, ' ');
}

function stripFencedCode(text) {
  const lines = text.split('\n');
  let fence = null;

  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const match = line.match(/^\s*(`{3,}|~{3,})/);

    if (fence) {
      if (match && match[1][0] === fence[0] && match[1].length >= fence.length) {
        fence = null;
      }
      lines[index] = ' '.repeat(line.length);
      continue;
    }

    if (match) {
      fence = match[1];
      lines[index] = ' '.repeat(line.length);
    }
  }

  return lines.join('\n');
}

function sanitizeMarkdown(text) {
  let clean = text.replace(/\r\n?/g, '\n');
  clean = clean.replace(/^---\n[\s\S]*?\n---(?:\n|$)/, blank);
  clean = stripFencedCode(clean);
  clean = clean.replace(/<!--[\s\S]*?-->/g, blank);
  clean = clean.replace(/(`+)[^`\n]*?\1/g, blank);
  clean = clean.replace(/!?\[([^\]\n]*)\]\([^)\n]*\)/g, (match, label) => {
    return label + ' '.repeat(Math.max(0, match.length - label.length));
  });
  clean = clean.replace(/^[ \t]*\[[^\]\n]+\]:[^\n]*$/gm, blank);
  clean = clean.replace(/<https?:\/\/[^>\n]+>|https?:\/\/[^\s<>)\]]+/g, blank);
  clean = clean.replace(/<\/?[A-Za-z][^>]*>/g, blank);
  return decodeEntities(clean);
}

function sanitizeHtml(text) {
  let clean = text.replace(/\r\n?/g, '\n');
  clean = clean.replace(/<!--[\s\S]*?-->/g, blank);
  clean = clean.replace(/<(script|style|pre|code)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, blank);
  clean = clean.replace(/<\/?[A-Za-z][^>]*>/g, blank);
  return decodeEntities(clean);
}

function sanitizePlain(text) {
  let clean = text.replace(/\r\n?/g, '\n');
  clean = clean.replace(/<https?:\/\/[^>\n]+>|https?:\/\/[^\s<>)\]]+/g, blank);
  return decodeEntities(clean);
}

function sanitize(text, ext) {
  if (MARKDOWN_EXTENSIONS.has(ext)) return sanitizeMarkdown(text);
  if (HTML_LIKE_EXTENSIONS.has(ext)) return sanitizeHtml(text);
  return sanitizePlain(text);
}

const rules = [];
const addRule = (id, regex, message) => {
  rules.push({
    id,
    regex: new RegExp(regex.source, regex.flags.includes('g') ? regex.flags : `${regex.flags}g`),
    message,
  });
};

addRule(
  'em-dash',
  /\u2014/g,
  'em dash in prose; use a comma, colon, period, parentheses, or rewrite',
);
addRule(
  'spaced-en-dash',
  /[ \t]\u2013[ \t]/g,
  'spaced en dash used as a dash; use plain punctuation and leave numeric ranges alone',
);
addRule(
  'double-hyphen-dash',
  /(?:[ \t]|^)--(?=[ \t]|$)|\w--\w/g,
  'double hyphen used as a dash; use plain punctuation and leave code flags alone',
);
addRule(
  'emoji',
  /\p{Extended_Pictographic}/gu,
  'decorative emoji; remove unless the brand voice uses emoji deliberately',
);
addRule(
  'bold-lead-in',
  /^\s*[-*+]\s+\*\*[^*\n]+\*\*\s*(?:[:\u2014\-]\s*)?/,
  'bold lead-in bullet; rewrite as prose or use a plain list without bolding every label',
);

const strongTells = [
  'delv(?:e|es|ed|ing)',
  'tapestr(?:y|ies)',
  'symphon(?:y|ies)',
  'odyssey',
  'beacon(?:s)?',
  'ever[ -](?:evolving|changing)',
  'testament(?:s)?',
  'myriad',
  'plethora',
  'multifacet(?:ed)?',
  'holistic',
  'meticulous(?:ly)?',
  'pivotal',
  'paramount',
  'unparalleled',
  'unprecedented',
  'game[ -]?chang(?:er|ers|ing)',
  'cutting[ -]edge',
  'state[ -]of[ -]the[ -]art',
  'world[ -]class',
  'best[ -]in[ -]class',
  'next[ -]level',
  'transformative',
  'revolutionary',
  'revolutioniz(?:e|es|ed|ing)',
  'paradigm(?:s|atic)?',
  'synerg(?:y|ies|istic|ize|izes|ized|izing)',
  'cornerstone(?:s)?',
  'linchpin(?:s)?',
  'galvaniz(?:e|es|ed|ing)',
  'spearhead(?:s|ed|ing)?',
  'unleash(?:es|ed|ing)?',
  'empower(?:s|ed|ing)?',
  'elevat(?:e|es|ed|ing)',
  'streamlin(?:e|es|ed|ing)',
  'bolster(?:s|ed|ing)?',
  'underscor(?:e|es|ed|ing)',
  'showcas(?:e|es|ed|ing)',
  'illuminat(?:e|es|ed|ing)',
  'foster(?:s|ed|ing)?',
  'harness(?:es|ed|ing)?',
  'unlock(?:s|ed|ing)?',
  'leverag(?:e|es|ed|ing)',
  'impactful',
  'nuanced',
  'intricat(?:e|ely)?',
  'vibrant',
  'embark(?:s|ed|ing)?',
  'deep dive',
  'dive into',
];
addRule(
  'ai-lexicon',
  new RegExp(`\\b(?:${strongTells.join('|')})\\b`, 'i'),
  'buzzword or inflated wording; replace with plain wording or say what actually happens',
);

const contextWords = [
  'realm(?:s)?',
  'landscape(?:s)?',
  'navigat(?:e|es|ed|ing|ion)',
  'journey(?:s)?',
  'robust(?:ly)?',
  'seamless(?:ly)?',
  'innovative',
  'comprehensive',
  'crucial',
  'vital',
  'dynamic',
  'bridge(?:s|d|ing)?',
  'fabric',
  'dance',
  'ecosystem(?:s)?',
  'reimagin(?:e|es|ed|ing)',
  'curated',
  'curation',
  'unpack(?:s|ed|ing)?',
  'catalyst(?:s)?',
  'resonat(?:e|es|ed|ing)',
  'captivat(?:e|es|ed|ing)',
];
addRule(
  'context-word',
  new RegExp(`\\b(?:${contextWords.join('|')})\\b`, 'i'),
  'often vague praise or figurative filler; keep if it is literal or a precise domain term',
);

const clichePhrases = [
  "in today's (?:fast-paced|digital|modern|ever-changing|ever-evolving) (?:world|era|age|landscape)",
  'in an era (?:where|of)',
  'in the (?:digital|modern) age',
  'when it comes to',
  "it(?:'s| is) (?:important|worth|crucial|essential) (?:to note|noting|to mention|mentioning|to remember|remembering)",
  "it(?:'s| is) worth noting",
  'needless to say',
  'at the end of the day',
  'in conclusion',
  'to sum(?: it)? up',
  'in summary',
  'all in all',
  'in a nutshell',
  'the bottom line',
  'key takeaways?',
  "let(?:'s| us) (?:dive|explore|unpack|break (?:it|this) down|take a look)",
  "here(?:'s| is) (?:the thing|why|how|what|a breakdown|a quick)",
  'imagine (?:a world|a place|if you will)',
  'have you ever (?:wondered|thought)',
  'more than just',
  'stand(?:s)? as a testament',
  'serve(?:s)? as a testament',
  'play(?:s)? a (?:pivotal|crucial|key|vital) role',
  'underscor(?:e|es) the importance',
  'leave(?:s)? a lasting (?:impact|impression)',
  'pave(?:s)? the way',
  'shed(?:s)? light on',
  'cannot be overstated',
  'goes without saying',
  'at the forefront of',
  'at the intersection of',
  'a world where',
  'the world of',
  'the power of',
  'what if i told you',
  'picture this',
  'think of it as',
  'first and foremost',
  'last but not least',
  'each and every',
  'that being said',
  'that said',
  'with that said',
  'remember that',
  'please note(?: that)?',
  'digital transformation',
];
addRule(
  'cliche-phrase',
  new RegExp(clichePhrases.join('|'), 'i'),
  'cliche or filler phrase; delete it or state the concrete point',
);

const contrastPatterns = [
  'not (?:just|only|merely|simply) [^.!?\\n]{1,60}? but (?:also )?',
  "(?:it(?:'s| is)|this is|that(?:'s| is)) not (?:just |only |merely |simply )?(?:about )?[^.!?\\n]{1,50}?[.;,:] (?:it(?:'s| is)|this is|that(?:'s| is)) (?:about |really |actually )?",
  "whether you(?:'re| are) [^.!?\\n]{1,45}? or [^.!?\\n]{1,45}?,",
];
addRule(
  'formulaic-contrast',
  new RegExp(contrastPatterns.join('|'), 'i'),
  'formulaic contrast or audience setup; state the point directly',
);

const unsourcedPatterns = [
  'experts (?:say|agree|believe|note)',
  'studies (?:show|suggest|prove|indicate)',
  'studies have shown',
  'research (?:shows|suggests|proves|indicates)',
  'research has shown',
  'scientists (?:say|agree|believe)',
  'data (?:shows|suggests|proves|indicates)',
  'it is widely (?:considered|believed|regarded|accepted)',
  'many (?:people|experts|researchers) (?:believe|say|agree|think)',
];
addRule(
  'unsourced-claim',
  new RegExp(unsourcedPatterns.join('|'), 'i'),
  'vague authority claim; name the source or cut the claim, and never invent one',
);

const assistantPhrases = [
  'i hope this helps',
  'hope this helps',
  'great question',
  'what a great question',
  '\\bcertainly[!,]',
  '\\bof course[!,]',
  'as an ai\\b',
  'as a large language model',
  "i(?:'m| am) an ai\\b",
  'happy to help',
  'feel free to',
  "don'?t hesitate to",
  'let me know if you have any (?:other )?questions',
  "i(?:'d| would) be happy to",
  "here(?:'s| is) a (?:quick )?(?:summary|breakdown|overview)",
  "you(?:'re| are) absolutely right",
];
addRule(
  'assistant-voice',
  new RegExp(assistantPhrases.join('|'), 'i'),
  'chatbot boilerplate; answer directly or delete it',
);

const wordyPhrases = [
  'in order to',
  'due to the fact that',
  'owing to the fact that',
  'at this (?:point in time|juncture)',
  'for the purpose of',
  'has the ability to',
  'have the ability to',
  'in the event that',
  'a large number of',
  'despite the fact that',
  'in spite of the fact that',
  'in the near future',
  'on a daily basis',
  'with regard to',
  'in relation to',
  'in terms of',
  'utiliz(?:e|es|ed|ing|ation)',
  'facilitat(?:e|es|ed|ing)',
  'commence(?:s|d|ing)?',
  'endeavor(?:s|ed|ing)?',
  'ascertain(?:s|ed|ing)?',
  'elucidat(?:e|es|ed|ing)',
  'methodolog(?:y|ies)',
  'numerous',
  'so as to',
  'in the process of',
  'the fact that',
];
addRule(
  'wordy-phrase',
  new RegExp(`\\b(?:${wordyPhrases.join('|')})\\b`, 'i'),
  'wordy phrase; use the shorter plain form',
);

addRule(
  'transition-opener',
  /^\s*(?:[-*+]\s+|\d+[.)]\s+|>\s*|#{1,6}\s+)?(?:Moreover|Furthermore|Additionally|Consequently|Notably|Importantly|Ultimately|Indeed|Evidently|Undoubtedly|Significantly|Interestingly|Overall|In conclusion|In summary|To summarize|To sum up)\b/i,
  'formulaic transition opener; start with the point or drop it',
);

function parseArgs(argv) {
  const opts = { paths: [], json: false, report: false, help: false };

  for (const arg of argv) {
    if (arg === '-h' || arg === '--help') opts.help = true;
    else if (arg === '--json') opts.json = true;
    else if (arg === '--report') opts.report = true;
    else if (arg === '-') opts.paths.push('-');
    else if (arg.startsWith('-')) throw new Error(`unknown option: ${arg}`);
    else opts.paths.push(arg);
  }

  return opts;
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  const files = [];

  for (const entry of entries) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile() && PROSE_EXTENSIONS.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }

  return files;
}

async function collectFiles(rawPaths) {
  const files = [];
  const seen = new Set();

  for (const raw of rawPaths) {
    if (raw === '-') continue;
    const abs = path.resolve(raw);
    let stat;
    try {
      stat = await fs.stat(abs);
    } catch {
      throw new Error(`path not found: ${raw}`);
    }

    if (stat.isDirectory()) {
      for (const file of await walk(abs)) {
        if (seen.has(file)) continue;
        seen.add(file);
        files.push(file);
      }
    } else if (stat.isFile()) {
      if (seen.has(abs)) continue;
      seen.add(abs);
      files.push(abs);
    }
  }

  return files;
}

async function readStdin() {
  const chunks = [];
  for await (const chunk of process.stdin) chunks.push(chunk);
  return Buffer.concat(chunks).toString('utf8');
}

function scanText(text, ext, displayName) {
  const clean = sanitize(text, ext);
  const originalLines = text.replace(/\r\n?/g, '\n').split('\n');
  const cleanLines = clean.split('\n');
  const findings = [];
  const seen = new Set();

  for (let lineIndex = 0; lineIndex < cleanLines.length; lineIndex += 1) {
    const line = cleanLines[lineIndex];
    if (!line.trim()) continue;

    for (const rule of rules) {
      rule.regex.lastIndex = 0;
      let match;
      while ((match = rule.regex.exec(line)) !== null) {
        if (match[0].length === 0) {
          rule.regex.lastIndex += 1;
          continue;
        }

        const key = `${lineIndex}|${match.index}|${match[0].toLowerCase()}`;
        if (seen.has(key)) continue;
        seen.add(key);

        findings.push({
          file: displayName,
          line: lineIndex + 1,
          column: match.index + 1,
          rule: rule.id,
          match: match[0].trim(),
          message: rule.message,
          excerpt: (originalLines[lineIndex] ?? '').trim().slice(0, 200),
        });
      }
    }
  }

  findings.sort((a, b) => a.line - b.line || a.column - b.column || a.rule.localeCompare(b.rule));
  return findings;
}

async function main() {
  let opts;
  try {
    opts = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`error: ${error.message}\n`);
    console.error(HELP);
    process.exitCode = 1;
    return;
  }

  if (opts.help) {
    console.log(HELP);
    return;
  }

  if (!opts.paths.length) {
    console.error(`error: provide at least one file, directory, or - for stdin\n`);
    console.error(HELP);
    process.exitCode = 1;
    return;
  }

  let filePaths;
  try {
    filePaths = await collectFiles(opts.paths);
  } catch (error) {
    console.error(`error: ${error.message}`);
    process.exitCode = 1;
    return;
  }

  const targets = filePaths.map((file) => ({
    display: path.relative(process.cwd(), file) || file,
    ext: path.extname(file).toLowerCase(),
    read: () => fs.readFile(file, 'utf8'),
  }));

  if (opts.paths.includes('-')) {
    const stdinText = await readStdin();
    targets.unshift({
      display: '<stdin>',
      ext: '.md',
      read: async () => stdinText,
    });
  }

  const allFindings = [];
  const scanned = [];
  let readErrors = 0;

  for (const target of targets) {
    let text;
    try {
      text = await target.read();
    } catch (error) {
      console.error(`error: could not read ${target.display}: ${error.message}`);
      readErrors += 1;
      continue;
    }

    if (text.includes('\u0000')) {
      console.error(`skipping binary file: ${target.display}`);
      continue;
    }

    scanned.push(target.display);
    allFindings.push(...scanText(text, target.ext, target.display));
  }

  const byRule = {};
  for (const finding of allFindings) {
    byRule[finding.rule] = (byRule[finding.rule] ?? 0) + 1;
  }

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          scanned,
          summary: {
            files: scanned.length,
            findings: allFindings.length,
            byRule,
          },
          findings: allFindings,
        },
        null,
        2,
      ),
    );
  } else if (!allFindings.length) {
    console.log(`no findings in ${scanned.length} file(s).`);
  } else {
    let currentFile = null;
    for (const finding of allFindings) {
      if (finding.file !== currentFile) {
        currentFile = finding.file;
        console.log(`\n${currentFile}`);
      }
      console.log(`  ${finding.line}: [${finding.rule}] ${finding.message}`);
      console.log(`     ${finding.excerpt}`);
    }

    const affectedFiles = new Set(allFindings.map((finding) => finding.file)).size;
    console.log(`\n${allFindings.length} finding(s) in ${affectedFiles} of ${scanned.length} file(s).`);
    console.log(
      `by rule: ${Object.entries(byRule)
        .sort((a, b) => b[1] - a[1])
        .map(([rule, count]) => `${rule}=${count}`)
        .join(', ')}`,
    );
  }

  if (readErrors > 0) process.exitCode = 1;
  else if (allFindings.length > 0 && !opts.report) process.exitCode = 1;
}

await main();

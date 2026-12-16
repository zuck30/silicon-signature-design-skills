#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { createRequire } from 'node:module';

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff']);
const SKIPPED_EXTENSIONS = new Set(['.gif', '.svg']);
const ALLOWED_FORMATS = new Set(['webp', 'avif']);

const HELP = `Usage:
  node optimize-images.mjs <input...> --out <dir> [options]

Encodes raster images to smaller webp or avif files without touching the
source files. Outputs are named <name>-<width>w.<format> and skip any output
that is not smaller than its source.

Options:
  --out <dir>          output directory, required, must be outside input dirs
  --formats <list>     comma list of webp,avif (default: webp)
  --widths <list>      comma list of widths in px, e.g. 480,768,1200
                       (default: source width; never upscales)
  --quality <spec>     e.g. webp=78,avif=52 or a single number for all
                       (default: webp=78,avif=52)
  --manifest <file>    write a json report of every output and skip
  --force              overwrite existing generated files in the output dir
  -h, --help           show this help

Requires sharp in the current project:
  npm install --no-save sharp
`;

function parseWidths(value) {
  const widths = value.split(',').map((part) => part.trim()).filter(Boolean);
  if (!widths.length) throw new Error('--widths requires at least one number');
  const parsed = widths.map((part) => {
    const width = Number(part);
    if (!Number.isInteger(width) || width < 1) {
      throw new Error(`--widths expects positive integers, got: ${value}`);
    }
    return width;
  });
  return [...new Set(parsed)].sort((a, b) => a - b);
}

function parseQuality(value) {
  const quality = { webp: 78, avif: 52 };
  for (const chunk of value.split(',')) {
    const trimmed = chunk.trim();
    if (!trimmed) continue;
    const parts = trimmed.includes('=') ? trimmed.split('=') : ['all', trimmed];
    if (parts.length !== 2) throw new Error(`invalid --quality entry: ${trimmed}`);
    const key = parts[0].trim();
    const number = Number(parts[1]);
    if (!Number.isInteger(number) || number < 1 || number > 100) {
      throw new Error(`--quality values must be integers from 1 to 100, got: ${trimmed}`);
    }
    if (key === 'all') {
      for (const format of ALLOWED_FORMATS) quality[format] = number;
    } else if (ALLOWED_FORMATS.has(key)) {
      quality[key] = number;
    } else {
      throw new Error(`unknown --quality format: ${key}`);
    }
  }
  return quality;
}

function parseArgs(argv) {
  const opts = {
    inputs: [],
    out: null,
    formats: ['webp'],
    widths: [],
    quality: { webp: 78, avif: 52 },
    force: false,
    manifest: null,
    help: false,
  };

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    const nextValue = () => {
      const value = argv[index + 1];
      if (value === undefined) throw new Error(`${arg} requires a value`);
      index += 1;
      return value;
    };

    if (arg === '-h' || arg === '--help') {
      opts.help = true;
    } else if (arg === '--out') {
      opts.out = nextValue();
    } else if (arg === '--formats') {
      const formats = nextValue().split(',').map((part) => part.trim().toLowerCase()).filter(Boolean);
      if (!formats.length) throw new Error('--formats requires at least one format');
      for (const format of formats) {
        if (!ALLOWED_FORMATS.has(format)) {
          throw new Error(`unsupported format: ${format} (use webp or avif)`);
        }
      }
      opts.formats = [...new Set(formats)];
    } else if (arg === '--widths') {
      opts.widths = parseWidths(nextValue());
    } else if (arg === '--quality') {
      opts.quality = parseQuality(nextValue());
    } else if (arg === '--manifest') {
      opts.manifest = nextValue();
    } else if (arg === '--force') {
      opts.force = true;
    } else if (arg.startsWith('-')) {
      throw new Error(`unknown option: ${arg}`);
    } else {
      opts.inputs.push(arg);
    }
  }

  return opts;
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function loadSharp() {
  const projectRequire = createRequire(path.join(process.cwd(), 'package.json'));
  try {
    return projectRequire('sharp');
  } catch (error) {
    if (error && error.code === 'MODULE_NOT_FOUND') {
      throw new Error(
        'sharp is not installed in this project. run: npm install --no-save sharp (or npm install -D sharp)',
      );
    }
    throw error;
  }
}

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  entries.sort((a, b) => a.name.localeCompare(b.name));
  const files = [];
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (entry.isFile()) {
      files.push(full);
    }
  }
  return files;
}

async function collectInputs(rawInputs) {
  const items = [];
  const skipped = [];

  for (const raw of rawInputs) {
    const abs = path.resolve(raw);
    let stat;
    try {
      stat = await fs.stat(abs);
    } catch {
      throw new Error(`input not found: ${raw}`);
    }

    if (stat.isDirectory()) {
      const files = await walk(abs);
      for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        const rel = path.relative(abs, file);
        if (SUPPORTED_EXTENSIONS.has(ext)) items.push({ file, rel });
        else if (SKIPPED_EXTENSIONS.has(ext)) skipped.push({ file, rel });
      }
    } else if (stat.isFile()) {
      const ext = path.extname(abs).toLowerCase();
      const rel = path.basename(abs);
      if (SUPPORTED_EXTENSIONS.has(ext)) items.push({ file: abs, rel });
      else if (SKIPPED_EXTENSIONS.has(ext)) skipped.push({ file: abs, rel });
      else throw new Error(`unsupported input file type: ${raw}`);
    } else {
      throw new Error(`input is not a file or directory: ${raw}`);
    }
  }

  return { items, skipped };
}

async function assertOutputIsOutsideInputs(rawInputs, outAbs) {
  for (const raw of rawInputs) {
    const inputAbs = path.resolve(raw);
    const stat = await fs.stat(inputAbs);
    if (!stat.isDirectory()) continue;
    const rel = path.relative(inputAbs, outAbs);
    if (rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel))) {
      throw new Error(`--out must be outside input directory: ${raw}`);
    }
  }
}

async function encodeImage(sharp, source, output, format, width, quality) {
  const pipeline = sharp(source, { failOn: 'none' })
    .rotate()
    .resize({ width, withoutEnlargement: true, fit: 'inside' });

  if (format === 'webp') {
    pipeline.webp({ quality, effort: 4, smartSubsample: true });
  } else {
    pipeline.avif({ quality, effort: 4, chromaSubsampling: '4:2:0' });
  }

  return pipeline.toFile(output);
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

  if (!opts.inputs.length) {
    console.error(`error: provide at least one input file or directory\n`);
    console.error(HELP);
    process.exitCode = 1;
    return;
  }

  if (!opts.out) {
    console.error(`error: --out is required so sources are never overwritten\n`);
    console.error(HELP);
    process.exitCode = 1;
    return;
  }

  try {
    const outAbs = path.resolve(opts.out);
    await assertOutputIsOutsideInputs(opts.inputs, outAbs);
    const sharp = loadSharp();
    const { items, skipped } = await collectInputs(opts.inputs);
    const manifest = [];

    if (!items.length) {
      console.warn('no supported raster images found (.jpg, .jpeg, .png, .webp, .tif, .tiff)');
    }

    let written = 0;
    let failed = 0;
    let totalOutputBytes = 0;
    const seenOutputs = new Map();

    for (const item of items) {
      const sourceAbs = path.resolve(item.file);
      const sourceRel = path.relative(process.cwd(), sourceAbs) || item.rel;
      let sourceBytes;
      let meta;

      try {
        sourceBytes = (await fs.stat(sourceAbs)).size;
        meta = await sharp(sourceAbs, { failOn: 'none' }).metadata();
        if (!meta.width || !meta.height) throw new Error('image has no readable dimensions');
      } catch (error) {
        failed += 1;
        manifest.push({ source: sourceRel, status: 'failed', reason: error.message });
        console.error(`${sourceRel}: failed to read (${error.message})`);
        continue;
      }

      let widths = opts.widths.length
        ? opts.widths.filter((width) => width <= meta.width)
        : [meta.width];
      if (!widths.length) widths = [meta.width];

      for (const width of widths) {
        for (const format of opts.formats) {
          const base = path.parse(sourceAbs).name;
          const relDir = path.dirname(item.rel);
          const outputRel = path.join(relDir, `${base}-${width}w.${format}`);
          const outputAbs = path.join(outAbs, outputRel);
          const outputDisplay = path.relative(process.cwd(), outputAbs);

          if (seenOutputs.has(outputAbs) && seenOutputs.get(outputAbs) !== sourceAbs) {
            manifest.push({
              source: sourceRel,
              output: outputDisplay,
              status: 'skipped',
              reason: 'output name collision with another source file',
            });
            console.warn(`${sourceRel}: skip ${outputDisplay} (name collision)`);
            continue;
          }
          seenOutputs.set(outputAbs, sourceAbs);

          if (!opts.force) {
            try {
              await fs.access(outputAbs);
              manifest.push({
                source: sourceRel,
                output: outputDisplay,
                status: 'skipped',
                reason: 'output exists; use --force to overwrite',
              });
              console.log(`${sourceRel}: skip ${outputDisplay} (exists; use --force)`);
              continue;
            } catch {
              // output does not exist yet
            }
          }

          try {
            await fs.mkdir(path.dirname(outputAbs), { recursive: true });
            const info = await encodeImage(
              sharp,
              sourceAbs,
              outputAbs,
              format,
              width,
              opts.quality[format],
            );

            if (info.size >= sourceBytes) {
              await fs.unlink(outputAbs).catch(() => {});
              manifest.push({
                source: sourceRel,
                output: outputDisplay,
                format,
                width,
                sourceBytes,
                outputBytes: info.size,
                status: 'skipped',
                reason: 'output is not smaller than the source',
              });
              console.log(
                `${sourceRel}: skip ${format} ${width}w (output ${formatBytes(info.size)} is not smaller than ${formatBytes(sourceBytes)})`,
              );
              continue;
            }

            const savedPercent = ((1 - info.size / sourceBytes) * 100).toFixed(1);
            written += 1;
            totalOutputBytes += info.size;
            manifest.push({
              source: sourceRel,
              sourceBytes,
              output: outputDisplay,
              outputBytes: info.size,
              format,
              width,
              quality: opts.quality[format],
              savedPercent: Number(savedPercent),
              status: 'written',
            });
            console.log(
              `${sourceRel}: ${format} ${width}w ${formatBytes(sourceBytes)} -> ${formatBytes(info.size)} (-${savedPercent}%)`,
            );
          } catch (error) {
            await fs.unlink(outputAbs).catch(() => {});
            failed += 1;
            manifest.push({
              source: sourceRel,
              output: outputDisplay,
              format,
              width,
              status: 'failed',
              reason: error.message,
            });
            console.error(`${sourceRel}: failed ${format} ${width}w (${error.message})`);
          }
        }
      }
    }

    console.log(
      `\nwrote ${written} variant(s) from ${items.length} image(s), ${formatBytes(totalOutputBytes)} total output`,
    );
    if (skipped.length) {
      console.log(
        `skipped ${skipped.length} gif/svg file(s); use gif2webp, ffmpeg, or svgo instead`,
      );
    }

    if (opts.manifest) {
      const manifestPath = path.resolve(opts.manifest);
      await fs.mkdir(path.dirname(manifestPath), { recursive: true });
      await fs.writeFile(
        manifestPath,
        `${JSON.stringify(
          {
            generatedAt: new Date().toISOString(),
            options: {
              formats: opts.formats,
              widths: opts.widths,
              quality: opts.quality,
            },
            variants: manifest,
          },
          null,
          2,
        )}\n`,
      );
      console.log(`manifest: ${path.relative(process.cwd(), manifestPath)}`);
    }

    if (failed > 0) process.exitCode = 1;
  } catch (error) {
    console.error(`error: ${error.message}`);
    process.exitCode = 1;
  }
}

await main();

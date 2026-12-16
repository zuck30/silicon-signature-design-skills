---
name: compress-web-assets
description: compress oversized images, video, audio, fonts, documents, and other static assets to speed up site loads. use when a site has huge media files, slow page loads, or needs webp, avif, or responsive image variants.
---

![skill preview](./screenshot.webp)

# compress web assets

this skill shrinks site payloads without changing how the site looks. find the largest files first, encode each one in the right format, generate only the sizes the layout actually renders, and update every reference before calling the work done. preserve existing copy, layout, colors, typography, and behavior unless the request asks to change them too.

## the rule

- never delete or overwrite the only copy of a source asset. work from a clean git state, or move originals to `assets-src/` outside the deployed directory. write optimized files to a separate folder until they are verified.
- measure before encoding. sort assets by size and by bytes per rendered slot; one 4 mb hero matters more than fifty 20 kb icons.
- match the format to the content. never rename `.jpg` to `.webp` without re-encoding, never convert svg logos or icons to raster unless asked, and never convert a transparent image to jpeg without a deliberate matte.
- do not re-encode files that are already below budget. skip any output that is larger than its source or saves less than about 10 percent, unless it enables responsive delivery.
- generate responsive variants for raster images rendered wider than a thumbnail. cap the largest width at layout width times 2 for high-density screens and never upscale.
- preserve animation, alpha transparency, orientation, and animation timing. preserve the color profile when brand or product color accuracy matters; otherwise convert to srgb.
- do not gzip or brotli assets that are already compressed (webp, avif, png, jpeg, gif, mp4, webm, woff2, pdf, zip). use text compression for html, css, js, json, svg, and xml.
- do not base64-embed large images, fonts, or video in css or js. ship them as separate cacheable files.

## quick format picker

| content | target |
| --- | --- |
| photo, hero, banner, product shot | `avif` then `webp`, with a resized `jpeg` fallback when a fallback is needed |
| screenshot, ui mockup, image with text | `webp` lossless or near-lossless, or optimized `png`; never a blurry low-quality lossy encode |
| image with transparency | `webp` or `avif` with alpha; `png` when lossless edges matter |
| logo, icon, line art, flat illustration | optimized `svg`; keep it vector |
| animated gif | animated `webp`, or `webm`/`mp4` for larger loops |
| video | `mp4` (h.264) for compatibility plus `webm` (vp9 or av1) when it saves bytes; downscale, strip silent audio, use `+faststart` |
| audio | `mp3`/`aac` for compatibility, `opus` when supported; lower bitrate for speech and short loops |
| webfont | `woff2`, subset, only the weights and styles the page uses |
| pdf or document | compressed pdf, lower-dpi scans, or a download link instead of inline preview |
| html, css, js, json, svg text | minify, split large bundles, and serve with gzip or brotli |

## workflow

### 1. audit

list the largest media and document files first. exclude generated and vendored directories, and compare bytes, not just file count.

```sh
find . -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname '*.avif' -o -iname '*.gif' -o -iname '*.svg' -o -iname '*.mp4' -o -iname '*.webm' -o -iname '*.mov' -o -iname '*.mp3' -o -iname '*.wav' -o -iname '*.pdf' -o -iname '*.woff' -o -iname '*.woff2' \) \
  -not -path './.git/*' -not -path './node_modules/*' -not -path './dist/*' -not -path './build/*' -not -path './.next/*' \
  -exec du -k {} + | sort -nr | head -40
```

also check large html, css, js, and json files if media is already small. set a target from the budgets in `references/formats.md`, and record the before sizes of the top offenders.

### 2. inspect and classify

for each candidate, check dimensions, alpha, animation, duration, and format. compare the intrinsic width with the rendered css width at mobile and desktop breakpoints. decide whether the file needs resizing, re-encoding, a responsive variant set, minification, or removal from the page. do not delete unused assets without approval; list them as candidates.

use `magick identify`, `file`, or `ffprobe` as shown in `references/recipes.md`. for raster images, `scripts/optimize-images.mjs` reads dimensions and alpha automatically.

### 3. encode and resize

for batches of raster images (`.jpg`, `.jpeg`, `.png`, `.webp`, `.tif`, `.tiff`), use the included script. it requires `sharp` in the project, never touches inputs, preserves subfolders, never upscales, and skips outputs that are not smaller than the source.

```sh
npm install --no-save sharp
node <skill-dir>/scripts/optimize-images.mjs public/images \
  --out .optimized/images \
  --formats webp,avif \
  --widths 480,768,1200,1600 \
  --quality webp=78,avif=52 \
  --manifest .optimized/manifest.json
```

replace `<skill-dir>` with the installed skill folder. start with quality around `webp=78` and `avif=52` for photos; use lossless for text-heavy screenshots. inspect the results and adjust. outputs are named `<name>-<width>w.<format>`.

for gif, video, audio, svg, fonts, pdf, and text assets, use the commands in `references/recipes.md`. for sizing ladders and format quality starting points, see `references/formats.md`.

### 4. wire the site

new extensions need new references. a renamed file with old references is a broken image.

- update html, css, js, ts, json, markdown, cms templates, feeds, and manifests that point at the old path.
- use `<picture>` with `avif`, `webp`, and an `<img>` fallback when converting jpg or png and fallback matters. when every supported browser accepts webp, direct `<img src="...webp">` is fine.
- pair `srcset` with a `sizes` value that matches the real layout. an inaccurate `sizes` makes the browser download the wrong variant.
- set intrinsic `width` and `height` on images to prevent layout shift.
- never lazy-load the lcp hero image. use `fetchpriority="high"` and `decoding="async"` on it; use `loading="lazy"` for below-the-fold media.
- for video, provide `poster` and multiple `<source>` types. keep decorative loops short and muted; use a real streaming setup or lazy click-to-play for long video.
- keep original files outside the deployed directory, or keep them in git history, before removing old deployed copies. remove them only after all references and tests pass.

see `references/recipes.md` for ready-made `<picture>`, `<img>`, and `<video>` patterns.

### 5. verify

- compare before and after bytes for each replaced asset and for the overall media payload. skip or revert anything that is larger or not visibly acceptable.
- view optimized images at their real rendered width and at 2x zoom. check faces, fine text, gradients for banding, alpha edges, and animation timing.
- search for old filenames and confirm no dangling references remain, then run the build and open the site.
- check the network panel or build output for 404s, wrong content types, oversized variants, and accidental preloads.
- check mobile and desktop widths. optionally run lighthouse to confirm lcp and total byte improvements.
- report what changed, the biggest before/after assets, total output bytes, and any skipped or failed files.

## common mistakes

- converting every image to low-quality lossy webp, making screenshots and text unreadable.
- renaming a jpeg to `.webp` instead of encoding it, or leaving the original huge fallback in the hot path.
- generating one 4000px image and only changing its format instead of serving a 1200px variant.
- converting svg logos or icons to png, or rasterizing flat illustrations.
- losing transparency, exif orientation, or animation frames during conversion.
- deleting originals or old files before updating references and testing the build.
- adding six variants where two are enough, or generating variants for tiny icons.
- compressing already-compressed formats with gzip or brotli, or base64-inlining huge assets.

## verification checklist

1. every source has a preserved original outside the deploy path or in version control.
2. the largest media files have modern formats, sensible dimensions, and visibly acceptable quality.
3. responsive images have matching `srcset` and `sizes`, plus fallbacks where needed.
4. the lcp image is not lazy-loaded and has explicit dimensions.
5. no old filename references remain; the build passes and media loads in the browser.
6. outputs that were larger or worse than their source were skipped.
7. no unrelated copy, layout, colors, or behavior changed.

## references

- `references/formats.md`: format choices, quality starting points, size budgets, responsive ladders, and fallbacks.
- `references/recipes.md`: audit, conversion, video, audio, svg, font, pdf, wiring, and verification commands.
- `scripts/optimize-images.mjs`: batch encoder for raster images using sharp.

# format and budget guide

use these numbers as starting points, then inspect the real output. the right balance depends on the design, the content, and the network your visitors use. when a site is already fast, compare before and after bytes instead of chasing a fixed budget.

## size budgets

| asset | starting budget after compression |
| --- | --- |
| lcp hero image, largest selected variant | 200 to 300 kb |
| in-content photo or card image | 80 to 200 kb |
| thumbnail, avatar, or raster icon | 20 to 60 kb |
| decorative video loop | 1 to 2 mb total; prefer poster plus click-to-play for anything longer |
| short audio clip | 500 kb to 1 mb, or stream it |
| webfont file | 50 to 100 kb per file, ideally 200 to 300 kb of custom fonts on first load |
| pdf shown inline | 1 to 2 mb, otherwise offer it as a download |
| initial page transfer (html, css, js, fonts, above-fold images) | aim for 1 to 2 mb; adjust for the product |

if a file is already below budget, leave it alone unless converting it clearly helps. do not shrink a 12 kb icon into a 10 kb icon and count it as the main win.

## quality starting points

| format | starting setting | notes |
| --- | --- | --- |
| `webp` photo | quality 72 to 82, method 6 or sharp effort 4 to 6 | compare at 1x and 2x; lower quality works for small thumbnails, higher for large detailed art |
| `webp` screenshot or text | lossless or near-lossless | if lossy is required, use 85 to 92 and check small text at 2x; blurry text is not a win |
| `avif` photo | quality 45 to 55, speed 4 to 6 | smaller than webp on most photos; encode time is slower |
| `avif` screenshot or text | quality 55 to 65, or lossless when the encoder supports it | always inspect edges and small type |
| `jpeg` fallback | quality 80 to 84, progressive | only generate if a fallback needs it; keep the existing fallback otherwise |
| `png` | maximum lossless compression | strip metadata and optimize; avoid lossy palette tools on gradients and photos |
| `svg` | svgo multipass | keep `viewBox`; disable id cleanup when css, js, or `<use>` references ids |
| `h.264` video | crf 23 to 28, slow preset, `yuv420p` | widest compatibility; add `-movflags +faststart` |
| `vp9` video | crf 30 to 36, `-b:v 0`, row-mt on | often smaller than h.264 at similar quality; check encode time |
| `av1` video | crf 30 to 38, speed 4 to 8 | smallest option when the local encoder supports it; keep h.264 or vp9 fallback |
| `opus` audio | 64 to 96 kbps for speech and short loops | use aac or mp3 for broader compatibility |
| `aac` or `mp3` audio | 96 to 128 kbps, mono when one channel is enough | strip metadata and trim silence |

## responsive image ladders

generate only the widths the layout can select. start from these ranges and trim to the source width; never upscale.

| slot | widths to consider |
| --- | --- |
| avatar, small icon, emblem | 48, 96, 144, or exact rendered size times 2 |
| thumbnail, card, grid tile | 240, 320, 480, 640, 800 |
| article image, content block | 480, 768, 1024, 1280 |
| hero, full-width banner | 640, 960, 1280, 1600, 1920; add 2400 only for true full-bleed high-density art |

rules:

- cap width at layout width times 2, with dpr capped at 2. a 600px desktop column needs at most 1200px; a 390px mobile screen capped at 2 needs at most 780px.
- skip widths far above what any breakpoint can select. three well-chosen variants beat seven unused ones.
- exact-size icons or badges can be one file at their rendered size or 2x. svg is better when the asset is vector.
- in `<picture>`, every `<source>` and the `<img>` fallback should share the same aspect ratio so layout stays stable.
- pair `w` descriptors with `sizes`. if `sizes` says `100vw` but the slot is 320px wide, mobile downloads a much larger file than needed.

example ladder for a card that is full width on mobile and 320px wide on desktop:

```html
<img
  src="/images/card-640w.webp"
  srcset="/images/card-320w.webp 320w, /images/card-480w.webp 480w, /images/card-640w.webp 640w"
  sizes="(max-width: 700px) 92vw, 320px"
  width="640"
  height="400"
  alt="descriptive alt text"
  loading="lazy"
  decoding="async">
```

## format details

### photos and complex imagery

- avif first, webp second, jpeg fallback if legacy clients or email renderers need it.
- for most sites, generating avif and webp from the same responsive widths and using `<picture>` gives the best size with broad support.
- if an image is only a few kilobytes below budget, re-encoding it usually adds complexity without helping.

### screenshots, ui, and images with text

- webp lossless or near-lossless usually beats png by a wide margin without hurting legibility.
- avoid aggressive lossy quality. text edges, thin lines, and flat ui colors show artifacts first.
- for diagrams, charts, and line art, check whether svg is the real answer.

### transparency

- webp and avif preserve alpha. png remains the safe lossless choice when edges must be exact.
- never encode a transparent asset to jpeg unless you intentionally flatten it onto a known background color.
- inspect alpha edges on both light and dark surfaces.

### svg and icons

- keep logos, icons, line art, and flat illustrations as svg. optimize with svgo, keep `viewBox`, and avoid converting them to raster unless the asset is a complex photo-like illustration where avif or webp will actually be smaller.
- remove editor metadata, comments, hidden layers, and unused defs. keep ids that are referenced by `<use>`, css, or javascript.
- consider an svg sprite or inline symbol sheet for many small icons, but do not inline hundreds of kilobytes into every html response.

### animated gif and short loops

- small, short gifs: animated webp, checking loop count, frame delay, and transparency.
- longer or larger loops: webm or mp4 in a muted `<video>` often wins by a large margin.
- never let several large autoplaying videos run offscreen. use a compressed poster image, lazy-start via intersection observer, or click-to-play for long content.
- verify the loop seam, playback on mobile safari, and that `playsinline` is present.

### video

- cap resolution at the rendered width, or 1080p for normal full-width content. 720p is often enough for cards and mobile crops.
- encode mp4 with h.264 as the compatibility baseline, and optionally webm with vp9 or av1 when it saves meaningful bytes.
- use `-an` for silent decorative video. keep audio only when the content needs it.
- set `preload="metadata"` rather than `preload="auto"` for large files. add a compressed `poster`.
- keep aspect ratio with even dimensions such as `-2` in ffmpeg scale filters.
- long video belongs on a streaming platform or adaptive-bitrate host, not as one downloaded mp4.

### audio

- trim silence and leading/trailing dead air first, then lower bitrate and use mono for voice.
- use aac in `.m4a` or mp3 for compatibility, opus for smaller files when the playback environment supports it.
- avoid loading large audio files on page load; use `preload="none"` or click-to-play.

### fonts and documents

- webfonts: convert to woff2, remove unused weights and styles, subset to the characters actually used. use `unicode-range` and keep a system fallback; do not subset so tightly that content which changes at runtime loses glyphs.
- pdfs: compress with ghostscript or equivalent, downsample embedded scans, and keep text searchable. linearizing with qpdf helps fast web view without changing content.
- if a pdf is only linked as a download, move it off the critical path and consider whether the page itself needs a smaller preview image first.

### text assets and delivery

- minify js, css, html, json, and svg. split or tree-shake large bundles instead of shipping one giant file.
- serve text assets with gzip or brotli, and hash filenames so they can be cached for a long time.
- do not run gzip or brotli on webp, avif, png, jpeg, gif, mp4, webm, woff2, pdf, or zip; they are already compressed.
- remove unused libraries, duplicate assets, oversized icon packs, and base64-embedded media. a 500 kb base64 image also grows the css or js file that carries it.

## metadata and color

- auto-orient from exif before stripping metadata, or portrait photos can rotate sideways.
- strip exif, gps, xmp, and editor history for privacy and smaller files.
- keep or convert to an appropriate icc profile for color-critical product or brand imagery; do not blindly strip color profiles from wide-gamut assets.
- preserve original files outside the deployed directory or in git history.

## fallbacks and preloads

- convert to webp or avif freely; modern browsers support both. use `<picture>` with a fallback when legacy clients, email, cms previews, or third-party embeds need it.
- keep the fallback at a sensible size. do not preload the fallback if the browser will pick avif or webp; that wastes bytes.
- if preloading an lcp `<picture>`, use `imagesrcset` and `imagesizes` that match the chosen source. when unsure, prefer `fetchpriority="high"` on the `<img>` over a preload hint.
- lcp images get `loading="eager"` or no loading attribute, `fetchpriority="high"`, and `decoding="async"`. everything below the fold gets `loading="lazy"`.

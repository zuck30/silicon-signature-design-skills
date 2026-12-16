# recipes

commands assume the project root and a unix-like shell with the relevant tools installed. flags vary slightly between versions; check `<tool> --help` when a command is rejected. write optimized files to a separate folder and never point an output path at a source file.

## audit

largest media and document files:

```sh
find . -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.webp' -o -iname '*.avif' -o -iname '*.gif' -o -iname '*.svg' -o -iname '*.mp4' -o -iname '*.webm' -o -iname '*.mov' -o -iname '*.mp3' -o -iname '*.wav' -o -iname '*.pdf' -o -iname '*.woff' -o -iname '*.woff2' \) \
  -not -path './.git/*' -not -path './node_modules/*' -not -path './dist/*' -not -path './build/*' -not -path './.next/*' \
  -exec du -k {} + | sort -nr | head -40
```

largest text assets:

```sh
find . -type f \( -iname '*.html' -o -iname '*.css' -o -iname '*.js' -o -iname '*.mjs' -o -iname '*.json' \) \
  -not -path './.git/*' -not -path './node_modules/*' -not -path './dist/*' -not -path './build/*' -not -path './.next/*' \
  -exec du -k {} + | sort -nr | head -20
```

folder totals for a before snapshot:

```sh
du -sh public public/images public/videos 2>/dev/null || true
```

## inspect

```sh
magick identify -format '%f %wx%h %[channels] %b\n' path/to/image.jpg
# macos without imagemagick:
sips -g pixelWidth -g pixelHeight -g hasAlpha path/to/image.png

file path/to/image.webp
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 path/to/video.mp4
```

note the source width, whether it has alpha, whether it animates, and the css width it renders at on mobile and desktop.

## batch images

`scripts/optimize-images.mjs` wraps `sharp`, never edits inputs, keeps subfolders, and skips any output that is not smaller than its source. install `sharp` in the project first if it is not already there.

```sh
npm install --no-save sharp

node /path/to/compress-web-assets/scripts/optimize-images.mjs public/images \
  --out .optimized/images \
  --formats webp,avif \
  --widths 480,768,1200,1600 \
  --quality webp=78,avif=52 \
  --manifest .optimized/manifest.json
```

notes:

- replace `/path/to/compress-web-assets` with the installed skill folder.
- the output dir must be outside every input dir. inputs are never overwritten.
- omit `--widths` to encode only at the source width. requested widths above the source width are ignored; nothing is upscaled.
- outputs are named `<name>-<width>w.<format>`, so `hero.jpg` at width 1200 becomes `hero-1200w.webp` and `hero-1200w.avif`.
- generated gif and svg files are skipped on purpose. use the recipes below for those.
- reruns skip existing outputs unless `--force` is passed. `--force` overwrites only outputs in the output dir.
- inspect the largest outputs visually before replacing anything in the deploy path.

## single images

webp with `cwebp`:

```sh
cwebp -q 78 -m 6 -metadata none photo.jpg -o photo.webp
cwebp -q 55 -m 6 -preset photo photo.jpg -o photo-small.webp

# screenshot or text-heavy image, lossless
cwebp -lossless -z 9 -metadata none screenshot.png -o screenshot.webp

# near-lossless when lossless is still too large; inspect small text at 2x
cwebp -near_lossless 60 -z 9 -metadata none screenshot.png -o screenshot-near.webp

# keep an icc profile on color-critical images
cwebp -q 78 -m 6 -metadata icc product.jpg -o product.webp
```

avif with `avifenc`:

```sh
avifenc -q 52 -s 6 -y 420 --sharpyuv --ignore-exif --ignore-xmp photo.jpg photo.avif
avifenc -q 55 -s 6 -y 420 --sharpyuv --ignore-exif --ignore-xmp transparent.png transparent.avif
```

use a higher quality and let chroma default to 444 for text or line art where 420 softens edges. test alpha edges when converting transparency.

imagemagick fallback:

```sh
magick photo.jpg -auto-orient -resize '1600x1600>' -quality 82 photo-1600w.webp
magick photo.jpg -auto-orient -resize '1280x1280>' -quality 82 -strip photo-fallback-1280w.jpg
```

`-strip` removes metadata, including icc profiles. keep the profile or convert to srgb first when color accuracy matters. if imagemagick lacks webp or avif support, use `cwebp`, `avifenc`, or the batch script.

## animated gif

lossy animated webp with `gif2webp`:

```sh
gif2webp -lossy -q 75 -m 6 -metadata none input.gif -o output.webp
```

if the result is larger than the gif, looks worse, or changes timing, try `gif2webp -m 6 -metadata none input.gif -o output.webp` or convert to video.

gif to muted video loop:

```sh
ffmpeg -i input.gif \
  -vf "scale='min(960,iw)':-2:flags=lanczos" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -movflags +faststart -an output.mp4

ffmpeg -i input.gif \
  -vf "scale='min(960,iw)':-2:flags=lanczos" \
  -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 -an output.webm
```

check loop timing and transparency after conversion. videos do not carry gif transparency, so pick a background that fits the design.

## video

h.264 mp4 baseline with audio:

```sh
ffmpeg -i input.mov \
  -vf "scale='min(1920,iw)':-2:flags=lanczos" \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p \
  -c:a aac -b:a 128k \
  -movflags +faststart \
  output.mp4
```

replace the audio flags with `-an` when the video is silent or decorative. lower `1920` to the rendered width, or to 1280 for a lighter mobile-friendly file.

vp9 webm option when it saves meaningful bytes:

```sh
ffmpeg -i input.mov \
  -vf "scale='min(1920,iw)':-2:flags=lanczos" \
  -c:v libvpx-vp9 -crf 34 -b:v 0 -row-mt 1 \
  -c:a libopus -b:a 96k \
  output.webm
```

poster frame:

```sh
ffmpeg -ss 00:00:01 -i output.mp4 -frames:v 1 poster.png
cwebp -q 78 -m 6 poster.png -o poster.webp
```

check the first seconds, a middle seek point, and the final loop seam. keep `+faststart` on mp4 so playback can begin before the full file downloads.

## audio

```sh
# mono speech or short voice clip
ffmpeg -i input.wav -map_metadata -1 -ac 1 -c:a libmp3lame -b:a 96k output.mp3

# aac in m4a for broad compatibility; drop -ac 1 and use 128k for stereo music
ffmpeg -i input.wav -map_metadata -1 -c:a aac -b:a 128k -movflags +faststart output.m4a

# opus when the playback environment supports it
ffmpeg -i input.wav -map_metadata -1 -c:a libopus -b:a 80k output.opus
```

trim silence first with an audio editor or ffmpeg silence filters, then lower bitrate until quality is acceptable. use `preload="none"` on audio elements that are not essential on first load.

## svg

safe single file and folder optimization with output written elsewhere:

```sh
npx svgo -i public/logo.svg -o .optimized/logo.svg --multipass
npx svgo -f public/icons -r -o .optimized/icons --multipass
```

if css, js, or `<use>` references ids inside the svg, keep ids during cleanup:

```js
// svgo.config.mjs
export default {
  multipass: true,
  plugins: [
    {
      name: 'preset-default',
      params: {
        overrides: {
          cleanupIds: false,
        },
      },
    },
  ],
};
```

```sh
npx svgo -i public/logo.svg -o .optimized/logo.svg --multipass --config svgo.config.mjs
```

do not use `prefixIds` unless you also update every css, js, and `<use>` reference that targets those ids. always view the optimized svg in the browser; gradients, masks, and filters are where svgo changes show up.

## fonts

subset with `pyftsubset` from fonttools. keep a fallback font and only subset to ranges you can guarantee.

```sh
# latin body font with common punctuation and layout features
pyftsubset body.ttf \
  --unicodes='U+0000-00FF,U+2000-206F' \
  --layout-features='*' \
  --flavor=woff2 \
  --output-file=body-latin.woff2

# display font limited to the exact glyphs used in the static heading or logo
pyftsubset display.ttf \
  --text-file=used-glyphs.txt \
  --flavor=woff2 \
  --output-file=display-subset.woff2
```

serving pattern:

```css
@font-face {
  font-family: "Body";
  src: url("/fonts/body-latin.woff2") format("woff2");
  font-display: swap;
  unicode-range: U+0000-00FF, U+2000-206F;
}
```

remove unused weights and styles before encoding. keep subset files broad enough for user content that changes at runtime, or fall back to system fonts for missing glyphs.

## pdf

lossy recompression and image downsampling with ghostscript:

```sh
gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.5 -dPDFSETTINGS=/ebook \
  -dNOPAUSE -dQUIET -dBATCH \
  -sOutputFile=optimized.pdf input.pdf
```

`/ebook` targets roughly 150 dpi; `/screen` is smaller at roughly 72 dpi for screen-only previews. test that text stays selectable, links work, and forms survive. some text-heavy pdfs shrink very little; that is fine.

lossless structure optimization and fast web view with qpdf:

```sh
qpdf --linearize --object-streams=generate input.pdf optimized.pdf
```

for scanned pdfs, `ocrmypdf --optimize 1 --skip-text input.pdf output.pdf` can optimize images while keeping existing text, when installed. if the pdf is not needed inline, link it as a download and keep it off the first load.

## text assets

minify and split bundles with the project bundler, or with `esbuild` when none exists:

```sh
npx esbuild src/app.js --bundle --minify --splitting --format=esm --outdir=dist
```

precompress for hosts that serve static `.gz` or `.br` siblings:

```sh
gzip -9 -k app.js
brotli -q 11 -k app.js
```

prefer server-level gzip or brotli for text responses and long-lived caching with hashed filenames. never precompress images, video, audio, woff2, pdf, or zip.

## wiring patterns

### responsive hero with fallbacks

```html
<picture>
  <source
    type="image/avif"
    srcset="/images/hero-640w.avif 640w, /images/hero-960w.avif 960w, /images/hero-1280w.avif 1280w, /images/hero-1600w.avif 1600w"
    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px">
  <source
    type="image/webp"
    srcset="/images/hero-640w.webp 640w, /images/hero-960w.webp 960w, /images/hero-1280w.webp 1280w, /images/hero-1600w.webp 1600w"
    sizes="(max-width: 768px) 100vw, (max-width: 1280px) 90vw, 1200px">
  <img
    src="/images/hero-fallback-1280w.jpg"
    width="1600"
    height="900"
    alt="descriptive alt text"
    fetchpriority="high"
    decoding="async">
</picture>
```

the fallback can also have a `srcset` of resized jpeg files. all sources should share the same aspect ratio. the lcp image never gets `loading="lazy"`. if the hero is below the fold on some layouts, reconsider which image is actually the lcp.

### direct webp image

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

### video loop and content video

```html
<!-- short decorative loop, below the fold, lazy-started if possible -->
<video
  autoplay
  muted
  loop
  playsinline
  preload="metadata"
  poster="/media/loop-poster.webp"
  width="1280"
  height="720">
  <source src="/media/loop.webm" type="video/webm">
  <source src="/media/loop.mp4" type="video/mp4">
</video>

<!-- content video with controls -->
<video controls preload="metadata" poster="/media/clip-poster.webp" width="1280" height="720">
  <source src="/media/clip.webm" type="video/webm">
  <source src="/media/clip.mp4" type="video/mp4">
</video>
```

do not put `autoplay` on several large offscreen videos. start them with intersection observer or let visitors click play.

### css backgrounds

replace large css background images with an `<img>` and `object-fit` so `srcset` and `sizes` work:

```html
<div class="hero">
  <img
    class="hero-media"
    src="/images/hero-1280w.webp"
    srcset="/images/hero-640w.webp 640w, /images/hero-960w.webp 960w, /images/hero-1280w.webp 1280w, /images/hero-1600w.webp 1600w"
    sizes="100vw"
    width="1600"
    height="900"
    alt=""
    fetchpriority="high"
    decoding="async">
  <!-- foreground content -->
</div>
```

```css
.hero {
  position: relative;
  overflow: hidden;
}
.hero-media {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

if the background must stay in css, encode exact sizes for each breakpoint and use `image-set()` or media queries; do not ship a 4000px background for a 400px slot.

## verify

```sh
# folder totals
du -sh public/images .optimized/images

# largest generated outputs
find .optimized -type f -exec du -k {} + | sort -nr | head -20

# old filenames left anywhere in source
rg -n --hidden \
  --glob '!.git/**' \
  --glob '!node_modules/**' \
  --glob '!assets-src/**' \
  --glob '!dist/**' \
  'hero\.(jpg|jpeg|png)' .
```

after replacing assets:

1. run the project build and fix any missing file errors.
2. open the site at mobile and desktop widths and check the network panel for 404s, huge variants, wrong `content-type`, and unexpected preloads.
3. view the changed pages at 1x and 2x zoom; check faces, fine text, alpha edges, gradients, and loops.
4. confirm originals are preserved outside the deploy path or in git history.
5. run lighthouse or webpagetest if available and compare transfer bytes and lcp before and after.

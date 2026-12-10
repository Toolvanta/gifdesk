# Collage, GIF & Mockup Desk (gifdesk.netlify.app)

Collage, GIF & Mockup Desk is a free, browser-only workbench for putting images together and making them move: photo collages, Instagram grids, stitched strips, GIFs from video and frames, and clean mockups of screenshots, devices, code and social posts. It is for small sellers, creators, teachers and developers who need a finished visual in a few minutes without installing a design suite or uploading private files. This README is the build prompt: an AI agent given only this file should be able to build the whole site to a high standard.

## 1. Project at a glance

| Item | Value |
|---|---|
| Folder | `.` (repo root) |
| Live URL | https://gifdesk.netlify.app |
| Category | A. Image |
| Sister projects | imgshrink (Image Studio), picfixer (Photo Magic), pixelkit (Image Tools) |
| Local dev port | 4006 (`npm run dev`, which runs `next dev -p 4006`) |
| Tools ready | 0 of 15. Every tool is a coming-soon placeholder, and the live site shows only a coming-soon page |
| Audience 1: small sellers | Instagram and Daraz shop owners in Lahore, Karachi or Faisalabad who need a 2x2 product collage, a before/after of a repaired item, or a 9-tile grid launch, made on a phone between orders |
| Audience 2: creators and social media managers | People who turn a 6-second screen recording into a GIF for X or Slack, split a panorama into a carousel, or need a polished screenshot for a LinkedIn post |
| Audience 3: developers and SaaS founders | People who need a code snippet as a crisp image, a screenshot inside a neutral browser frame, or a phone mockup of their app for a README, a launch post or a pitch deck |
| Audience 4: teachers and families | A teacher annotating a worksheet screenshot with arrows and numbers; a family making an Eid or wedding (mehndi, baraat, walima) collage to print on A4 or share on WhatsApp |
| One-line promise | Arrange, animate and frame your images on one desk, right in your browser, with nothing uploaded |

## 2. Prompt for the AI agent

You are building Collage, GIF & Mockup Desk at gifdesk.netlify.app: 15 browser-only tools for composing images (collages, grids, stitched strips, before/after comparisons, annotations), for making and fixing GIFs (from video, from frames, compressing, splitting, converting to video), and for presenting images (screenshot backgrounds, device frames, code images, browser frames, social post previews). None of the tools exist yet; each route is a placeholder. Your job is to make every one of them better than the ad-heavy online collage makers, upload-first GIF converters and sign-up-walled mockup generators people find today.

Your users are not designers. A seller in Karachi wants four product photos in a square with a 12 px white gap, exported at 1080 px, in under a minute on a mid-range Android phone. A developer wants a TypeScript snippet as a 2x PNG with the right colours. A teacher wants three red arrows and a numbered label on a screenshot. Each of them should get a good result by dropping files and pressing one button, then be able to refine it with precise controls.

The standard to beat: free web collage and GIF sites that upload files to a server, add watermarks, cap output resolution behind a paywall and bury the download under adverts. Beat them on privacy (nothing leaves the device), speed (Web Workers, no round trips), output quality (full resolution, correct colour, honest file size estimates) and finish (the canvas feels like a real desk, not a form).

Hard constraints:

- Browser only. No server, no uploads, no database, no paid API, no API routes or server actions.
- Next.js with `output: "export"`, trailing slashes, server-rendered content around client tool islands.
- English at the root plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh`, with RTL for Arabic and Urdu (section 6).
- The identity in section 5: Righteous and Rubik, `--tk-brand` #FF4F79 with mint green, the `canvas` layout and the film-strip tray.
- The technical SEO in section 7 and the on-page SEO in section 8.
- The quality bar in section 9: no dashes, no stock phrases, no fake numbers, typed code, tests for every pure function.
- No new npm dependency without the owner's approval. GIF encoding, decoding and ZIP writing are written in-house in `lib/` unless the owner approves a small library.

Order of work:

1. Shared desk shell: the canvas workspace, floating toolbars, the film-strip tray, file intake (drop, pick, paste), export sheet and the `lib/` engines (layout maths, GIF decode and encode, quantiser, ZIP).
2. Build tools in the order in section 3, setting `ready: true` and filling `h1`, `intro`, `keywords`, `related` and `lastModified` for each.
3. Write each tool page's content (section 8), then the legal pages, sponsor list and two blog posts.
4. Apply the identity, then translations in the rollout order from section 6.
5. Run tests, the bundle check, Lighthouse and the link checker; deploy.

## 3. Tools and features

None of the 15 tools is built. The placeholder pages say "Coming soon" and the descriptions in `site.config.ts` are generic and contain em dashes, which must be replaced when each tool is built.

| # | Tool | Route | Status | Priority |
|---|---|---|---|---|
| 1 | Collage Maker | `/` | Coming soon | P1 (home page tool) |
| 2 | Instagram Grid Splitter | `/instagram-grid-splitter/` | Coming soon | P1 |
| 3 | Image Stitcher | `/image-stitcher/` | Coming soon | P1 |
| 4 | Before/After Slider | `/before-after-slider/` | Coming soon | P2 |
| 5 | Image Annotator | `/image-annotator/` | Coming soon | P2 |
| 6 | Video to GIF | `/video-to-gif/` | Coming soon | P1 |
| 7 | GIF Maker & Editor | `/gif-maker-and-editor/` | Coming soon | P1 |
| 8 | GIF Compressor | `/gif-compressor/` | Coming soon | P1 |
| 9 | GIF to Video | `/gif-to-video/` | Coming soon | P2 |
| 10 | GIF Frame Splitter | `/gif-frame-splitter/` | Coming soon | P2 |
| 11 | Screenshot Beautifier | `/screenshot-beautifier/` | Coming soon | P2 |
| 12 | Device Mockup | `/device-mockup/` | Coming soon | P3 |
| 13 | Code to Image | `/code-to-image/` | Coming soon | P2 |
| 14 | Browser Window Frame | `/browser-window-frame/` | Coming soon | P3 |
| 15 | Social Post Mockup | `/social-post-mockup/` | Coming soon | P3 |

Shared engines in `lib/` (each pure and tested):

- `lib/layout/`: collage templates as fractional rectangles, gap and border maths, cover and contain fitting, focal points.
- `lib/gif/`: GIF89a decoder (LZW, disposal methods, transparency, local and global colour tables), encoder (LZW, NETSCAPE2.0 loop block, per-frame delay in centiseconds), colour quantiser (median cut, with an optional Floyd-Steinberg or ordered dither), frame differencing.
- `lib/video/`: frame grabbing from `<video>` with `requestVideoFrameCallback` or seek, and WebCodecs encode where supported.
- `lib/zip/`: a store-only ZIP writer for multi-file downloads.
- `lib/export/`: canvas size limits per browser, DPR scaling, PNG, JPG and WebP encoding, file-size estimates.

### 3.1 Collage Maker (`/`)

**Default flow:** drop 2 to 9 photos and the desk picks a fitting template (2 photos: side by side; 3: one large plus two stacked; 4: 2x2; 6: 3x2; 9: 3x3), fills each cell with cover fit centred on the image, applies an 8 px white gap and shows the result at 1080 x 1080 px. One button exports a JPG at quality 90.

**Inputs and controls:**

- Photos: JPG, PNG, WebP, AVIF where the browser decodes it, and GIF (first frame). Up to 20 images; warn above 12 on phones.
- Template: about 40 layouts grouped by photo count (1 to 9 plus freeform), shown as small diagrams.
- Canvas size: presets Square 1080 x 1080, Portrait 1080 x 1350, Story 1080 x 1920, Landscape 1920 x 1080, A4 print (2480 x 3508 at 300 DPI), Letter print (2550 x 3300 at 300 DPI), or custom width and height in px (100 to 8000).
- Gap: 0 to 80 px, default 8. Outer border: 0 to 120 px, default same as gap.
- Corner radius per cell: 0 to 60 px, default 0.
- Background: solid colour (default #FFFFFF), two-stop gradient, or blurred copy of the first photo.
- Per cell: drag to pan, pinch or wheel to zoom (100 to 400%), swap by dragging one photo onto another, rotate 90 degrees, flip, replace.
- Cell dividers: drag to resize rows and columns; the layout stays aligned to the gap.
- Text: optional caption bar (top or bottom) with one line of text, size 24 to 96 px.

**Outputs:** live preview on the canvas; export JPG (quality 60 to 100), PNG, or WebP; estimated file size before export; copy to clipboard (PNG); print view for A4 and Letter with the collage centred and margins of 10 mm.

**Advanced options:** freeform mode (cells become free rectangles that snap to 8 px guides), per-cell border colour, shadow on cells (0 to 24 px blur), export scale 1x or 2x for small canvases, and save the project as a `.gifdesk.json` file (layout plus settings, images embedded as data URLs only if the user ticks the box).

**Validation and edge cases:**

- Images far smaller than their cell: show an amber "will look soft" badge when the cell needs more than 150% upscaling.
- Very large photos (48 MP phone shots): downscale to 4096 px on the long side on import, keep the original only for final export if the canvas needs it.
- Canvas over the browser limit (iOS Safari caps canvas area; verify the current limit): reduce size and explain why.
- HEIC files: explain that the browser cannot read them and link to Image Studio's HEIC to JPG tool.
- Fewer photos than cells: empty cells show a "Drop a photo" target and are filled with the background on export if left empty, after a warning.
- EXIF orientation applied on import so phone photos are never sideways.

**Presets and examples:** "Eid Mubarak 2x2" with a caption bar, "Mehndi, baraat, walima" 3-photo strip, "Daraz product 2x2" on white with no gap, "Before and after" 2-cell, "Class photo board" A4 3x3, "Travel week" 7-photo freeform. The empty state loads four sample photos (taken by the owner or drawn, never stock) in the 2x2 template.

**Formula or method:** each template is a list of rectangles in 0 to 1 fractions. Pixel rectangles are `x = border + fx * (W - 2 * border)` adjusted so internal gaps equal the gap value exactly; cover fit uses `scale = max(cellW / imgW, cellH / imgH) * zoom`. Tests cover odd sizes where rounding could leave a 1 px seam.

**Privacy note:** photos are decoded and drawn in the browser and never uploaded. `localStorage` keeps only the last template, canvas size, gap, radius and background (`gifdesk:collage:settings`), never the images.

### 3.2 Instagram Grid Splitter (`/instagram-grid-splitter/`)

**Default flow:** drop one wide image, get a 3 x 1 split (three tiles) at 1080 x 1350 each, numbered in posting order, with a preview of how the profile grid will look. Download all as a ZIP.

**Inputs and controls:**

- Image: JPG, PNG, WebP.
- Grid: columns fixed at 3 (the profile grid), rows 1 to 5 (3 to 15 tiles), default 1.
- Tile ratio: 4:5 (1080 x 1350) default, 1:1 (1080 x 1080), 3:4 (1080 x 1440). Instagram's profile grid presentation has changed over time; the page states which ratio the grid currently shows and the date this was checked.
- Crop: drag and zoom the image behind a grid overlay; the outside area is dimmed.
- Gutter compensation: 0 to 6 px, default 0, to remove the slice of image hidden under the gaps of the profile grid so lines stay continuous.
- Carousel mode: instead of a grid, split into 2 to 10 side-by-side slides for one seamless carousel post.

**Outputs:** tiles named `01-post-first.jpg` to `09-...` in upload order (the last tile on the grid is posted first, so numbering is reversed and labelled); ZIP download; a "profile preview" mock showing the grid; JPG quality 92 by default.

**Advanced options:** add a 1 to 3 px white separator line baked into tiles, export PNG, and a "safe area" overlay showing what the 3:4 or 1:1 thumbnail crops off a 4:5 tile.

**Validation and edge cases:** an image too small for the grid (for example a 1200 px wide photo for a 3-column grid at 1080 px per tile) gets a warning with the upscaling factor; very tall images in carousel mode suggest the stitcher instead; transparent PNGs are flattened on white with a note.

**Presets and examples:** "Shop launch 3x3" for a clothing brand in Lahore, "Panorama carousel" for a Hunza valley landscape, "Event banner 3x1".

**Formula or method:** tile `i` covers `x = col * tileW`, `y = row * tileH` in the cropped image; gutter compensation removes `g` px between tiles. Posting order is reverse reading order. Sizes are from Instagram's own help pages; the date checked is stored in `lib/data/platforms.ts` and must be verified before launch.

**Privacy note:** processed locally. `gifdesk:grid:settings` stores rows, ratio and mode only.

### 3.3 Image Stitcher (`/image-stitcher/`)

**Default flow:** drop 2 or more images and they are joined top to bottom, all scaled to the narrowest image's width, with no gap, exported as one PNG. This is the "long screenshot" and "chat thread" case.

**Inputs and controls:**

- Direction: vertical (default) or horizontal.
- Match size: match width (vertical) or height (horizontal) to smallest, largest, or a fixed value in px (200 to 6000).
- Gap: 0 to 60 px with a colour.
- Order: drag thumbnails in the film-strip tray; sort by name or by date modified.
- Overlap removal: optional "auto-trim repeated area" for consecutive screenshots, which finds identical rows at the bottom of one image and the top of the next.
- Trim: per-image top and bottom trim in px, for cutting status bars.

**Outputs:** one PNG, JPG or WebP; size estimate; if the result would exceed the canvas limit, offer to split into parts of equal height and download as ZIP.

**Advanced options:** align (start, centre, end) when not matching sizes; background colour for padding; a 1 px divider line between images.

**Validation and edge cases:** very long results (for example 40 phone screenshots at 2400 px tall each) exceed canvas limits and are written in strips; mixed widths with "match smallest" warn when an image is reduced by more than 50%; images with transparency kept as PNG.

**Presets and examples:** "WhatsApp chat thread" (vertical, status bar trim 80 px), "Receipt or bill" (vertical, no gap), "Comic strip" (horizontal, 16 px white gap).

**Formula or method:** scale factor per image `s = target / side`; overlap search compares row hashes over the last 30% of image A and the first 30% of image B and accepts a match of at least 40 identical rows. Unit tests use synthetic images with known overlaps.

**Privacy note:** chat screenshots often hold private messages; the page says plainly that nothing is uploaded. Settings only in `gifdesk:stitch:settings`.

### 3.4 Before/After Slider (`/before-after-slider/`)

**Default flow:** drop two images (or one image split down the middle), see a draggable comparison slider, export a side-by-side PNG with "Before" and "After" labels.

**Inputs and controls:**

- Before and after images; if sizes differ, align by fit (contain) or by cropping to the overlap.
- Orientation: vertical divider (default) or horizontal.
- Labels: text for each side (defaults "Before" and "After", translated), position top or bottom, on or off.
- Divider: colour, width 2 to 8 px, handle style (circle or bar).

**Outputs:**

- Side-by-side or stacked still image (PNG or JPG).
- Animated sweep as GIF or WebM: the divider sweeps across in 1 to 6 seconds, default 3, loops.
- Embed snippet: a self-contained HTML and CSS block (no script required beyond a 1 KB inline handler) that the user can paste into a blog, with images referenced by the user's own URLs.

**Advanced options:** start position 0 to 100%, easing for the sweep, a "flash" mode that alternates whole frames instead of sweeping.

**Validation and edge cases:** different aspect ratios (warn and offer crop), one image missing (keep the export button disabled with a reason), GIF size estimate shown before encoding because sweeps over large photos produce big GIFs.

**Presets and examples:** "Room makeover", "Phone screen repair" for a repair shop in Saddar, "Photo restoration" (link to Photo Magic's Old Photo Restorer), "Website redesign".

**Formula or method:** sweep frame `k` reveals `x = W * ease(k / (n - 1))`; GIF frames go through the shared quantiser with one global palette built from both images.

**Privacy note:** both images stay local. `gifdesk:beforeafter:settings` stores labels, orientation and divider style.

### 3.5 Image Annotator (`/image-annotator/`)

**Default flow:** drop or paste a screenshot; the arrow tool is selected in red (#E5484D) at 6 px; click and drag to draw. Export PNG at the original size.

**Inputs and controls:**

- Tools: arrow, line, rectangle, ellipse, freehand pen, highlighter (40% opacity yellow), text, numbered step badge (auto-increments 1, 2, 3), blur box, pixelate box, crop.
- Stroke width 2 to 24 px; colour from a palette of 8 plus custom; fill on or off for shapes.
- Text: size 14 to 96 px, bold, background pill on or off, right-to-left aware for Urdu and Arabic text.
- Selection: move, resize, duplicate, delete, bring forward or back.

**Outputs:** PNG (default), JPG, copy to clipboard, download annotated plus original as ZIP.

**Advanced options:** keyboard shortcuts shown in a cheat sheet (A arrow, R rectangle, T text, N number, B blur, Ctrl+Z undo), snap angles to 15 degrees with Shift, a shadow under arrows for busy backgrounds, export at 2x for high-density screens.

**Validation and edge cases:** blur and pixelate are baked into pixels on export, never a removable layer, and the page explains that blur boxes over text can sometimes be reversed, so pixelate or solid box is recommended for passwords and account numbers; huge images are displayed scaled while annotations keep full-resolution coordinates.

**Presets and examples:** "Bug report" (red arrows, numbered steps), "Worksheet correction" (green ticks via text, highlighter), "Map directions" for a shop location.

**Formula or method:** annotations stored as vector objects in image coordinates; render pass draws them at export scale. Pixelate uses block averages of 8 to 32 px.

**Privacy note:** screenshots never leave the browser. `gifdesk:annotate:settings` keeps the last tool, colour and width.

### 3.6 Video to GIF (`/video-to-gif/`)

**Default flow:** drop a short video (MP4, WebM, or MOV where the browser can play it); the first 5 seconds are selected; output is 480 px wide at 12 fps with looping on. Press "Make GIF" and a Worker encodes it with a progress bar.

**Inputs and controls:**

- Trim: start and end handles on a timeline of thumbnails, precise to 0.1 s; maximum 30 s, with a warning above 10 s.
- Width: 240, 320, 480 (default), 640, 800 px, or custom 100 to 1080; height follows the aspect ratio.
- Frame rate: 5 to 25 fps, default 12.
- Colours: 32, 64, 128 or 256 (default 256), dither off, ordered or Floyd-Steinberg (default).
- Loop: forever (default), once, or a count of 2 to 10.
- Speed: 0.5x to 2x; reverse; boomerang (forward then backward).
- Crop: free or aspect ratio presets (1:1, 4:5, 16:9).
- Caption: one line of text with outline, top or bottom.

**Outputs:** GIF download; live estimated size that updates as settings change; preview loop; optional WebP animation output where the browser can encode it (state support honestly); "Compress this GIF" next action into the GIF Compressor.

**Advanced options:** frame differencing (only changed pixels per frame, transparent elsewhere) to cut size for screen recordings, a per-frame delay list, and a 1080 px "high quality" mode with a memory warning.

**Validation and edge cases:** codecs the browser cannot decode (HEVC MOV on Chrome for Windows, for example) get a plain message suggesting an export to MP4 from the phone; video with no frames in range; very long or 4K videos read frame by frame without holding the whole clip in memory; audio is ignored and the page says GIF has no sound.

**Presets and examples:** "Screen recording for a bug report" (640 px, 10 fps, 128 colours, differencing on), "Reaction GIF" (320 px, 15 fps), "Product spin" for a seller's 360 degree video (480 px, 12 fps).

**Formula or method:** frames sampled at `t = start + i / fps`; quantised with median cut; GIF delay stored in centiseconds `round(100 / fps)`. Many browsers treat delays below 2 cs as 10 cs, so fps above 50 is not offered; verify this behaviour in current browsers before launch.

**Privacy note:** the video is decoded in the browser; nothing is uploaded. `gifdesk:video2gif:settings` keeps width, fps, colours and dither.

### 3.7 GIF Maker & Editor (`/gif-maker-and-editor/`)

**Default flow:** drop several images or an existing GIF; frames appear in the film-strip tray; default delay 0.5 s per frame, loop forever, size of the first frame. Press "Make GIF".

**Inputs and controls:**

- Frames: reorder by drag, duplicate, delete, reverse all, set delay per frame or for all (0.02 to 10 s).
- Canvas: size from the first frame, largest frame, or custom; fit each frame by contain, cover or stretch; background colour or transparent.
- Edit: crop all frames, resize, rotate 90 degrees, add text over a frame range, speed up or slow down (multiplies all delays).
- Loop count and colours as in Video to GIF.

**Outputs:** GIF; size estimate; preview with play, pause and step; export of a single frame as PNG.

**Advanced options:** onion skin (previous frame at 30% opacity) for aligning frames, a fade transition between frames (2 to 8 generated in-between frames), and local palette per frame versus one global palette.

**Validation and edge cases:** importing a GIF with disposal method 2 or 3 is composited correctly so edited frames do not smear; frames of mixed sizes; transparent PNG frames over a transparent canvas need a "transparency colour" in the palette; more than 300 frames triggers a memory warning.

**Presets and examples:** "Slideshow of 5 product colours" at 1 s each, "Eid greeting with text", "Sticker loop" at 512 x 512 transparent.

**Formula or method:** same encoder as 3.6; disposal handling follows the GIF89a specification as published by CompuServe.

**Privacy note:** all frames stay in memory in the tab. `gifdesk:gifmaker:settings` stores delay, loop and palette choices.

### 3.8 GIF Compressor (`/gif-compressor/`)

**Default flow:** drop a GIF; the tool shows its size, frame count, dimensions and duration, then applies "Balanced" (reduce colours to 128, lossy LZW off, frame differencing on) and shows the new size and the percentage saved beside a synced preview of both.

**Inputs and controls:**

- Level: Light, Balanced (default), Strong, or Custom.
- Colours: 2 to 256.
- Resize: 25% to 100%, or a target width in px.
- Drop frames: keep every frame, every 2nd or every 3rd (delays are merged so the duration stays the same).
- Target size: optional KB or MB target; the tool searches colours and scale to fit and says if it cannot.
- Lossy: tolerance 0 to 100 that lets near-identical pixels share codes for better LZW runs.

**Outputs:** compressed GIF, side-by-side preview, before and after size, percentage saved, and the settings used; batch mode with a ZIP for many GIFs.

**Advanced options:** crop, trim frames at the start and end, convert to MP4 or WebM instead (link to GIF to Video, often far smaller), and keep or strip comment and application extension blocks.

**Validation and edge cases:** a GIF that is already optimal (result bigger than input) keeps the original and says so; a single-frame GIF suggests PNG; a corrupted GIF with a missing trailer is decoded up to the last full frame with a note.

**Presets and examples:** "Under 8 MB for a chat app", "Under 2 MB for an email signature", "Small for a README". Platform limits change, so each preset is labelled with the date its limit was checked and the limits must be verified before launch.

**Formula or method:** palette reduction by median cut on a sample of pixels across all frames, transparent-pixel differencing between consecutive frames, and a binary search on scale for target size (maximum 8 iterations).

**Privacy note:** local only. `gifdesk:gifcompress:settings` stores the last level and custom values.

### 3.9 GIF to Video (`/gif-to-video/`)

**Default flow:** drop a GIF and get an MP4 (H.264) where the browser supports WebCodecs encoding, otherwise a WebM, at the same size and timing, looped 1 time. The size saving is shown.

**Inputs and controls:** format MP4 or WebM; loops in the video 1 to 10 (because a video file plays once unless the player loops it); background colour for transparent pixels (default white); scale 50% to 200%; frame rate normalisation (keep variable delays or resample to 30 fps).

**Outputs:** video download with size; preview player; a short note on why chat apps and social sites prefer video to GIF.

**Advanced options:** bitrate (0.5 to 8 Mbps, default automatic by size), and padding to even dimensions (H.264 needs even width and height; the tool adds 1 px automatically and says so).

**Validation and edge cases:** browsers without `VideoEncoder` fall back to `MediaRecorder` with `canvas.captureStream`, which runs in real time, so a 20 s GIF takes 20 s; Safari support differs and must be tested; transparency cannot survive in MP4.

**Presets and examples:** "For WhatsApp status", "For X post", "For a slide deck".

**Formula or method:** frames composited with the GIF decoder, timestamps from cumulative delays, encoded with WebCodecs and wrapped by an in-house minimal MP4 (ISO BMFF) muxer in `lib/video/mp4.ts`, unless the owner approves a muxer library.

**Privacy note:** local. `gifdesk:gif2video:settings` stores format, loops and background.

### 3.10 GIF Frame Splitter (`/gif-frame-splitter/`)

**Default flow:** drop a GIF; all frames are shown as a grid with their index and delay; "Download all frames (ZIP)" gives PNGs named `frame-001.png` onward.

**Inputs and controls:** composite mode (full frames as seen, default) or raw mode (only the pixels stored for each frame); format PNG, JPG or WebP; pick frames by clicking or by range (for example `1-10, 15`); export as a sprite sheet with columns 1 to 20.

**Outputs:** ZIP of frames; sprite sheet PNG with a JSON file of frame rectangles and delays; a CSV of frame delays.

**Advanced options:** scale frames 25% to 400% with nearest-neighbour for pixel art; background colour for transparent frames in JPG.

**Validation and edge cases:** GIFs with hundreds of frames are rendered lazily in the grid; frame range input in any locale's digits; animated WebP input where the browser exposes `ImageDecoder` (state the support).

**Presets and examples:** "Pick a still for a thumbnail", "Sprite sheet for a game", "Frames for slides".

**Formula or method:** shared GIF decoder with full disposal handling; sprite sheet rows `ceil(n / cols)`.

**Privacy note:** local. `gifdesk:gifsplit:settings` stores format and mode.

### 3.11 Screenshot Beautifier (`/screenshot-beautifier/`)

**Default flow:** paste a screenshot (Ctrl+V works from the empty desk); it is placed on a soft pink-to-mint gradient with 64 px padding, 12 px rounded corners and a soft shadow, at 1600 px wide. Export PNG.

**Inputs and controls:**

- Background: 12 gradient presets, solid colour, image, or transparent.
- Padding 0 to 200 px; corner radius 0 to 40 px; shadow none, soft, medium, hard.
- Output aspect: auto, 16:9, 4:3, 1:1, 4:5, or custom; the screenshot is centred and scaled to fit.
- Inset: optional 1 px border on the screenshot for light screenshots on light backgrounds.
- Optional window chrome (link to Browser Window Frame for the full version).

**Outputs:** PNG (default), JPG, WebP, copy to clipboard, export scale 1x or 2x.

**Advanced options:** tilt (3D perspective up to 15 degrees), a caption above or below, and saved personal styles (up to 10) in `localStorage`.

**Validation and edge cases:** a screenshot larger than the output size is scaled down, smaller ones are not upscaled beyond 2x without a warning; transparent PNG screenshots keep their transparency inside the frame.

**Presets and examples:** "LinkedIn post 1200 x 1200", "X post 16:9", "Product Hunt gallery", "Notion or blog header".

**Formula or method:** scale `min((W - 2p) / w, (H - 2p) / h, 2)`; shadow drawn with canvas shadow blur at export scale.

**Privacy note:** local. `gifdesk:beautify:settings` stores the last style and saved styles.

### 3.12 Device Mockup (`/device-mockup/`)

**Default flow:** drop a phone screenshot; it appears inside a generic modern phone frame (drawn as SVG, no brand logos or trademarked shapes) on a transparent background at 1200 px tall. Export PNG.

**Inputs and controls:**

- Device: generic phone (notch, punch hole or flat), tablet, laptop, desktop monitor, smartwatch.
- Frame colour: graphite, silver, white, pink (#FF4F79), mint.
- Screenshot fit: cover the screen area (default) or contain with a background.
- Scene: transparent, solid, gradient; device angle flat, left or right perspective (up to 20 degrees).
- Multiple devices: phone plus laptop side by side with two screenshots.

**Outputs:** PNG with transparency, JPG, WebP; 1x or 2x.

**Advanced options:** reflection on the screen glass (0 to 30%), drop shadow, and a status bar overlay to cover a messy one in the screenshot.

**Validation and edge cases:** a landscape screenshot dropped on a portrait phone offers to rotate the device; aspect mismatch shows how much will be cropped; frames must be original drawings, so the page and code never claim a specific manufacturer's model.

**Presets and examples:** "App store style single phone", "Website on laptop and phone", "Daraz store page on phone".

**Formula or method:** each frame defines a screen quad; perspective uses a 2D projective transform drawn by subdividing the image into triangles.

**Privacy note:** local. `gifdesk:device:settings` keeps the device, colour and scene.

### 3.13 Code to Image (`/code-to-image/`)

**Default flow:** paste code; the language is detected (JavaScript, TypeScript, Python, HTML, CSS, JSON, SQL, Bash, Go, Rust, Java, PHP, C, C#), highlighted with the default dark theme, in a window with three dots on a pink background, at 2x scale. Export PNG.

**Inputs and controls:**

- Language: auto or pick from the list.
- Theme: 6 themes (2 light, 4 dark), all with contrast of at least 4.5:1 for tokens.
- Font: the body font Rubik is not a code font, so code uses the system monospace stack (`ui-monospace, "Cascadia Code", Menlo, Consolas, monospace`), which keeps the 2-web-font rule.
- Font size 12 to 24 px; line numbers on or off; line highlight ranges; padding 16 to 96 px; window title text.
- Background: gradient presets, solid, or transparent.

**Outputs:** PNG at 1x, 2x (default) or 3x; SVG with text kept as text; copy image; copy a share link with the code compressed into the URL hash (not sent to any server, since hash fragments are not transmitted).

**Advanced options:** tab width 2 or 4, word wrap at a column (40 to 120), and a diff mode that colours lines starting with `+` and `-`.

**Validation and edge cases:** very long code (over 200 lines) warns that the image will be tall and offers to split; right-to-left comments (Urdu or Arabic) render with correct bidi isolation inside left-to-right code; tabs and trailing spaces preserved; empty input keeps an example loaded.

**Presets and examples:** "Tweet-size snippet", "README banner", "Slide code block", "Teaching example" with large font.

**Formula or method:** an in-house tokenizer per language in `lib/code/` (keywords, strings, comments, numbers, punctuation), tested against fixtures; no heavyweight highlighter unless the owner approves it.

**Privacy note:** code never leaves the browser except inside a share link the user chooses to copy. `gifdesk:code:settings` stores theme, font size and background.

### 3.14 Browser Window Frame (`/browser-window-frame/`)

**Default flow:** drop a website screenshot; it is wrapped in a neutral light browser frame with three window dots, a tab and an address bar reading `example.com`, then exported as PNG.

**Inputs and controls:** style (neutral light, neutral dark, minimal bar only), address text (editable, default `example.com`), tab title, show or hide tabs, corner radius 0 to 16 px, shadow, outer padding and background as in the Screenshot Beautifier.

**Outputs:** PNG, JPG, WebP, 1x or 2x; copy image.

**Advanced options:** a scrolling-page mode that frames a tall stitched screenshot and exports a short GIF or WebM that scrolls through it (2 to 10 s), and a favicon slot for the user's own icon.

**Validation and edge cases:** frames are generic drawings that do not copy any browser vendor's trademarked design; address text over 80 characters is truncated with an ellipsis; a screenshot that already contains browser chrome can be trimmed with a top-crop control.

**Presets and examples:** "Portfolio case study", "Landing page review", "Before/after redesign" (link to the Before/After Slider).

**Formula or method:** frame drawn as vector shapes at export scale so text stays crisp.

**Privacy note:** local. `gifdesk:browserframe:settings` stores the style and the last address text.

### 3.15 Social Post Mockup (`/social-post-mockup/`)

**Default flow:** drop a photo and type a caption; it is shown inside a generic social feed card (avatar circle, display name, handle, caption, image, like and comment counts set to blank) and exported as PNG at 1080 px wide.

**Inputs and controls:** layout (square photo post, text post, story frame, link preview card), display name, handle, avatar image, caption up to 2,200 characters, timestamp text, light or dark card, optional counts typed by the user.

**Outputs:** PNG and JPG; copy image.

**Advanced options:** multiple images as a carousel preview with dots, a verified-style badge toggle off by default, and right-to-left captions for Urdu and Arabic.

**Validation and edge cases:** the layouts are generic and carry no platform logos or names, and the page carries a clear line that mockups are for planning and presentation, not for faking real posts; a "Mockup" watermark is optional but on by default for the story layout; long captions show where a feed would cut with "more".

**Presets and examples:** "Client approval for a cafe in Islamabad", "Launch post draft", "Course announcement".

**Formula or method:** card layout from fixed design tokens, text wrapped with `measureText` and the locale's line-break rules (`Intl.Segmenter` where available).

**Privacy note:** local only. `gifdesk:social:settings` stores layout and the display name; the avatar is not stored.

### Build order

1. Collage Maker (home, highest demand, establishes the canvas shell and export sheet).
2. Instagram Grid Splitter (low effort on the same shell).
3. Video to GIF (high demand; builds the GIF encoder and quantiser).
4. GIF Compressor (reuses decoder and encoder).
5. Image Stitcher.
6. GIF Maker & Editor (reuses film-strip tray and encoder).
7. Screenshot Beautifier.
8. GIF Frame Splitter.
9. GIF to Video (needs WebCodecs and the MP4 muxer).
10. Before/After Slider.
11. Image Annotator.
12. Code to Image.
13. Device Mockup.
14. Browser Window Frame.
15. Social Post Mockup.

## 4. UI and UX

**Home page.** The H1 and a two-sentence intro sit above the Collage Maker desk, which loads with four sample photos in a 2x2 layout so the first screen already shows a result. Below it the 15 tools are grouped into three named shelves, each a row of cards:

- **Arrange:** Collage Maker, Instagram Grid Splitter, Image Stitcher, Before/After Slider, Image Annotator.
- **Animate:** Video to GIF, GIF Maker & Editor, GIF Compressor, GIF to Video, GIF Frame Splitter.
- **Present:** Screenshot Beautifier, Device Mockup, Code to Image, Browser Window Frame, Social Post Mockup.

Then the sponsor list, the two latest blog posts and the home FAQ. The header menu uses the same three groups.

**Tool page anatomy (canvas archetype).**

- H1 and a one-line intro above the desk, rendered on the server.
- The desk: an edge-to-edge canvas (full viewport width, height `min(78vh, 900px)`), with a floating tool palette on the inline-start side, a floating property panel on the inline-end side for the selected object, a zoom pill (fit, 50%, 100%, 200%) at the bottom right and the film-strip tray docked along the bottom.
- Export sheet: a bottom sheet opened by the pink "Export" button, with format, size estimate and download.
- Below the desk: the sponsor list on desktop sits in a slim strip under the desk on the right, never over the canvas; on mobile it sits directly under the desk and above the steps.
- Then "How to use" steps, the explainer, tips and limits, FAQ and related tools.

**States.**

- Empty: every tool opens with a loaded example (sample photos, a sample 3-second clip drawn as animated shapes, a code snippet) and a drop target that says what to drop, the accepted formats and the size limit, plus "Your files stay on this device."
- Loading: decoding and encoding run in a Web Worker; the film-strip tray shows frame-by-frame progress, with a Cancel button and the remaining-time estimate after 2 seconds.
- Errors for humans, for example: "This video uses a codec your browser cannot play (HEVC). Save it as MP4 on your phone, or open this page in Safari." and "This GIF would be about 38 MB. Try 320 px wide or 64 colours."
- Success: the result appears with its size and dimensions, plus the next action ("Compress this GIF", "Turn into MP4", "Add a device frame").

**Mobile at 360 px.** The floating palettes collapse into a bottom toolbar of 44 px buttons; the property panel becomes a bottom sheet; pinch zooms the canvas, two-finger drag pans it; the film-strip tray scrolls sideways inside itself while the page never scrolls sideways.

**Keyboard and screen reader (WCAG 2.2 AA).**

- Every canvas object is also listed in an accessible "Layers" list (a `listbox`) so it can be selected, moved with arrow keys (1 px, Shift for 10 px) and deleted without a mouse.
- Shortcuts are shown in a `?` dialog and never steal keys from text inputs.
- Progress and results are announced through an `aria-live="polite"` region.
- Focus is always visible (3 px mint outline with 2 px offset), and target size is at least 24 x 24 CSS px per WCAG 2.2.
- The slider in Before/After is a real `role="slider"` with value text.

**Autosave.** Settings autosave to `localStorage` under `gifdesk:<tool>:settings` through `safeStorage`. Images are not stored. Each tool has "Reset to defaults" in the property panel, and the cookie policy lists every key.

**Undo.** Every desk tool keeps an undo stack of 50 steps (Ctrl+Z, Ctrl+Shift+Z, plus visible buttons).

**Sharable URLs.** Code to Image stores code in the URL hash. Collage template, canvas size and gap go in query parameters (`?t=2x2&w=1080&h=1080&gap=8`) so a layout can be shared without images.

**Print.** Collage Maker has a print style for A4 and Letter: only the collage is printed, centred, with 10 mm margins.

**Performance budget.** Under 150 KB gzip JS per tool route; the GIF encoder, video tools and code tokenizer load on demand. LCP under 2.5 s on 4G, CLS under 0.1 (the desk reserves its height), INP under 200 ms (all pixel work off the main thread).

## 5. Visual identity

**Theme name and mood: "Pink Desk, Mint Tape".** The registry tone is playful pink with mint green. Picture a craft table: pink cutting mat, mint washi tape holding photos down, a film strip running along the edge. Playful but tidy, never childish.

**Fonts (exactly 2 families):**

| Role | Font | Weights | Notes |
|---|---|---|---|
| Headings, tool names, the logo lockup | Righteous | 400 (its only weight) | Rounded geometric display face with a retro sign feel. Headings only, never paragraphs or labels |
| Body, labels, numbers, buttons | Rubik | 400, 600 | Slightly rounded sans that matches Righteous. Use `tabular-nums` for px, fps and KB values |

Righteous has only `latin` and `latin-ext` subsets (checked in font-data.json), so Russian headings use Rubik 600. Rubik has `latin`, `latin-ext`, `cyrillic`, `cyrillic-ext`, `arabic` and `hebrew`.

```ts
// apps/gifdesk/app/layout.tsx
import { Righteous, Rubik } from "next/font/google";

const display = Righteous({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-display", display: "swap", preload: true });
const body = Rubik({ subsets: ["latin", "latin-ext", "cyrillic"], weight: ["400", "600"], variable: "--font-body", display: "swap", preload: false });
```

Code in Code to Image uses the system monospace stack, not a third web font.

**Colour tokens:**

| Token | Light | Dark | Use |
|---|---|---|---|
| `--tk-brand` | #FF4F79 | #FF4F79 | Export button, active tool, selection handles, film-strip sprockets. Fill only on light backgrounds |
| `--tk-brand-ink` | #2A0A14 | #2A0A14 | Text and icons on the brand fill |
| `--tk-accent-2` | #0B7A5C | #5EE3B5 | Mint: links, focus ring, "after" labels, secondary buttons |
| `--tk-bg` | #FFF7F9 | #17121A | Page background (blush in light, plum-black in dark) |
| `--tk-surface` | #FFFFFF | #221A25 | Floating panels, cards, the export sheet |
| `--tk-ink` | #241A20 | #F7EEF2 | Body text |
| `--tk-muted` | #6E5A63 | #BFAFB7 | Help text, captions, frame delays |
| `--tk-border` | #F2D6DE | #3D2E3F | Panel borders, dividers |
| `--tk-success` | #0E7A43 | #4ADE80 | "Saved 62%" and done states |
| `--tk-warning` | #9A5B00 | #FBBF24 | Size and memory warnings |
| `--tk-danger` | #C21F3A | #FF8A9F | Errors, delete |

A mint tape fill (#B8F2DC with #0B3D2E text, 9.74:1) is used for small badges such as "Loop" and "2x".

Measured with `node scripts/contrast.mjs`:

| Pair | Light | Dark |
|---|---|---|
| ink on bg | #241A20 on #FFF7F9: 16.02:1 | #F7EEF2 on #17121A: 16.23:1 |
| ink on surface | #241A20 on #FFFFFF: 16.89:1 | #F7EEF2 on #221A25: 14.86:1 |
| muted on bg | #6E5A63 on #FFF7F9: 6.03:1 | #BFAFB7 on #17121A: 8.82:1 |
| muted on surface | #6E5A63 on #FFFFFF: 6.35:1 | #BFAFB7 on #221A25: 8.07:1 |
| accent-2 on bg | #0B7A5C on #FFF7F9: 5.04:1 | #5EE3B5 on #17121A: 11.54:1 |
| accent-2 on surface | #0B7A5C on #FFFFFF: 5.31:1 | #5EE3B5 on #221A25: 10.57:1 |
| brand-ink on brand | #2A0A14 on #FF4F79: 5.77:1 | #2A0A14 on #FF4F79: 5.77:1 |
| success, warning, danger on surface | 5.41:1, 5.43:1, 5.91:1 | 9.70:1, 10.12:1, 7.56:1 |
| brand as text | #FF4F79 on #FFF7F9: 3.00:1, so never used as text on light | #FF4F79 on #17121A: 5.84:1, allowed for large labels |

The pink is always a fill with dark ink on it in light mode. Links and text accents use the mint `--tk-accent-2`. `site.theme.accent` in `site.config.ts` must change from the placeholder `#ffc727` to `#FF4F79`, and `accent2` set to `#0B7A5C`.

**Layout: `canvas` archetype.**

- **Header:** 56 px tall, logo mark plus "gifdesk" style lockup on the inline-start side, the three menu groups (Arrange, Animate, Present) as pill buttons that open a panel of tool cards, and the language switcher as a globe button with the language name on the inline-end side. On tool pages the header scrolls away and leaves the desk full height.
- **Home:** server-rendered intro, the Collage Maker desk, then three shelves of tool cards (section 4).
- **Tool page grid:** content column max 1120 px for text; the desk breaks out to full width. Floating palettes sit 16 px from the desk edges.
- **Panels and cards:** 16 px radius on panels, 12 px on cards, 1 px `--tk-border` borders, one soft shadow (`0 8px 24px` at 8% of ink) only on floating panels. Tool cards have a small mint "tape" strip across the top corner instead of an icon box.
- **Icons:** 2 px stroke, rounded caps and joins, 24 px grid, drawn in house.
- **Signature detail: the film-strip tray.** A dark strip along the bottom of every desk with pink sprocket holes on both edges. In GIF tools each cell is a frame with its delay; in the collage and stitcher it holds the imported photos in order; in mockup tools it holds variants. It is the same component everywhere, which is what makes the site feel like one desk.
- **Motion:** tiles snap into cells with a 160 ms ease-out; the export sheet slides up in 200 ms; the film strip advances one frame on hover in the logo only. Under `prefers-reduced-motion: reduce`, all transitions are instant and GIF previews show a paused first frame with a Play button.
- **Background texture:** the desk shows a faint 24 px cutting-mat grid in `--tk-border` at 50% opacity, which doubles as the snap grid.

**How this differs from its sisters.** Image Studio (imgshrink) is a calm amber darkroom with a `studio` layout: drop zone, settings on the left, a big preview on the right. Photo Magic (picfixer) is violet and peach with a `split` input and output view. Image Tools (pixelkit) is teal and graphite with a `dashboard` of tiles and tables. Collage, GIF & Mockup Desk is the only one where the work area is a free canvas with floating toolbars and a film-strip tray, in playful pink and mint with a rounded display face.

**Logo prompt.**

> Flat vector logo mark for "Collage, GIF & Mockup Desk", a browser tool for collages, GIFs and mockups. Concept: four small rounded square photo tiles arranged in a 2x2 grid that curve into a short horizontal film strip, as if the tiles are looping into frames; the strip has small square sprocket holes along its top and bottom edges, and one curved loop arrow implied by the path of the tiles. Colours: tiles in pink #FF4F79 and mint #5EE3B5 alternating, film strip in deep plum #2A0A14, sprocket holes cut out to transparent, background transparent. Style: geometric flat vector, even 2 px stroke weight at 64 px size, rounded corners, no gradients, no shadows, no text. Centred on a square canvas with generous padding, readable at 16 px as a favicon.

**Negative prompt:** text, letters, numbers, camera, realistic film, 3D, gradients, glow, drop shadow, photographic texture, thin hairlines, clutter, more than four tiles, brand logos.

**Variants:**

- **Favicon:** only the 2x2 tiles with one sprocket row underneath, simplified to solid shapes for 16 and 32 px.
- **Horizontal lockup:** the mark plus "gifdesk" in Righteous with "gif" in #FF4F79 and "desk" in #241A20; a second line "Collage, GIF & Mockup Desk" in Rubik 600 for wide spaces.
- **Dark-mode version:** film strip in #F7EEF2 outline, tiles unchanged, wordmark in #F7EEF2.

**Deliverables in `public/brand/`:** `mark.svg`, `lockup.svg`, `lockup-dark.svg`, `favicon.ico` (16, 32, 48), `apple-touch-icon.png` (180 x 180), `og.png` (1200 x 630), plus `app/icon.png` (512) and `app/apple-icon.png` (180).

## 6. Languages

English at the root and 10 locales under prefixes: `es` Spanish, `pt` Portuguese, `fr` French, `de` German, `ru` Russian, `ar` Arabic, `ur` Urdu, `hi` Hindi, `id` Indonesian, `zh` Chinese (Simplified).

**Routing:**

- `app/[locale]/...` with `generateStaticParams` for the 10 prefixed locales; the English pages render the same components at the root.
- English slugs kept in every locale (`/es/video-to-gif/`).
- No automatic redirect by IP or browser language; a dismissible "View this page in Español?" banner instead, remembered in `gifdesk:locale`.

**Messages:**

- Typed JSON message files in `messages/<locale>.json`, with the English file as the type source.
- Missing keys fall back to English at build time and fail CI through the missing-key check; a locale is published only when complete.

**Formatting:**

- `Intl.NumberFormat` for file sizes (KB, MB), percentages, px and fps; `Intl.DateTimeFormat` for the "sizes last checked" dates.
- `ar`: Arabic-Indic or Latin digits as a user setting (default Latin for px values, since design tools use them).
- `ur`: lakh and crore grouping is offered where large counts appear (for example total pixels), although this site has no PKR amounts.
- `hi`: lakh grouping (`en-IN` style) for large counts.

**RTL for `ar` and `ur`:**

- `dir="rtl"` and CSS logical properties everywhere; the tool palette moves to the right edge and the property panel to the left.
- Mirrored icons where direction matters (undo, redo, back, next, the film-strip scroll arrows).
- The canvas, image previews, timelines, the before/after slider, code in Code to Image and number inputs stay LTR, because image coordinates and time run left to right.

**Fonts per script:**

| Locale | Heading | Body |
|---|---|---|
| `es`, `pt`, `fr`, `de`, `id` | Righteous | Rubik |
| `ru` | Rubik 600 (Righteous has no Cyrillic) | Rubik 400 |
| `ar` | Noto Naskh Arabic 600 | Noto Naskh Arabic 400 |
| `ur` | Noto Nastaliq Urdu 600, line height 2.0 | Noto Nastaliq Urdu 400, line height 1.9 |
| `hi` | Righteous for the brand name only | Noto Sans Devanagari 400, 600 |
| `zh` | System stack | System stack (`"PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif`) |

Script fonts load only in their locale layout.

**Localised content beyond words:**

| Tool | What changes per locale |
|---|---|
| Collage Maker | Print presets (A4 everywhere except Letter as default for US-facing English and `es` for Mexico if added later), occasion templates (Eid for `ur`, `ar`, `id`; Diwali for `hi`; Christmas and birthdays for `es`, `pt`, `fr`, `de`; Lunar New Year for `zh`) |
| Instagram Grid Splitter | Same Instagram sizes, but `zh` copy explains that the tool is for Instagram, with WeChat Moments and Xiaohongshu image ratios added only where verified from official sources |
| Image Annotator, Social Post Mockup, Code to Image | RTL text inside the image for `ar` and `ur`, with bidi isolation; sample captions written natively |
| Video to GIF, GIF Compressor | Chat app size presets labelled for apps popular in each market (WhatsApp in `ur`, `hi`, `pt`, `id`, `es`; Telegram and VK in `ru`; WeChat in `zh`), each limit verified and dated |
| Device Mockup, Screenshot Beautifier | Sample screenshots in the page language |

**Rollout order:**

| Order | Locale | Reason |
|---|---|---|
| 1 | `es` | Large creator and small-business audience searching for collage and GIF tools in Spanish |
| 2 | `pt` | Brazil's very active Instagram seller community |
| 3 | `id` | Mobile-first sellers and creators; collage and video-to-GIF demand |
| 4 | `hi` | Large mobile audience making collages and status GIFs |
| 5 | `ur` | Home market; Eid and wedding collages and seller grids |
| 6 | `ar` | Gulf and North African creators; RTL work already proven by `ur` |
| 7 | `fr` | France and West Africa |
| 8 | `de` | Privacy-minded professionals using mockup and code tools |
| 9 | `ru` | Large audience, needs the Rubik heading fallback |
| 10 | `zh` | Platform differences mean more content adaptation |

**SEO per locale:** translated title, description, H1, intro, steps and FAQ, written natively (for example "hacer collage de fotos" in `es`, "fazer colagem de fotos" in `pt`, "convertir vidéo en GIF" in `fr`); hreflang for all 11 plus `x-default` pointing to English; one sitemap per locale referenced from a sitemap index.

## 7. Technical SEO

- **Rendering:** static export (`output: "export"`). The H1, intro, steps, explainer, FAQ, related tools and JSON-LD are server components rendered at build time; each desk is a `"use client"` island loaded below the H1. If JavaScript fails, the page still explains the tool.
- **URLs:** `trailingSlash: true`, lowercase slugs as in `site.config.ts`, one canonical per page including locale prefix.
- **Robots and sitemap:**
  - `robots.txt` allows all and points to `/sitemap.xml`.
  - `sitemap.xml` lists ready tools, blog, about, contact, legal and sponsors with `xhtml:link` hreflang alternates and real `lastModified` dates.
  - Coming-soon tools get `robots: { index: false }` and stay out of the sitemap and the menu. While no tool is ready, the whole site serves the coming-soon page and is not indexed.
- **Metadata:** Open Graph and Twitter `summary_large_image` cards; `scripts/fix-export.mjs` generates a 1200 x 630 OG image per tool using the brand pink, the tool name in Righteous and a small film-strip motif.
- **JSON-LD:**
  - Home: `WebSite` and `Organization` (founder: the owner `Person`), plus `ItemList` of ready tools.
  - Each tool: `WebApplication` with `applicationCategory: "MultimediaApplication"`, `operatingSystem: "Any"`, `offers` price 0, `inLanguage`.
  - `BreadcrumbList` on tool, blog and legal pages.
  - `FAQPage` only where the FAQ is visible on the page.
  - `HowTo` on tools that show numbered steps.
- **Error pages:** a custom 404 with a client-side tool search over the 15 tool names and keywords, plus links to the three shelves.
- **Performance:**
  - Fonts with `display: "swap"`; only Righteous is preloaded.
  - Sample images and OG images in AVIF or WebP with width and height set.
  - The GIF Worker, video frame grabber, MP4 muxer, ZIP writer and code tokenizer are loaded by dynamic import when the user starts the action.
- **Headers in `netlify.toml`:**
  - `/_next/static/*` and `/brand/*`: `Cache-Control: public, max-age=31536000, immutable`; HTML: `max-age=0, must-revalidate`.
  - Security: `Content-Security-Policy` of `default-src 'self'; script-src 'self' https://www.googletagmanager.com; connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com; img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com; media-src 'self' blob:; worker-src 'self' blob:; style-src 'self' 'unsafe-inline'; font-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'none'`, plus `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` and `Permissions-Policy: camera=(), microphone=(), geolocation=()`. `blob:` is needed for video playback and Workers.
- **Internal links:** each tool links to 3 to 5 related tools (section 8), its shelf hub anchor on the home page and its blog post; the footer links sister sites imgshrink, picfixer and pixelkit through the shared catalog.
- **Monitoring:** Google Search Console and Bing Webmaster verification files in `public/`; Lighthouse CI with performance, accessibility, best practices and SEO all at 95 or more; a link checker in CI over the exported `out/` folder.

## 8. On-page SEO

Lengths are counted in characters. Titles are 60 or fewer, descriptions 140 to 160.

### Collage Maker (`/`)

- **Intent:** make a photo collage quickly online without an app or sign-up.
- **Keywords:** photo collage maker, make a collage online, 2x2 photo collage, collage maker no watermark, picture collage for instagram.
- **Title (51):** Photo Collage Maker - Free, No Watermark, No Upload
- **Description (152):** Make a photo collage in your browser: 40 layouts, adjustable gaps, rounded corners and 1080 px or A4 print export. Free, no watermark, nothing uploaded.
- **H1:** Photo Collage Maker
- **Intro:** Drop two to nine photos and get a clean collage with even gaps in one click. Drag to swap or zoom each photo, then export a full-resolution JPG, PNG or an A4 print. Your photos never leave this device.
- **How to use:** 1. Drop your photos or paste them. 2. Pick a layout or keep the suggested one. 3. Adjust gap, corners and background. 4. Press Export and choose JPG, PNG or print.
- **FAQ:** Is there a watermark? What size should a collage be for Instagram? Can I print the collage on A4? How many photos can I add? Why does one photo look blurry? Are my photos uploaded?
- **Related:** Instagram Grid Splitter, Image Stitcher, Before/After Slider, Image Studio's Image Compressor.

### Instagram Grid Splitter (`/instagram-grid-splitter/`)

- **Intent:** split one image into tiles for an Instagram profile grid or seamless carousel.
- **Keywords:** instagram grid maker, split image for instagram, 3x3 grid instagram, panorama carousel split, image splitter for instagram.
- **Title (48):** Instagram Grid Splitter - 3x3 and Carousel Tiles
- **Description (155):** Split one image into 3, 6 or 9 Instagram grid tiles or a seamless carousel, numbered in posting order and saved as a ZIP. Free and private in your browser.
- **H1:** Instagram Grid Splitter
- **Intro:** Turn one wide image into a grid of tiles that line up on your profile, or into slides for a seamless carousel. Tiles are numbered in the order you post them.
- **How to use:** 1. Drop your image. 2. Choose rows and the tile ratio. 3. Drag to frame the crop. 4. Download the ZIP and post tile 01 first.
- **FAQ:** Which tile do I post first? Why do my lines not match on the grid? What size are the tiles? Can I make a seamless carousel? Will this lower the quality?
- **Related:** Collage Maker, Image Stitcher, Social Post Mockup.

### Image Stitcher (`/image-stitcher/`)

- **Intent:** join screenshots or photos into one long or wide image.
- **Keywords:** stitch images together, combine screenshots vertically, merge photos side by side, long screenshot maker, join images online.
- **Title (47):** Image Stitcher - Join Screenshots Top to Bottom
- **Description (151):** Join screenshots and photos into one long or wide image, match widths, trim status bars and remove repeated overlap. Free, private and in your browser.
- **H1:** Image Stitcher
- **Intro:** Combine several screenshots or photos into one tall or wide image with matching widths. Repeated areas between consecutive screenshots can be trimmed automatically.
- **How to use:** 1. Drop the images. 2. Order them in the strip. 3. Choose vertical or horizontal and a gap. 4. Export PNG or JPG.
- **FAQ:** How do I join WhatsApp screenshots into one image? Is there a size limit? Can I put images side by side? Does it reduce quality? Are my chats uploaded?
- **Related:** Collage Maker, Image Annotator, Browser Window Frame.

### Before/After Slider (`/before-after-slider/`)

- **Intent:** compare two images with a slider, or export a before-and-after image or animation.
- **Keywords:** before and after slider, before after image maker, comparison slider image, before after gif.
- **Title (46):** Before and After Slider - Image, GIF and Embed
- **Description (154):** Compare two photos with a draggable slider, then export a labelled side-by-side image, a sweeping GIF or a small embed snippet. Free, nothing is uploaded.
- **H1:** Before/After Slider
- **Intro:** Line up two images and drag the divider to compare them. Export a still with labels, an animated sweep, or a snippet for your own website.
- **How to use:** 1. Drop the before and after images. 2. Align and set labels. 3. Choose an output. 4. Download or copy the snippet.
- **FAQ:** What if my two photos are different sizes? Can I make a before-and-after GIF? How do I put the slider on my website? Can I change the labels?
- **Related:** Collage Maker, Video to GIF, Image Annotator.

### Image Annotator (`/image-annotator/`)

- **Intent:** draw arrows, boxes, text and blur on a screenshot.
- **Keywords:** annotate screenshot online, add arrow to image, blur part of image, mark up screenshot, add numbers to screenshot.
- **Title (54):** Image Annotator - Arrows, Text and Blur on Screenshots
- **Description (157):** Mark up screenshots and photos with arrows, boxes, text, numbered steps, highlighter and blur or pixelate boxes, then export a PNG. Private, in your browser.
- **H1:** Image Annotator
- **Intro:** Paste a screenshot and add arrows, boxes, numbered steps and text in seconds. Hide private details with pixelate or solid boxes that are baked into the final image.
- **How to use:** 1. Paste or drop an image. 2. Pick a tool from the palette. 3. Draw and adjust. 4. Export or copy the image.
- **FAQ:** Can blurred text be read again? How do I add numbered steps? Can I write in Urdu or Arabic? Can I paste from the clipboard? Is the image uploaded?
- **Related:** Screenshot Beautifier, Image Stitcher, Browser Window Frame.

### Video to GIF (`/video-to-gif/`)

- **Intent:** convert a short video or screen recording into a GIF.
- **Keywords:** video to gif, mp4 to gif, convert screen recording to gif, make gif from video, mov to gif.
- **Title (49):** Video to GIF Converter - MP4, WebM and MOV to GIF
- **Description (158):** Convert MP4, WebM or MOV clips to GIF in your browser. Trim, crop, set width, frame rate and colours, add a caption and see the file size before you download.
- **H1:** Video to GIF Converter
- **Intro:** Turn a short clip or screen recording into a looping GIF. Trim the part you need, choose size and frame rate, and see the file size update before you export.
- **How to use:** 1. Drop a video. 2. Trim the start and end. 3. Set width, frame rate and colours. 4. Press Make GIF and download.
- **FAQ:** How long can the GIF be? Why is my GIF so big? Does the GIF keep sound? Why can my browser not open this MOV file? Is my video uploaded? What frame rate should I use?
- **Related:** GIF Compressor, GIF Maker & Editor, GIF to Video.

### GIF Maker & Editor (`/gif-maker-and-editor/`)

- **Intent:** make a GIF from images or edit an existing GIF's frames and speed.
- **Keywords:** gif maker, make gif from images, edit gif online, change gif speed, reverse gif.
- **Title (49):** GIF Maker and Editor - Make GIFs From Photos Free
- **Description (159):** Make a GIF from photos or edit an existing one: reorder frames, set delays, change speed, crop, add text and reverse. Free, no watermark, runs in your browser.
- **H1:** GIF Maker & Editor
- **Intro:** Build an animated GIF from your photos or open a GIF to edit it frame by frame. Change timing, add text and export without a watermark.
- **How to use:** 1. Drop images or a GIF. 2. Arrange frames in the film strip. 3. Set delays, size and text. 4. Make the GIF and download.
- **FAQ:** How do I change GIF speed? Can I reverse a GIF? Can I add text to some frames only? Does it add a watermark? How many frames can I use?
- **Related:** Video to GIF, GIF Frame Splitter, GIF Compressor.

### GIF Compressor (`/gif-compressor/`)

- **Intent:** reduce GIF file size to meet a limit.
- **Keywords:** compress gif, reduce gif size, gif optimizer, make gif smaller, compress gif to 2mb.
- **Title (47):** GIF Compressor - Reduce GIF File Size Privately
- **Description (156):** Make GIFs smaller by reducing colours, size and frames, or aim for a target size in KB or MB. Compare before and after side by side. Free, nothing uploaded.
- **H1:** GIF Compressor
- **Intro:** Shrink a GIF to fit a size limit while keeping it watchable. Pick a level or a target size and compare the result with the original frame for frame.
- **How to use:** 1. Drop a GIF. 2. Choose a level or a target size. 3. Compare the previews. 4. Download the smaller GIF.
- **FAQ:** How much smaller can a GIF get? Why did my GIF get bigger? Is MP4 smaller than GIF? Can I compress many GIFs at once? Is the GIF uploaded?
- **Related:** GIF to Video, Video to GIF, GIF Maker & Editor.

### GIF to Video (`/gif-to-video/`)

- **Intent:** convert a GIF to MP4 or WebM for sharing or smaller size.
- **Keywords:** gif to mp4, convert gif to video, gif to webm, gif to mp4 for whatsapp.
- **Title (42):** GIF to MP4 and WebM Converter - In Browser
- **Description (152):** Convert GIF to MP4 or WebM in your browser with the same timing, a background for transparent areas and loop count. Often far smaller. Nothing uploaded.
- **H1:** GIF to Video Converter
- **Intro:** Turn a GIF into an MP4 or WebM video that keeps the same timing and is usually much smaller. Pick how many times it loops inside the video.
- **How to use:** 1. Drop a GIF. 2. Choose MP4 or WebM and loops. 3. Pick a background colour. 4. Convert and download.
- **FAQ:** Why convert a GIF to MP4? Why is MP4 not available in my browser? What happens to transparent parts? Can I loop the video?
- **Related:** GIF Compressor, Video to GIF, GIF Frame Splitter.

### GIF Frame Splitter (`/gif-frame-splitter/`)

- **Intent:** extract frames from a GIF as images or a sprite sheet.
- **Keywords:** split gif into frames, extract frames from gif, gif to png frames, gif to sprite sheet.
- **Title (46):** GIF Frame Splitter - Extract Frames to PNG ZIP
- **Description (158):** Split a GIF into frames and download them as PNG, JPG or WebP in a ZIP, or as one sprite sheet with frame data. Full frames, correct timing, nothing uploaded.
- **H1:** GIF Frame Splitter
- **Intro:** See every frame of a GIF with its delay and download the ones you need. Frames are rebuilt in full, so each one looks exactly as it plays.
- **How to use:** 1. Drop a GIF. 2. Select frames or a range. 3. Choose PNG, JPG, WebP or sprite sheet. 4. Download.
- **FAQ:** Why do some frames look broken in other tools? Can I get a sprite sheet? Can I pick only some frames? Does it work with animated WebP?
- **Related:** GIF Maker & Editor, GIF Compressor, Collage Maker.

### Screenshot Beautifier (`/screenshot-beautifier/`)

- **Intent:** put a screenshot on a nice background with padding and shadow for social posts.
- **Keywords:** screenshot beautifier, add background to screenshot, screenshot mockup, pretty screenshot for twitter.
- **Title (52):** Screenshot Beautifier - Backgrounds, Padding, Shadow
- **Description (155):** Paste a screenshot and place it on a gradient or solid background with padding, rounded corners and shadow, sized for social posts. Free and fully private.
- **H1:** Screenshot Beautifier
- **Intro:** Paste a screenshot and get a polished image for posts and slides in one step. Tune the background, padding, corners and shadow, then copy or download.
- **How to use:** 1. Paste or drop a screenshot. 2. Choose a background. 3. Set padding, corners and size. 4. Copy or download.
- **FAQ:** What size works for LinkedIn and X? Can I save my own style? Can I keep a transparent background? Is the screenshot uploaded?
- **Related:** Browser Window Frame, Device Mockup, Image Annotator.

### Device Mockup (`/device-mockup/`)

- **Intent:** place a screenshot inside a phone, tablet or laptop frame.
- **Keywords:** phone mockup generator, device mockup online, app screenshot in phone frame, laptop mockup free.
- **Title (50):** Device Mockup Generator - Phone, Tablet and Laptop
- **Description (156):** Put app or website screenshots into clean phone, tablet, laptop and monitor frames, with angle, shadow and transparent background. Free and in your browser.
- **H1:** Device Mockup Generator
- **Intro:** Drop a screenshot and see it inside a clean, generic device frame. Combine a phone and a laptop for a website showcase and export with a transparent background.
- **How to use:** 1. Drop a screenshot. 2. Pick a device and colour. 3. Set angle and background. 4. Export PNG.
- **FAQ:** Are these real brand devices? Can I use the mockups commercially? How do I get a transparent background? What screenshot size fits best?
- **Related:** Screenshot Beautifier, Browser Window Frame, Social Post Mockup.

### Code to Image (`/code-to-image/`)

- **Intent:** turn a code snippet into a highlighted image.
- **Keywords:** code to image, code screenshot generator, code snippet image, beautiful code image.
- **Title (49):** Code to Image - Highlighted Code Snippet Pictures
- **Description (159):** Turn code into a crisp, highlighted image with themes, line numbers and a window frame. Export PNG or SVG at 2x. Your code stays in your browser, not a server.
- **H1:** Code to Image
- **Intro:** Paste a snippet and get a sharp, highlighted image ready for a post, a slide or a README. Choose a theme, font size and background, then export.
- **How to use:** 1. Paste code. 2. Check the detected language. 3. Pick a theme and options. 4. Export PNG or SVG.
- **FAQ:** Which languages are supported? Is my code sent anywhere? Can I highlight specific lines? Can I export SVG? How do share links work?
- **Related:** Screenshot Beautifier, Browser Window Frame, Image Annotator.

### Browser Window Frame (`/browser-window-frame/`)

- **Intent:** wrap a website screenshot in a browser window frame.
- **Keywords:** browser frame mockup, screenshot in browser window, website screenshot frame, browser mockup png.
- **Title (48):** Browser Window Frame - Website Screenshot Mockup
- **Description (154):** Wrap website screenshots in a clean browser window frame with your own address and tab title, light or dark, then export PNG or a scrolling clip. Private.
- **H1:** Browser Window Frame
- **Intro:** Present a website screenshot inside a neutral browser window with your own address and tab title. Tall screenshots can become a short scrolling clip.
- **How to use:** 1. Drop a screenshot. 2. Type the address and tab title. 3. Choose style and background. 4. Export.
- **FAQ:** Can I change the address bar text? Can I make a scrolling animation? Is there a dark version? Is my screenshot uploaded?
- **Related:** Screenshot Beautifier, Device Mockup, Image Stitcher.

### Social Post Mockup (`/social-post-mockup/`)

- **Intent:** preview how a post will look in a feed before publishing, for client approval.
- **Keywords:** social media post mockup, instagram post preview, post mockup generator, social media preview tool.
- **Title (49):** Social Post Mockup - Preview Posts Before Posting
- **Description (158):** Preview a photo and caption inside a generic social feed card or story frame, for client approval or planning. Light and dark styles, RTL captions, all local.
- **H1:** Social Post Mockup
- **Intro:** Check how a photo and caption will look in a feed before you post. Share the mockup with a client for approval instead of sending a loose photo and text.
- **How to use:** 1. Drop the image. 2. Type the name, handle and caption. 3. Pick a layout and theme. 4. Export PNG.
- **FAQ:** Does this use real platform logos? Where will the caption be cut? Can I write in Urdu or Arabic? Is this for fake posts?
- **Related:** Instagram Grid Splitter, Collage Maker, Device Mockup.

### Site pages

| Page | Title | Description |
|---|---|---|
| Home | Collage, GIF & Mockup Desk - Free Browser Tools | Make photo collages, GIFs from video, Instagram grids and screenshot mockups in your browser. Free, no watermark, no sign-up and your files never leave you. |
| About | About Collage, GIF & Mockup Desk | Who builds Collage, GIF & Mockup Desk, why every tool runs in your browser with nothing uploaded, and how to reach the maker, Shoaib Arif, about the site. |
| Contact | Contact - Collage, GIF & Mockup Desk | Email Shoaib Arif about Collage, GIF & Mockup Desk: bug reports, tool ideas, translations and sponsorship. No contact form, just a direct email address. |
| Privacy | Privacy Policy - Collage, GIF & Mockup Desk | How this site handles data: images and videos stay on your device, analytics run only after consent, and settings saved in your browser can be cleared. |
| Cookies | Cookie Policy - Collage, GIF & Mockup Desk | Every cookie and localStorage key Collage, GIF & Mockup Desk uses, what each one does, how long it lasts and how to change your consent choice at any time. |
| Sponsors | Sponsor Collage, GIF & Mockup Desk | Place your brand beside free collage, GIF and mockup tools used by sellers, creators and developers. See the current sponsors and how to take a slot. |

### Blog post outlines

**Post 1: How I turn a screen recording into a GIF under 2 MB**

- **Slug:** `screen-recording-to-small-gif`
- **Angle:** a real 12-second phone screen recording of a checkout bug becomes a GIF small enough for an email signature or a GitHub issue. Shows each setting change and its effect on size.
- **Sections:** why GIFs get big (pixels times frames times colours); trimming first; width and frame rate; colours and dither; frame differencing for screen recordings; when to send MP4 instead; common mistakes; short FAQ.
- **Links to:** Video to GIF, GIF Compressor, GIF to Video; sister site Image Studio (imgshrink) for still screenshots.
- **Measure first:** the actual file sizes at each step with the finished tools, on a real recording; any chat or platform size limit quoted must be checked on the platform's own help page and dated.

**Post 2: Making a product collage and a 3x3 launch grid for a small Instagram shop**

- **Slug:** `product-collage-and-instagram-grid`
- **Angle:** a small clothing seller in Lahore prepares a 2x2 product collage for Daraz-style listings and a 9-tile grid for a new collection launch, all on a phone.
- **Sections:** shooting four products on the same background; choosing a layout and gap; exporting at the right size; planning a 3x3 grid; posting order; checking the grid on the profile; common mistakes (wrong tile order, faces cut by gutters, blurry upscaled crops); FAQ.
- **Links to:** Collage Maker, Instagram Grid Splitter, Social Post Mockup; sister site Photo Magic (picfixer) for touch-ups.
- **Measure or verify first:** current Instagram post and profile-grid ratios from Instagram's help centre, the marketplace's own image guidelines, and real export sizes from the tool.

## 9. Quality bar: not vibe coded

**Writing:**

- No em dashes or en dashes anywhere, including `site.config.ts`, which currently has them in every tool description and must be rewritten.
- No stock phrases from the banned list in `docs/PROJECT_RULES.md` ("unlock", "seamless", "elevate", "delve", "robust", "game-changer", "look no further" and the rest).
- No fake testimonials, user counts, "GIFs made" counters or invented compression statistics. Any "saved 62%" number on a page comes from the tool's own measured output.
- Plain, specific copy with real situations: "a 12-second checkout recording", "four kurta photos on a white sheet", "a 3x3 grid for a Lahore cafe". Pakistani cities and occasions appear where they fit, alongside international examples.
- Platform size limits are quoted only with a source and a "last checked" date.

**Design:**

- No generic gradient hero with a laptop photo, no emoji icons, no lorem ipsum, no stock photography; sample images are the owner's own or drawn.
- No default component-library look: the desk, film-strip tray, mint tape badges and floating palettes are custom.
- Spacing scale of 4 and 8 px steps (4, 8, 12, 16, 24, 32, 48, 64).
- Real empty states with a loaded example on every tool.
- Device and browser frames are original drawings; no trademarked device outlines, browser logos or social platform logos.

**Code:**

- TypeScript strict, no `any` without a comment explaining why.
- Pure functions in `lib/` (layout maths, GIF LZW encode and decode, quantiser, disposal compositing, sprite sheet maths, posting order, overlap detection, MP4 box writer, tokenizer) with unit tests built on real worked examples: a known 3-frame GIF fixture with disposal 2, a 1 px seam case in a 3x3 collage at 1081 px, an odd-width video for H.264 padding, an empty file, a corrupted GIF trailer.
- No dead code or commented-out blocks; the placeholder "Coming soon" text is removed per tool when built.
- `scripts/check-bundle.mjs` passes for every tool route.

**Accuracy:**

- Each formula has a test, and code comments name the source (GIF89a specification, ISO BMFF for MP4, WCAG for contrast).
- Platform sizes and chat app limits live in one dated data file, `lib/data/platforms.ts`, with a `lastChecked` date shown on each page that uses them.

## 10. Definition of done

- [ ] All 15 tools built to the specs in section 3, each with `ready: true` and filled `h1`, `intro`, `keywords`, `related` and `lastModified` in `site.config.ts`.
- [ ] `site.config.ts` descriptions rewritten without em dashes; `theme.accent` set to #FF4F79 and `accent2` to #0B7A5C.
- [ ] Shared desk shell, film-strip tray, export sheet and undo stack working on desktop and at 360 px.
- [ ] GIF encoder and decoder, quantiser, ZIP writer and MP4 muxer in `lib/` with passing unit tests.
- [ ] English plus `es`, `pt`, `fr`, `de`, `ru`, `ar`, `ur`, `hi`, `id`, `zh` translated natively, missing-key check at 0, RTL check passed for `ar` and `ur`.
- [ ] hreflang for 11 locales plus `x-default`, locale sitemaps, canonical URLs and trailing slashes.
- [ ] Titles and descriptions from section 8 in place and within length limits; JSON-LD validated in the Rich Results Test.
- [ ] Coming-soon tools noindex and out of the sitemap until ready.
- [ ] Identity applied: Righteous and Rubik only, tokens in `app/theme.css` with dark mode, `canvas` layout, film-strip signature detail.
- [ ] Logo files in `public/brand/` (mark, lockups, favicon.ico, apple-touch-icon 180, og 1200 x 630) and app icons in `app/`.
- [ ] Accessibility: keyboard-only pass on every tool, screen reader pass on the layers list and slider, contrast pairs as measured in section 5, `prefers-reduced-motion` respected.
- [ ] `npm test`, typecheck, build and the bundle check (150 KB gzip per route) pass.
- [ ] Lighthouse 95 or more in all four categories on home and three tool pages; link checker clean.
- [ ] Legal pages (privacy, cookies with every `gifdesk:` key, terms, disclaimer), about, contact, consent banner with Consent Mode v2 and the sponsor list with 5 slots live.
- [ ] Two blog posts from section 8 published with measured numbers.
- [ ] Deployed to https://gifdesk.netlify.app and checked by hand in Chrome, Firefox, Safari and on a phone.

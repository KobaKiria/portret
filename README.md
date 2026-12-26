# Inga Bisers: photo to bead portrait

A mobile web app that turns a photo into a pattern for a handmade bead portrait, then helps the crafter build it bead by bead.

**[Open the live app](https://kobakiria.github.io/portret/)** (works best on a phone; the interface is in Russian)

![Original photo next to the generated bead portrait](docs/before-after.jpg)

## Why it exists

It was made for a crafter who builds bead portraits from customer photos and works only from a phone. She needed to see which bead goes where, know how many of each color to buy, keep track of progress over many days, and send a printable pattern to someone else.

## What it does

![Framing the photo, the finished pattern, progress tracking and the color list](docs/screens.jpg)

- **Frame the photo:** crop locked to the grid's proportions, with brightness, contrast and saturation.
- **Generate the pattern:** grids from 8×8 to 200×200 and 2 to 60 colors, shown as round beads, square beads or flat mosaic.
- **Track the work:** pinch to zoom, highlight one color, and mark single beads, rows or 10×10 sectors as done, with undo.
- **Count the beads:** symbol, HEX/RGB, quantity, share and remaining count for every color.
- **Export:** high-resolution PNG, or an A4 PDF with a cover, a color table and numbered sheets with coordinates.
- **Keep it safe:** automatic saving on the device, plus JSON backup and restore.

Photos are processed on the device and never uploaded.

## How it works

The app is plain JavaScript, HTML and CSS in one file, with no frameworks, libraries, build step or backend.

| Problem | Solution |
| --- | --- |
| Faces lose detail when reduced to a few dozen colors | Weighted k-means clustering in the OKLab color space, giving more weight to skin tones, edges and the center of the frame |
| Dark shades use up palette slots although they look identical as beads | A lightness correction before clustering, then merging of near-identical colors |
| Small features blur when a photo shrinks to 48×64 | Edge-aware downsampling in linear light, followed by light sharpening |
| Up to 40,000 beads must pan and zoom smoothly on a phone | Canvas rendering that draws only visible cells from cached sprites, and a pre-rendered image when zoomed out |
| Cyrillic text must print correctly everywhere | A small PDF writer built into the app that places each page as a 220 dpi image |
| iPhone browsers limit canvas size | Exports pick the largest resolution that stays within the limit |
| Backup files may be damaged or edited | Every imported project is validated before anything is saved |
| The app must open without internet | A service worker caches the page after the first visit |

![A printable sheet with symbols and coordinates](docs/print-sheet.jpg)

## Testing

The main workflow was run with Playwright in WebKit (Safari's engine) and Chromium using phone emulation. It covered creating a pattern, marking progress, exporting, reloading, restoring a backup and handling full storage. Pinch zoom and offline opening were checked in Chromium.

## Run it locally

Clone the repository and open `index.html` in a browser. For offline mode, serve the folder over `localhost`:

```bash
git clone https://github.com/KobaKiria/portret.git
cd portret
python -m http.server 8000
```

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole app: interface, image processing and exports |
| `sw.js` | Offline support |
| `manifest.webmanifest`, `*.png` | Home Screen name and icons |
| `docs/` | Images for this page |

## Credits

The sample portrait is a public-domain NASA photo of astronaut Eileen Collins.

Koba Kiria · [GitHub](https://github.com/KobaKiria) · [LinkedIn](https://www.linkedin.com/in/koba-kiria-0478961a3/)

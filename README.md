# VELOCITY — Sports Car Gallery

A dark, cinematic single-page gallery for automotive enthusiasts. Twelve extraordinary sports cars from Italy, Germany, Britain, France, Japan, and the United States — photographed, specified, and presented like a showroom after dark.

**Tagline:** *Where performance meets perfection.*

---

## Features

- **Full-bleed hero slideshow** with three featured cars, auto-advance, and caption
- **Interactive collection grid**
  - Search by name, engine, year, or origin
  - Filter by class (Supercars, Hypercars, Sports Cars, Muscle Cars)
  - Filter by marque (manufacturer)
  - Sort: Featured · Most powerful · Top speed · Newest · A–Z
  - Live result count
- **Detail modal** for every car
  - Multiple photographs with thumbnails
  - Performance bars (power, top speed, acceleration) scaled against the collection
  - Full technical specifications
  - Previous / Next navigation
  - Deep-linkable via `#car-{id}`
- **Fullscreen lightbox** with source & licence links (Wikimedia Commons)
- **About section** with animated stats
- **Contact form** with client-side validation
- **Responsive design** — mobile menu, container queries on cards, reduced-motion support
- **Accessibility** — skip link, focus traps, ARIA attributes, keyboard navigation (Esc, arrows)

---

## Tech Stack

| Layer        | Technology                                      |
|--------------|-------------------------------------------------|
| Markup       | Semantic HTML5                                  |
| Styling      | Pure CSS (cascade layers, custom properties, container queries, nesting) |
| Fonts        | Barlow Condensed · Manrope · IBM Plex Mono (Google Fonts) |
| Interactivity| Vanilla JavaScript (no frameworks)              |
| Images       | Wikimedia Commons (Creative Commons licences)   |

No build step required.

---

## Project Structure

```
.
├── index.html          # Main page (hero, gallery, about, contact, modals)
├── css/
│   └── style.css       # Design tokens, layout, components, overlays, motion
├── js/
│   ├── data.js         # Car collection, categories, image helpers
│   └── main.js         # Behaviour: filters, grid, modal, lightbox, forms
└── README.md
```

---

## Getting Started

### Option 1 — Open directly
Open `index.html` in a modern browser.

### Option 2 — Local server (recommended)

**Python**
```bash
python -m http.server 8000
```
Visit: [http://localhost:8000](http://localhost:8000)

**Node.js**
```bash
npx serve .
```

**VS Code / Cursor**  
Use the Live Server extension.

---

## Collection Data

All cars live in `js/data.js` inside the `CARS` array. Each entry includes:

| Field          | Description                                      |
|----------------|--------------------------------------------------|
| `id`           | Unique slug (used in URL hash)                   |
| `make`         | Manufacturer                                     |
| `name`         | Model name                                       |
| `year`         | Model year                                       |
| `category`     | Class (Supercars, Hypercars, Sports Cars, Muscle Cars) |
| `origin`       | City / country of manufacture                    |
| `engine`       | Short engine description                         |
| `engineLong`   | Longer technical note                            |
| `hp`           | Horsepower (number)                              |
| `torque`       | Torque string                                    |
| `mph`          | Top speed (mph)                                  |
| `zeroTo60`     | 0–60 mph time (seconds)                          |
| `transmission` | Gearbox                                          |
| `drivetrain`   | Drive type                                       |
| `description`  | Editorial blurb                                  |
| `images`       | Array of Wikimedia Commons filenames             |

**Hero slideshow** cars are controlled by `HERO_IDS`.  
**Categories** are listed in `CATEGORIES`.

Images are loaded via Wikimedia’s `Special:FilePath` helper so each photo carries its own Creative Commons licence and author credit. The lightbox links to the source file page.

---

## How It Works

1. **Search & filters** update a shared `state` object → recompute visible cars → re-render the grid.
2. Clicking a card (or “View Details”) opens the modal and pushes a `#car-{id}` hash for deep linking.
3. Performance bars scale against the strongest values in the whole collection.
4. The lightbox opens from the modal hero image and supports swipe / arrow keys.
5. Contact form validates on blur and submit; success message is shown client-side (connect a real endpoint when ready).

---

## Customization Tips

- **Add a car** — Append an object to `CARS` in `data.js` with the fields above. Use real Wikimedia Commons filenames for images.
- **Change hero cars** — Edit the `HERO_IDS` array.
- **Accent colour** — Update `--accent` and `--accent-deep` in the `:root` tokens inside `style.css`.
- **Contact form** — Uncomment / replace the `fetch` TODO in `main.js` (e.g. Formspree) to send real messages.
- **About stats** — Automatically derived from the collection (car count, unique marques, peak horsepower).

---

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge).  
Uses CSS cascade layers, container queries, logical properties, and native nesting.  
Respects `prefers-reduced-motion` and `prefers-contrast`.

---

## Credits

- **Photographs** — Contributors to [Wikimedia Commons](https://commons.wikimedia.org/), used under their individual Creative Commons licences. Open any car → lightbox → “Source and licence” for the exact file and author.
- **Performance figures** — Manufacturer claims, rounded.
- **Fonts** — [Google Fonts](https://fonts.google.com) (Barlow Condensed, Manrope, IBM Plex Mono).

---

## License

This project is provided as-is for demonstration and educational purposes.  
Feel free to adapt it for your portfolio or personal use.  
Image licences remain with their respective Wikimedia contributors.

---

**VELOCITY** — *Built to be looked at.*  
© 2026

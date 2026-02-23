# Summer Vocaloid

A personal website showcasing vocaloid covers of Spanish-language songs. Summer is a custom vocaloid character who brings iconic Latin tracks to life in a vocaloid voice.

> **See the full guide:** [`Summer_Beginnings.pdf`](./Summer_Beginnings.pdf) — covers vocaloid tools, a step-by-step La Ingrata walkthrough, and instructions for previewing the site locally and deploying to GitHub Pages.

---

## Live Site

[https://dav2113534.github.io/SummerVocaloid](https://dav2113534.github.io/SummerVocaloid)

---

## Song Covers

| Artist | Genre | Songs |
|--------|-------|-------|
| Café Tacuba | Alternative Rock | Eres, La Ingrata, Cómo Te Extraño Mi Amor |
| Julieta Venegas | Indie Pop | Lento, Me Voy, Limón y Sal |
| Bad Bunny | Reggaeton / Latin Trap | Tití Me Preguntó, Callaíta, Un Verano Sin Ti |

All covers are currently in progress — check back soon!

---

## Tech Stack

- **React + Vite** — single-page app with anchor-based scrolling
- **CSS Modules** — scoped component styles
- No router, no external UI library

### Color Palette
| Color | Hex |
|-------|-----|
| Coral | `#FF6B6B` |
| Teal | `#2EC4B6` |
| Gold | `#FFD166` |
| Dark BG | `#1A1A2E` |

---

## Run Locally

```bash
cd website
npm install
npm run dev
```

---

## Deploy to GitHub Pages

```bash
cd website
npm install --save-dev gh-pages
# Add to package.json scripts: "deploy": "vite build && gh-pages -d dist"
npm run deploy
```

---

## Project Structure

```
website/src/
├── data/songs.js         # Artist + song data
├── components/
│   ├── Navbar.jsx        # Sticky blur navbar
│   ├── Hero.jsx          # Full-viewport header
│   ├── Covers.jsx        # Artist blocks
│   ├── SongCard.jsx      # Song rows with audio player
│   ├── About.jsx         # Summer's bio
│   └── Footer.jsx        # Footer
```

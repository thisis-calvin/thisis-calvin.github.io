# calvinn

Calvin's personal website: a small retro desktop with draggable windows, a dock and a starfield in dark mode.

Plain HTML, CSS and JavaScript with no build step. Hosted on GitHub Pages from the `main` branch.

## Edit

- Content (work, about, contact, tapes) lives in `index.html`, one `<section class="window">` per window.
- Styles and both themes are in `style.css`.
- Window, theme, clock and starfield behaviour is in `script.js`.
- Open a window directly with a hash link, e.g. `/#tapes` or `/#about`.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Redesign preview

The redesigned site is being built in `next/` and is live as a preview at `/next/`.
Each top-bar page (home, devcon, ethglobal, devfolio) is an entry in `VIEWS` at the bottom of `next/index.html`: its photos and its text. Own photos go in `next/photos/`.

# calvinn.me

Calvin's personal website. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages from the `main` branch at https://calvinn.me (set by the `CNAME` file).

## Edit

- Home and the top-bar pages (devcon, ethglobal, devfolio): each is an entry in `VIEWS` at the bottom of `index.html`, with its photos and its text. Strip behaviour is in `main.js`, styles in `style.css`. The about page (which replaced the old memo view) is plain HTML in `about/`.
- About page: `about/index.html` (plain HTML, edit the words in place) and `about/about.css`.
- Photos go in `photos/`. The avatar, icon and link-preview image are in `assets/`.
- `/next/` only redirects to the main site now; the old retro-desktop version is in the git history.

## Run locally

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

Put your own event photos here (square-ish, around 1000px is plenty).
Then add each one to the right view in VIEWS at the bottom of ../index.html, e.g.

    { image: "photos/devcon-mumbai.jpg", label: "Devcon 8, Mumbai · 2026" },

`small/` holds the lighter copies that the pages load: WebP, 900px wide (700px for portraits), plus a
960x540 Devcon recap. The files here are the originals. To make a copy of a new photo:

    ffmpeg -i my-photo.jpg -vf "scale='if(gte(iw,ih),900,700)':-2" -quality 80 small/my-photo.webp

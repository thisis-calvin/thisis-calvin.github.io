(() => {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (img) => (img.startsWith("yt:") ? `https://i.ytimg.com/vi/${img.slice(3)}/maxresdefault.jpg` : img);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const strip = document.getElementById("strip");
  const track = document.getElementById("track");
  const bio = document.getElementById("bio");
  const nav = document.getElementById("nav");

  const SPEED = 38; // px per second

  let photos = [];
  let moving = false;
  let offset = 0;
  let hovered = -1;
  let mouse = null; // last pointer position over the strip

  // ---------- Rendering ----------
  const tile = (p, i, copy) => `
    <li class="tile" data-i="${i}" style="--r:${p.ratio || 4 / 3}"${copy ? ' aria-hidden="true"' : ""}>
      <a ${p.link ? `href="${esc(p.link)}" target="_blank" rel="noopener"` : ""}${copy ? ' tabindex="-1"' : ""}>
        ${p.image ? `<img src="${esc(src(p.image))}" alt="${copy ? "" : esc(p.label)}" decoding="async">` : `<div class="ph"></div>`}
        <span>${esc(p.label)}</span>
      </a>
    </li>`;

  function render() {
    const one = photos.map((p, i) => tile(p, i, false)).join("");
    strip.classList.remove("moving");
    track.innerHTML = one;
    track.style.transform = "";
    offset = 0;
    hovered = -1;
    // Does one set overflow the screen? Then loop it; otherwise let it sit still.
    const setW = track.scrollWidth;
    moving = !still && !VIEWS[current].still && setW > strip.clientWidth * 0.82;
    strip.classList.toggle("moving", moving);
    if (moving) {
      const copies = Math.max(2, Math.ceil(strip.clientWidth / setW) + 1);
      track.innerHTML = one + Array.from({ length: copies - 1 }, () => photos.map((p, i) => tile(p, i, true)).join("")).join("");
    }
  }

  // ---------- Motion ----------
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!document.hidden) {
      updateHover();
      if (moving) {
        const tiles = track.children;
        const n = photos.length;
        const setW = tiles[n].offsetLeft - tiles[0].offsetLeft;
        offset = (offset + SPEED * dt * (hovered >= 0 ? 0.35 : 1)) % setW;
        track.style.transform = `translate3d(${-offset}px,0,0)`;
        fadeEdges();
      }
    }
    requestAnimationFrame(frame);
  }

  // Tiles soften and blur as they drift toward the right edge.
  function fadeEdges() {
    const box = strip.getBoundingClientRect();
    const start = box.width < 720 ? 0.74 : 0.58; // where the fade begins, as a share of the width
    for (const el of track.children) {
      const r = el.getBoundingClientRect();
      if (r.right < box.left || r.left > box.right) continue;
      const p = (r.left + r.width / 2 - box.left) / box.width;
      const t = Math.min(1, Math.max(0, (p - start) / (1 - start)));
      const l = Math.min(1, Math.max(0, (0.06 - p) / 0.12));
      el.style.opacity = (1 - t * 0.88) * (1 - l * 0.7);
      el.style.filter = t > 0.01 ? `blur(${(t * 9).toFixed(1)}px)` : "";
    }
  }

  // The photo under the pointer grows, also while the strip drifts under a still cursor.
  function updateHover() {
    let idx = -1;
    if (mouse) {
      const el = document.elementFromPoint(mouse.x, mouse.y);
      const t = el && el.closest(".tile");
      if (t && track.contains(t)) idx = +t.dataset.i;
    }
    if (idx === hovered) return;
    hovered = idx;
    for (const el of track.children) el.classList.toggle("grow", +el.dataset.i === idx);
  }
  strip.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") mouse = { x: e.clientX, y: e.clientY }; });
  strip.addEventListener("pointerleave", () => { mouse = null; });

  // ---------- Views ----------
  const viewFromHash = () => (VIEWS[location.hash.slice(1)] ? location.hash.slice(1) : "home");
  let current = null;

  function show(name) {
    if (name === current) return;
    const first = current === null;
    current = name;
    for (const a of nav.querySelectorAll("[data-view]")) {
      if (a.dataset.view === name) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    document.title = name === "home" ? "calvin" : `${name} · calvin`;
    const swap = () => {
      photos = VIEWS[name].photos;
      bio.innerHTML = VIEWS[name].text;
      render();
      document.body.classList.remove("out");
    };
    if (first || still) return swap();
    document.body.classList.add("out");
    setTimeout(swap, 320);
  }
  addEventListener("hashchange", () => show(viewFromHash()));
  let resizeTimer;
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(render, 200); });

  // YouTube serves a 120px grey stand-in when a video has no max-res thumbnail;
  // the fallback has black bars baked in, which .hq zooms past.
  track.addEventListener("load", (e) => fix(e.target), true);
  track.addEventListener("error", (e) => fix(e.target, true), true);
  function fix(el, failed) {
    if (el.tagName === "IMG" && el.src.includes("maxresdefault") && (failed || el.naturalWidth <= 120)) {
      el.classList.add("hq");
      el.src = el.src.replace("maxresdefault", "hqdefault");
    }
  }

  // ---------- Copy email ----------
  const btn = document.getElementById("copy");
  btn.addEventListener("click", async () => {
    const text = document.getElementById("email").textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "copied ✓";
    } catch {
      location.href = "mailto:" + text;
    }
    setTimeout(() => (btn.textContent = "copy"), 1600);
  });

  show(viewFromHash());
  requestAnimationFrame(frame);
})();

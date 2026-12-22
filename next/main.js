(() => {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (img) => (img.startsWith("yt:") ? `https://i.ytimg.com/vi/${img.slice(3)}/maxresdefault.jpg` : img);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const strip = document.getElementById("strip");
  const track = document.getElementById("track");
  const bio = document.getElementById("bio");
  const nav = document.getElementById("nav");
  const intro = document.getElementById("intro");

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
        ${p.image ? `<img src="${esc(src(p.image))}" alt="${copy ? "" : esc(p.label)}" loading="lazy" decoding="async">` : `<div class="ph"></div>`}
        <span>${esc(p.label)}</span>
      </a>
    </li>`;

  const videoTile = (v) => v.youtube ? `
    <li class="tile video yt">
      <iframe src="https://www.youtube-nocookie.com/embed/${esc(v.youtube)}?autoplay=1&mute=1&loop=1&playlist=${esc(v.youtube)}&controls=0&disablekb=1&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&cc_load_policy=0&enablejsapi=1"
        title="${esc(v.label)}" loading="lazy" allow="autoplay; encrypted-media" tabindex="-1"></iframe>
      <div class="cover"></div>
      <button type="button" class="sound">sound on</button>
      ${v.link ? `<a class="watch" href="${esc(v.link)}" target="_blank" rel="noopener">${esc(v.label)} ↗</a>` : ""}
    </li>` : `
    <li class="tile video">
      <video src="${esc(v.src)}" poster="${esc(v.poster || "")}" autoplay muted loop playsinline preload="metadata" aria-label="${esc(v.label)}"></video>
      <button type="button" class="sound">sound on</button>
      ${v.link ? `<a class="watch" href="${esc(v.link)}" target="_blank" rel="noopener">${esc(v.label)} ↗</a>` : ""}
    </li>`;

  function renderGrid() {
    const v = VIEWS[current].video;
    strip.classList.remove("moving");
    strip.classList.add("grid");
    track.style.transform = "";
    moving = false;
    hovered = -1;
    track.innerHTML = (v ? videoTile(v) : "") + photos.map((p, i) => tile(p, i, false)).join("");
    // Four photos flank the video; the rest split the bottom row evenly (the grid has 60 columns).
    // With a video: up to six photos stand in two columns either side of it (three rows);
    // with more, four flank it and the rest share the bottom row. Without a video, rows of three.
    const tall = v && photos.length <= 6;
    const flank = !v ? 0 : tall ? photos.length : 4;
    const rest = Math.max(1, photos.length - flank);
    const span = v ? Math.floor(60 / rest) : 20;
    const vt = track.querySelector(".tile.video");
    if (vt && tall) { vt.style.setProperty("--vcol", "11 / 51"); vt.style.setProperty("--vrow", `1 / ${Math.ceil(photos.length / 2) + 1}`); }
    track.querySelectorAll(".tile:not(.video)").forEach((el, i) => {
      if (tall) { el.style.setProperty("--span", 10); el.style.setProperty("--ar", "1.35"); }
      else if (i >= flank) { el.style.setProperty("--span", span); el.style.setProperty("--ar", v ? `${span / 10}` : "1.5"); }
      const pos = photos[i] && photos[i].position;
      if (pos) el.querySelector("img").style.objectPosition = pos;
    });
    for (const el of track.children) { el.style.opacity = ""; el.style.filter = ""; }
    // YouTube may switch captions on by itself: ask the player to report its state,
    // and turn captions off whenever it starts playing.
    const frame = track.querySelector(".tile.video.yt iframe");
    if (frame) frame.addEventListener("load", () => {
      const send = (msg) => frame.contentWindow && frame.contentWindow.postMessage(JSON.stringify(msg), "*");
      send({ event: "listening", id: "yt" });
      for (const ms of [800, 2500]) setTimeout(() => send({ event: "listening", id: "yt" }), ms);
    });
  }

  addEventListener("message", (e) => {
    if (!/^https:\/\/www\.youtube(-nocookie)?\.com$/.test(e.origin)) return;
    let d; try { d = JSON.parse(e.data); } catch { return; }
    const state = d && d.info && d.info.playerState;
    if (state === 1 || d.event === "onReady") {
      const frame = track.querySelector(".tile.video.yt iframe");
      if (frame) for (const mod of ["captions", "cc"])
        frame.contentWindow.postMessage(JSON.stringify({ event: "command", func: "unloadModule", args: [mod] }), "*");
    }
  });

  // Click the video (or its button) to turn the sound on and off.
  track.addEventListener("click", (e) => {
    const t = e.target.closest(".tile.video");
    if (!t || e.target.closest(".watch")) return;
    const btn = t.querySelector(".sound");
    const on = btn.textContent === "sound on";
    const vid = t.querySelector("video");
    if (vid) {
      vid.muted = !on;
      if (on) vid.play();
    } else {
      // YouTube embed: talk to the player through its iframe API.
      const yt = (func) => t.querySelector("iframe").contentWindow.postMessage(JSON.stringify({ event: "command", func, args: [] }), "*");
      yt(on ? "unMute" : "mute");
      if (on) yt("playVideo");
    }
    btn.textContent = on ? "sound off" : "sound on";
  });

  // Photos are lazy (loading="lazy"), but some browsers only fetch one in the strip once it
  // is already showing. This starts it a full strip width early so it never drifts in blank.
  const ahead = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      ahead.unobserve(e.target);
      e.target.querySelector("img").loading = "eager";
    }
  }, { root: strip, rootMargin: "0px 100% 0px 100%" });
  function loadAhead() {
    for (const el of track.children) if (el.querySelector("img")) ahead.observe(el);
  }

  function render() {
    ahead.disconnect();
    if (VIEWS[current].grid) return renderGrid();
    strip.classList.remove("grid");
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
    loadAhead();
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
      intro.innerHTML = VIEWS[name].intro || "";
      intro.hidden = !VIEWS[name].intro;
      render();
      document.body.classList.remove("out");
    };
    if (first || still) return swap();
    document.body.classList.add("out");
    setTimeout(swap, 320);
  }
  addEventListener("hashchange", () => show(viewFromHash()));
  let resizeTimer, lastW = innerWidth;
  addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { if (innerWidth === lastW) return; lastW = innerWidth; if (!VIEWS[current].grid) render(); }, 200); });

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
      btn.textContent = innerWidth <= 720 ? "✓" : "copied ✓";
    } catch {
      location.href = "mailto:" + text;
    }
    setTimeout(() => (btn.textContent = "copy"), 1600);
  });

  show(viewFromHash());
  requestAnimationFrame(frame);
})();

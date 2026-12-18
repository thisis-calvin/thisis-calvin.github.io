(() => {
  const S = window.SITE;
  const $ = (sel, el = document) => el.querySelector(sel);
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CHAPTER_NAMES = { devfolio: "Devfolio", ethglobal: "ETHGlobal", devcon: "Devcon" };

  // "yt:ID" -> YouTube thumbnail, anything else is a path or URL.
  const src = (img) => (img && img.startsWith("yt:") ? `https://i.ytimg.com/vi/${img.slice(3)}/maxresdefault.jpg` : img || "");
  const imgTag = (img, alt = "", cls = "") =>
    img
      ? `<img class="${cls}" src="${esc(src(img))}" alt="${esc(alt)}" loading="lazy" decoding="async">`
      : `<div class="ph ${cls}"><span class="mono">photo coming soon</span></div>`;

  // YouTube serves a 120px grey stand-in when a video has no max-res thumbnail.
  document.addEventListener("load", (e) => fixThumb(e.target), true);
  document.addEventListener("error", (e) => fixThumb(e.target, true), true);
  function fixThumb(el, failed) {
    if (el.tagName !== "IMG" || !el.src.includes("maxresdefault")) return;
    if (failed || el.naturalWidth <= 120) el.src = el.src.replace("maxresdefault", "hqdefault");
  }

  const barcode = () => `<div class="barcode" aria-hidden="true"></div>`;
  const receipt = ({ head = [], image, foot, big, cls = "" }) => `
    <div class="receipt ${cls}">
      <div class="receipt-top">${barcode()}<div class="mono tiny">${head.map(esc).join("<br>")}</div></div>
      <div class="duo">${imgTag(image)}</div>
      <div class="receipt-foot mono"><span>${esc(foot)}</span><strong>${esc(big)}</strong></div>
    </div>`;
  const monitor = (image, label, link) => `
    <a class="monitor" href="${esc(link || "#")}" target="_blank" rel="noopener">
      <div class="monitor-screen">${imgTag(image, label)}<span class="play" aria-hidden="true">▶</span></div>
      <div class="monitor-base mono">${esc(label)}</div>
    </a>`;

  // ---------- Hero ----------
  $("#headline").textContent = S.headline;
  $("#intro").textContent = S.intro;
  document.title = `${S.name} · bringing builders together`;

  const pool = S.photos.map((p) => p.image).filter(Boolean);
  const pick = (i) => pool[i % pool.length];
  const totals = S.totals;
  $("#collage").innerHTML = `
    <div class="tile t1 swap">${imgTag(pick(0))}</div>
    <div class="tile t2">${receipt({ head: [S.name.toUpperCase() + " JOJI", "EVENTS & COMMUNITY", "SINCE 2022"], image: pick(4), foot: totals[1].label, big: totals[1].value })}</div>
    <div class="tile t3 swap">${imgTag(pick(2))}<p class="overlay">BENGALURU TO BRUSSELS.</p></div>
    <div class="tile t4 ink"><p class="big-caption">${esc(totals[0].value)}<br><span>${esc(totals[0].label)}</span></p></div>
    <div class="tile t5">${monitor(pick(6), "event tapes", "#ethglobal")}</div>
    <div class="tile t6 swap">${imgTag(pick(7))}<p class="overlay">ALL YEAR.</p></div>
    <div class="tile t7 mini-map"><img src="assets/world-dots.svg" alt=""><p class="mono tiny">${esc(totals[2].value)} ${esc(totals[2].label)} · 3 continents</p></div>
    <div class="tile t8 swap">${imgTag(pick(8))}</div>`;

  if (!still && pool.length > 4) {
    const slots = [...document.querySelectorAll("#collage .swap")];
    let n = 9;
    setInterval(() => {
      if (document.hidden) return;
      const slot = slots[Math.floor(Math.random() * slots.length)];
      const old = slot.querySelector("img");
      if (!old) return;
      const next = new Image();
      next.alt = "";
      next.className = "incoming";
      next.onload = () => {
        slot.insertBefore(next, old.nextSibling);
        requestAnimationFrame(() => next.classList.add("in"));
        setTimeout(() => { old.remove(); next.classList.remove("incoming", "in"); }, 700);
      };
      next.src = src(pick(n++));
    }, 2200);
  }

  // ---------- Map ----------
  const xy = (p) => [p.lon + 180, 80 - p.lat];
  const cities = [];
  S.places.forEach((p) => {
    let c = cities.find((c) => c.city === p.city);
    if (!c) cities.push((c = { ...p, events: [] }));
    c.events.push(p);
  });
  // Gentle arcs between consecutive stops.
  $("#route").setAttribute(
    "d",
    S.places
      .map((p, i) => {
        const [x, y] = xy(p);
        if (!i) return `M${x} ${y}`;
        const [px, py] = xy(S.places[i - 1]);
        if (px === x && py === y) return "";
        const lift = Math.min(28, Math.hypot(x - px, y - py) * 0.25);
        return `Q${(px + x) / 2} ${(py + y) / 2 - lift} ${x} ${y}`;
      })
      .join("")
  );
  $("#pins").innerHTML = cities
    .map((c) => {
      const [x, y] = xy(c);
      const img = c.events.find((e) => e.image)?.image;
      return `<button class="pin ${c.chapter} thumb-${c.events.find((e) => e.thumb)?.thumb || "up"}" style="left:${(x / 360) * 100}%;top:${(y / 138) * 100}%">
        <span class="pin-dot"></span>
        <span class="pin-thumb">${imgTag(img, c.city)}</span>
        <span class="pin-card"><strong>${esc(c.city)}</strong>${c.events
          .map((e) => `<span class="mono tiny">${esc(e.event)} · ${e.year}</span>`)
          .join("")}</span>
      </button>`;
    })
    .join("");
  $("#map-list").innerHTML = S.places
    .map((p) => `<li class="${p.chapter}"><span>${p.year}</span>${p.tape ? `<a href="${esc(p.tape)}" target="_blank" rel="noopener">${esc(p.event)}</a>` : esc(p.event)}<em>${esc(p.city)}</em></li>`)
    .join("");

  // ---------- Chapters ----------
  $("#chapters").innerHTML = S.chapters
    .map((ch) => {
      const tape = ch.highlights.find((h) => h.link && h.image) || ch.highlights[0];
      return `
    <section class="chapter" id="${ch.id}">
      <div class="cover">
        ${ch.cover ? imgTag(ch.cover, ch.org, "cover-img") : `<div class="cover-ph"></div>`}
        <div class="cover-text">
          <p class="mono">chapter ${esc(ch.number)} · ${esc(ch.dates)}</p>
          <h2>${esc(ch.caption)}</h2>
          <a class="org" href="${esc(ch.url)}" target="_blank" rel="noopener">${esc(ch.org)} ↗</a>
        </div>
      </div>
      <div class="chapter-grid">
        ${receipt({ head: [ch.org.toUpperCase(), ch.dates.toUpperCase(), ch.role.toUpperCase()], image: ch.cover || ch.highlights[0]?.image, foot: ch.stats[0].label, big: ch.stats[0].value, cls: "chapter-receipt" })}
        <div class="chapter-copy">
          <p class="eyebrow mono">${esc(ch.role)}</p>
          <p class="summary">${esc(ch.summary)}</p>
          <ul class="did">${ch.did.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          <dl class="stats">${ch.stats.map((s) => `<div><dt class="mono">${esc(s.label)}</dt><dd>${esc(s.value)}</dd></div>`).join("")}</dl>
        </div>
        ${tape ? monitor(tape.image, tape.title, tape.link) : ""}
      </div>
      <div class="highlights n-${Math.min(ch.highlights.length, 5)}">
        ${ch.highlights
          .map(
            (h) => `<a class="hl" href="${esc(h.link || "#")}" target="_blank" rel="noopener">
              ${imgTag(h.image, h.title)}
              <span class="hl-label"><strong>${esc(h.title)}</strong><span class="mono tiny">${esc(h.place)}</span></span>
            </a>`
          )
          .join("")}
      </div>
    </section>`;
    })
    .join("");

  // ---------- Photo wall ----------
  const filters = [{ key: "all", label: "all" }]
    .concat(Object.entries(CHAPTER_NAMES).map(([k, v]) => ({ key: "ch:" + k, label: v })))
    .concat([...new Set(S.photos.map((p) => p.city))].map((c) => ({ key: "city:" + c, label: c })));
  $("#filters").innerHTML = filters
    .map((f, i) => `<button data-f="${esc(f.key)}" aria-pressed="${i === 0}">${esc(f.label)}</button>`)
    .join("");
  $("#wall").innerHTML = S.photos
    .map(
      (p, i) => `<figure class="shot" data-ch="${esc(p.chapter)}" data-city="${esc(p.city)}" data-i="${i}" tabindex="0">
        ${imgTag(p.image, p.caption)}
        <figcaption class="mono tiny">${esc(p.caption)} · ${esc(p.city)} · ${p.year}</figcaption>
      </figure>`
    )
    .join("");
  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll("#filters button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    const [kind, val] = b.dataset.f.split(":");
    document.querySelectorAll(".shot").forEach((s) => {
      s.hidden = kind === "ch" ? s.dataset.ch !== val : kind === "city" ? s.dataset.city !== val : false;
    });
  });

  const lb = $("#lightbox");
  const openShot = (el) => {
    const p = S.photos[+el.dataset.i];
    if (!p.image) return;
    $("img", lb).src = src(p.image);
    $("figcaption", lb).textContent = `${p.caption} · ${p.city} · ${p.year}`;
    lb.hidden = false;
  };
  $("#wall").addEventListener("click", (e) => { const s = e.target.closest(".shot"); if (s) openShot(s); });
  $("#wall").addEventListener("keydown", (e) => { const s = e.target.closest(".shot"); if (s && e.key === "Enter") openShot(s); });
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.closest(".lightbox-close")) lb.hidden = true; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.hidden = true; });

  // ---------- Footer ----------
  $("#contact-links").innerHTML = S.contact.map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener">${esc(c.label)}</a></li>`).join("");
  $("#spotify").src = S.playlist;
  $("#before").innerHTML = `${esc(S.before.text)} <a href="${esc(S.before.url)}" target="_blank" rel="noopener">${esc(S.before.org)}</a> (${esc(S.before.dates)}).`;

  // ---------- Reveal on scroll ----------
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("seen"); io.unobserve(en.target); } }),
    { threshold: 0.15 }
  );
  document.querySelectorAll(".map, .chapter-grid, .highlights, .cover, .section-head, .wall").forEach((el) => io.observe(el));
  if (still) document.querySelectorAll(".map, .chapter-grid, .highlights, .cover, .section-head, .wall").forEach((el) => el.classList.add("seen"));
})();

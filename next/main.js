(() => {
  const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const src = (img) => (img.startsWith("yt:") ? `https://i.ytimg.com/vi/${img.slice(3)}/maxresdefault.jpg` : img);

  // Two copies of the photos make the loop seamless; the second is hidden from screen readers.
  const tile = (p, copy) => `
    <li class="tile"${copy ? ' aria-hidden="true"' : ""}>
      <a href="${esc(p.link || "#")}" target="_blank" rel="noopener"${copy ? ' tabindex="-1"' : ""}>
        <img src="${esc(src(p.image))}" alt="${copy ? "" : esc(p.label)}" decoding="async">
        <span>${esc(p.label)}</span>
      </a>
    </li>`;
  const track = document.getElementById("track");
  track.innerHTML = PHOTOS.map((p) => tile(p)).join("") + PHOTOS.map((p) => tile(p, true)).join("");
  // Keep the speed steady (about 40px a second) whatever the number of photos.
  track.style.setProperty("--duration", `${(PHOTOS.length * 254) / 40}s`);

  // YouTube serves a 120px grey stand-in when a video has no max-res thumbnail.
  track.addEventListener("load", (e) => fix(e.target), true);
  track.addEventListener("error", (e) => fix(e.target, true), true);
  function fix(el, failed) {
    if (el.tagName === "IMG" && el.src.includes("maxresdefault") && (failed || el.naturalWidth <= 120))
      { el.classList.add("hq"); el.src = el.src.replace("maxresdefault", "hqdefault"); }
  }

  // Copy email
  const btn = document.getElementById("copy");
  btn.addEventListener("click", async () => {
    const text = document.getElementById("email").textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "copied";
    } catch {
      location.href = "mailto:" + text;
    }
    setTimeout(() => (btn.textContent = "copy"), 1600);
  });
})();

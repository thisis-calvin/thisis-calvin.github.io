(() => {
  const root = document.documentElement;
  const desktop = document.getElementById("desktop");
  const mobile = () => window.matchMedia("(max-width: 640px)").matches;
  let z = 10;
  let opened = 0;

  // ---------- Windows ----------
  function focus(win) {
    document.querySelectorAll(".window.focused").forEach((w) => w.classList.remove("focused"));
    win.classList.add("focused");
    win.style.zIndex = ++z;
  }

  function syncActive() {
    document.querySelectorAll("[data-open]").forEach((el) => {
      const win = document.getElementById("win-" + el.dataset.open);
      el.classList.toggle("active", !!win && !win.hidden);
    });
  }

  function open(name) {
    const win = document.getElementById("win-" + name);
    if (!win) return;
    if (win.hidden) {
      win.hidden = false;
      // Lazy-load embeds the first time they're shown.
      win.querySelectorAll("iframe[data-src]").forEach((f) => { f.src = f.dataset.src; f.removeAttribute("data-src"); });
      if (!mobile()) {
        const rect = desktop.getBoundingClientRect();
        const w = win.offsetWidth, h = win.offsetHeight;
        const step = (opened++ % 6) * 28;
        const x = Math.max(12, Math.min(rect.width - w - 12, rect.width / 2 - w / 2 + step - 40));
        const y = Math.max(12, Math.min(rect.height - h - 90, 60 + step));
        win.style.left = x + "px";
        win.style.top = y + "px";
      }
    }
    focus(win);
    history.replaceState(null, "", "#" + name);
    syncActive();
  }

  function close(win) {
    win.hidden = true;
    if (location.hash === "#" + win.id.slice(4)) history.replaceState(null, "", location.pathname);
    syncActive();
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) return open(opener.dataset.open);
    const x = e.target.closest(".close");
    if (x) return close(x.closest(".window"));
  });
  document.getElementById("about-machine").addEventListener("click", () => open("machine"));

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const top = [...document.querySelectorAll(".window:not([hidden])")]
      .sort((a, b) => (+b.style.zIndex || 0) - (+a.style.zIndex || 0))[0];
    if (top) close(top);
  });

  // Dragging by the title bar (mouse, pen and touch).
  document.querySelectorAll(".window").forEach((win) => {
    win.addEventListener("pointerdown", () => focus(win));
    const bar = win.querySelector(".titlebar");
    bar.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".close") || mobile()) return;
      const startX = e.clientX - win.offsetLeft;
      const startY = e.clientY - win.offsetTop;
      bar.setPointerCapture(e.pointerId);
      const move = (ev) => {
        const maxX = desktop.clientWidth - 60;
        const maxY = desktop.clientHeight - 30;
        win.style.left = Math.min(maxX, Math.max(60 - win.offsetWidth, ev.clientX - startX)) + "px";
        win.style.top = Math.min(maxY, Math.max(0, ev.clientY - startY)) + "px";
      };
      const up = () => { bar.removeEventListener("pointermove", move); bar.removeEventListener("pointerup", up); };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
    });
  });

  // ---------- Theme ----------
  const toggle = document.getElementById("theme-toggle");
  const paintToggle = () => { toggle.textContent = root.classList.contains("dark") ? "☀︎" : "☾"; };
  toggle.addEventListener("click", () => {
    root.classList.toggle("dark");
    try { localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light"); } catch (e) {}
    paintToggle();
  });
  paintToggle();

  // ---------- Clock ----------
  const clock = document.getElementById("clock");
  const tick = () => {
    clock.textContent = new Date().toLocaleString("en-US", { weekday: "short", hour: "numeric", minute: "2-digit" });
  };
  tick();
  setInterval(tick, 15000);

  // ---------- Starfield (dark mode only) ----------
  const canvas = document.getElementById("stars");
  const ctx = canvas.getContext("2d");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let stars = [];
  function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round((innerWidth * innerHeight) / 6000);
    stars = Array.from({ length: n }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.3 + 0.2,
      p: Math.random() * Math.PI * 2,
      s: Math.random() * 0.02 + 0.005,
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const s of stars) {
      if (!still) s.p += s.s;
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(s.p));
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  function loop() {
    if (root.classList.contains("dark") && !document.hidden) draw();
    if (!still) requestAnimationFrame(loop);
  }
  addEventListener("resize", () => { resize(); draw(); });
  resize();
  loop();
  if (still) toggle.addEventListener("click", draw);

  // Open a window from the URL, e.g. /#tapes
  const initial = location.hash.slice(1);
  if (initial) open(initial);
})();

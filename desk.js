/* =========================================================
   DESK MODE — my interests on a 3D laptop
   Loaded after script.js and uses its helpers ($, $$, toast,
   reduceMotion, COMMANDS, TERM, term).
   The desktop has three folders: Travel (a world map with my
   photos pinned where I took them), Music and Chess.
   ========================================================= */
(() => {
  const desk = $("#desk");
  if (!desk) return;

  const LAPTOP_W = 720, LAPTOP_H = 460;
  // Where the screen sits inside the lid (lid padding + bezel), and the window's gap inside the screen
  const SCREEN = { left: 15, top: 23, right: 15, bottom: 15 }, GAP = 8, TASKBAR = 30;
  const IMG = "assets/interests/";

  /* Places I've been. ratio = width / height of the photo */
  const PLACES = [
    { id: "budapest",     name: "Budapest",     country: "Hungary",     lat: 47.50, lon: 19.04, ratio: 1.28, note: "Parliament across the Danube, in the snow" },
    { id: "heidelberg",   name: "Heidelberg",   country: "Germany",     lat: 49.41, lon: 8.69,  ratio: 1.33, note: "The castle above the Neckar" },
    { id: "berlin",       name: "Berlin",       country: "Germany",     lat: 52.52, lon: 13.40, ratio: 0.75, note: "Up on the cathedral dome, looking at the TV tower" },
    { id: "frankfurt",    name: "Frankfurt",    country: "Germany",     lat: 50.11, lon: 8.68,  ratio: 1.33, note: "The skyline from the Main at night" },
    { id: "salzburg",     name: "Salzburg",     country: "Austria",     lat: 47.80, lon: 13.04, ratio: 1.77, note: "The Salzach through the city, with the mountains behind" },
    { id: "rotterdam",    name: "Rotterdam",    country: "Netherlands", lat: 51.92, lon: 4.48,  ratio: 0.75, note: "An autumn walk through the city" },
    { id: "cologne",      name: "Cologne",      country: "Germany",     lat: 50.94, lon: 6.96,  ratio: 0.75, note: "Cologne Cathedral" },
    { id: "kolkata",      name: "Kolkata",      country: "India",       lat: 22.57, lon: 88.36, ratio: 1.33, note: "Holi with the Hope Foundation, March 2024" },
    { id: "torremolinos", name: "Torremolinos", country: "Spain",       lat: 36.62, lon: -4.50, ratio: 0.75, note: "The beach at dusk" },
    { id: "gibraltar",    name: "Gibraltar",    country: "Gibraltar",   lat: 36.14, lon: -5.35, ratio: 1.33, note: "The bay from the top of the Rock" },
    { id: "ouzoud",       name: "Ouzoud Falls", country: "Morocco",     lat: 32.02, lon: -6.72, ratio: 0.91, note: "The waterfalls near Marrakesh" },
  ];

  const FOLDERS = [
    { label: "Travel", render: renderTravel },
    { label: "Music",  render: renderMusic },
    { label: "Chess",  render: renderChess },
  ];
  const FOLDER_SVG = `<svg viewBox="0 0 48 40" aria-hidden="true">
    <path class="f-back" d="M2 6a3 3 0 0 1 3-3h12l4 4h22a3 3 0 0 1 3 3v24a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z"/>
    <path class="f-front" d="M2 13a3 3 0 0 1 3-3h38a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z"/></svg>`;

  const laptop = $(".laptop", desk), win = $(".desk-window", desk);
  const winTitle = $(".win-title", desk), winBody = $(".win-body", desk), winContent = $(".win-content", desk);
  const taskApp = $(".task-app", desk);
  let current = null, zoom = 1, tiltX = 0, tiltY = 0;
  let onBack = null, onResize = null;     // set by the open folder
  let shutting = false;
  const POWER_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v8"/><path d="M6.4 6.6a8 8 0 1 0 11.2 0"/></svg>`;

  /* Build the icons and the keyboard once */
  $(".desk-icons", desk).innerHTML = FOLDERS.map((f, i) => `
    <li><button class="desk-icon" data-app="${i}">${FOLDER_SVG}${f.label}</button></li>`).join("");
  const ROWS = [Array(15).fill(2), [...Array(13).fill(2), 4], [3, ...Array(12).fill(2), 3],
                [4, ...Array(11).fill(2), 4], [5, ...Array(10).fill(2), 5], [3, 2, 3, 12, 3, 2, 2, 3]];
  const keys = ROWS.flat();
  // The top-right key is the power button, like on the real laptop
  $(".keyboard", desk).innerHTML = keys.map((w, i) => i === ROWS[0].length - 1
    ? `<button class="power-key" style="grid-column:span ${w}" tabindex="-1" data-desk-exit title="Shut down">${POWER_SVG}</button>`
    : `<span style="grid-column:span ${w}"></span>`).join("");

  /* Size and angle the laptop for the window, zoomed into the screen or not */
  function layout() {
    const vw = innerWidth, vh = innerHeight;
    if (current) {
      zoom = Math.min(vw * 0.98 / LAPTOP_W, vh * 0.98 / LAPTOP_H);
      laptop.style.transform = `scale(${zoom})`;
      // The laptop scales about its centre (the middle of the viewport), so the
      // zoomed-in screen's position can be worked out without measuring.
      const left = vw / 2 + zoom * (-LAPTOP_W / 2 + SCREEN.left + GAP);
      const top = vh / 2 + zoom * (-LAPTOP_H / 2 + SCREEN.top + GAP);
      Object.assign(win.style, {
        left: `${left}px`, top: `${top}px`,
        width: `${zoom * (LAPTOP_W - SCREEN.left - SCREEN.right - 2 * GAP)}px`,
        height: `${zoom * (LAPTOP_H - SCREEN.top - SCREEN.bottom - 2 * GAP - TASKBAR)}px`,
      });
      onResize?.();
    } else {
      const s = Math.min(vw * 0.7 / LAPTOP_W, vh * 0.48 / LAPTOP_H, 1.3);
      laptop.style.transform =
        `translateY(${-vh * 0.17}px) scale(${s}) rotateX(${-24 + tiltX}deg) rotateY(${tiltY}deg)`;
    }
  }

  function openDesk() {
    if (matchMedia("(max-width: 759px)").matches) { toast("desk mode needs a bigger screen"); return; }
    if (desk.open) return;
    store.set("deskHintSeen", "1");
    closeApp(false);
    document.documentElement.style.overflow = "hidden";
    desk.showModal();
    layout();
    // Next frame: open the lid (the transition runs from closed to open)
    requestAnimationFrame(() => requestAnimationFrame(() => desk.classList.add("on")));
    $(".desk-icon", desk).focus({ preventScroll: true });
  }
  function closeDesk() { if (desk.open) desk.close(); }
  desk.addEventListener("close", () => {
    closeApp(false);
    desk.classList.remove("on", "shutting", "closing");
    shutting = false;
    document.documentElement.style.overflow = "";
  });

  /* Shut down: zoom out of any window, the screen switches off,
     the lid swings shut with a little thud, then the room fades. */
  const wait = ms => new Promise(r => setTimeout(r, ms));
  async function shutDown() {
    if (!desk.open || shutting) return;
    if (reduceMotion) return closeDesk();
    shutting = true;
    if (current) { closeApp(false); await wait(650); }
    desk.classList.add("shutting");                 // screen collapses to a line, then a dot
    await wait(520);
    desk.classList.add("closing");
    desk.classList.remove("on");                    // lid falls shut
    await wait(1450);
    closeDesk();
    shutting = false;
    desk.classList.remove("shutting", "closing");
  }

  function openApp(folder) {
    onBack = onResize = null;
    winContent.className = "win-content";
    winContent.replaceChildren();
    winTitle.textContent = `${folder.label} — jamieruane.ie`;
    taskApp.textContent = folder.label;
    current = folder;
    win.hidden = false;
    desk.classList.add("zoomed");
    folder.render(winContent);
    layout();
    winBody.scrollTop = 0;
    $(".win-btn", win).focus({ preventScroll: true });
  }
  function closeApp(refocus = true) {
    const was = current;
    current = null; onBack = onResize = null;
    win.hidden = true; taskApp.textContent = "";
    desk.classList.remove("zoomed");
    winContent.replaceChildren();
    layout();
    if (refocus && was) $(`.desk-icon[data-app="${FOLDERS.indexOf(was)}"]`, desk)?.focus({ preventScroll: true });
  }

  /* Icons, taskbar and window buttons */
  desk.addEventListener("click", e => {
    if (shutting) return;
    const icon = e.target.closest(".desk-icon");
    if (icon) return openApp(FOLDERS[+icon.dataset.app]);
    if (e.target.closest("[data-desk-exit]")) return shutDown();
    if (e.target.closest("[data-win-close]")) return closeApp();
  });
  // Esc steps back: photo → window → desktop → shut down
  desk.addEventListener("cancel", e => {
    e.preventDefault();
    if (shutting) return;
    if (!current) return shutDown();
    if (!onBack?.()) closeApp();
  });

  /* ---------------- Music and Chess ---------------- */
  function renderMusic(root) {
    root.classList.add("folder-page");
    root.innerHTML = `
      <figure class="folder-photo">
        <img src="${IMG}guitar.jpg" alt="Looking down at my blue electric guitar while I play, with my dog sitting in front of me" />
        <figcaption><h3>Music</h3><p>Playing my electric guitar, with the dog as my audience.</p></figcaption>
      </figure>`;
    const img = $("img", root);
    img.addEventListener("error", () => {
      img.replaceWith(Object.assign(document.createElement("div"), {
        className: "photo-missing mono", textContent: "guitar photo coming soon",
      }));
    }, { once: true });
  }

  function renderChess(root) {
    root.classList.add("folder-page");
    root.innerHTML = `
      <figure class="folder-photo">
        <img src="${IMG}chess.jpg" alt="Chess position from black's side: the black rook has just moved from c6 to f6, where the white pawn on g5 can take it. The move is marked !! (brilliant)." />
        <figcaption>
          <h3>Favourite recent move</h3>
          <p>Playing black: <strong class="mono">…Rf6!!</strong> I put my rook on f6, where the pawn on g5 can take it, and the move was rated brilliant.</p>
          <p class="muted-note mono">board shown from my side</p>
        </figcaption>
      </figure>`;
  }

  /* ---------------- Travel: a world map with photo pins ---------------- */
  // Map units: x = longitude + 180, y = 90 − latitude (world.svg is 360 × 150, cut at 60°S)
  const MAP_W = 360, MAP_H = 150;
  const toMap = p => ({ x: p.lon + 180, y: 90 - p.lat });
  const VIEWS = {
    places: { x0: 165, x1: 275, y0: 26, y1: 86 },    // Ireland to India
    europe: { x0: 168, x1: 206, y0: 32, y1: 60 },
    world:  { x0: 0, x1: MAP_W, y0: 0, y1: MAP_H },
  };
  let worldSvg = null;                               // fetched once, then reused

  function renderTravel(root) {
    root.classList.add("travel");
    root.innerHTML = `
      <div class="map" role="application" aria-label="World map with my travel photos. Hover or focus a photo to preview it, press it to open it.">
        <div class="map-land" aria-hidden="true"></div>
        <svg class="map-lines" aria-hidden="true"></svg>
        <div class="map-pins"></div>
        <figure class="map-pop" aria-hidden="true" hidden><img alt="" /><figcaption></figcaption></figure>
        <div class="map-tools">
          <button class="win-btn" data-view="places">My trips</button>
          <button class="win-btn" data-view="europe">Europe</button>
          <button class="win-btn" data-view="world">World</button>
          <button class="win-btn" data-zoom="1.6" aria-label="Zoom in">+</button>
          <button class="win-btn" data-zoom="0.625" aria-label="Zoom out">−</button>
        </div>
        <p class="map-hint mono">${PLACES.length} places · scroll to zoom · drag to move</p>
        <div class="map-full" hidden>
          <figure><img alt="" /><figcaption></figcaption></figure>
          <button class="win-btn full-prev" aria-label="Previous photo">←</button>
          <button class="win-btn full-next" aria-label="Next photo">→</button>
          <button class="win-btn full-close" aria-label="Close photo">✕</button>
        </div>
      </div>`;
    const map = $(".map", root), land = $(".map-land", root), lines = $(".map-lines", root);
    const pinsEl = $(".map-pins", root), pop = $(".map-pop", root), full = $(".map-full", root);
    let W = 0, H = 0, k = 1, cx = 0, cy = 0, svg = null, anim = 0, fullIdx = -1;

    // Map land, loaded the first time Travel opens
    const loaded = worldSvg ? Promise.resolve(worldSvg)
      : fetch(`${IMG}world.svg`).then(r => r.text()).then(t => (worldSvg = t));
    loaded.then(t => {
      if (!root.isConnected) return;
      land.innerHTML = t;
      svg = $("svg", land);
      svg.setAttribute("preserveAspectRatio", "none");
      $$("title", svg).forEach(n => n.remove());
      draw();
    }).catch(() => { land.innerHTML = `<p class="mono map-error">map couldn't load</p>`; });

    // One pin (a round photo) per place, plus a dot and a leader line on the overlay
    pinsEl.innerHTML = PLACES.map((p, i) => `
      <button class="pin" data-i="${i}" style="background-image:url('${IMG}${p.id}.jpg')"
        aria-label="${p.name}, ${p.country}: ${p.note}"></button>`).join("");
    const pins = $$(".pin", pinsEl);
    const anchors = PLACES.map(toMap);

    function fit(v) {
      const kx = W / (v.x1 - v.x0), ky = H / (v.y1 - v.y0);
      return { k: Math.min(kx, ky) * (v === VIEWS.world ? 1 : 0.92), cx: (v.x0 + v.x1) / 2, cy: (v.y0 + v.y1) / 2 };
    }
    function clamp() {
      const kMin = Math.min(W / MAP_W, H / MAP_H), kMax = W / 5;
      k = Math.min(kMax, Math.max(kMin, k));
      const hw = W / k / 2, hh = H / k / 2;
      cx = hw * 2 >= MAP_W ? MAP_W / 2 : Math.min(MAP_W - hw, Math.max(hw, cx));
      cy = hh * 2 >= MAP_H ? MAP_H / 2 : Math.min(MAP_H - hh, Math.max(hh, cy));
    }
    const screen = a => ({ x: (a.x - cx) * k + W / 2, y: (a.y - cy) * k + H / 2 });

    function draw() {
      if (!W || !H || !root.isConnected) return;    // window closed or not laid out yet
      clamp();
      if (svg) {
        const w = W / k, h = H / k;
        svg.setAttribute("viewBox", `${cx - w / 2} ${cy - h / 2} ${w} ${h}`);
        svg.style.strokeWidth = `${0.9 / k}px`;
      }
      // Pins start just above their dot, then push each other apart so none overlap
      const R = W > 900 ? 24 : 20, LIFT = R + 14;
      const dots = anchors.map(screen);
      const pos = dots.map(d => ({ x: d.x, y: d.y - LIFT }));
      for (let it = 0; it < 120; it++) {
        for (let i = 0; i < pos.length; i++) {
          for (let j = i + 1; j < pos.length; j++) {
            let dx = pos[j].x - pos[i].x, dy = pos[j].y - pos[i].y;
            let d = Math.hypot(dx, dy);
            if (d === 0) { dx = j - i; dy = 0; d = Math.abs(dx); }
            const min = 2 * R + 6;
            if (d < min) {
              const push = (min - d) / 2 / d;
              pos[i].x -= dx * push; pos[i].y -= dy * push;
              pos[j].x += dx * push; pos[j].y += dy * push;
            }
          }
        }
        pos.forEach((p, i) => {             // drift back towards above-the-dot, stay inside the map
          p.x += (dots[i].x - p.x) * 0.04;
          p.y += (dots[i].y - LIFT - p.y) * 0.04;
          p.x = Math.min(W - R - 4, Math.max(R + 4, p.x));
          p.y = Math.min(H - R - 4, Math.max(R + 4, p.y));
        });
      }
      lines.setAttribute("viewBox", `0 0 ${W} ${H}`);
      lines.innerHTML = dots.map((d, i) => {
        const on = d.x > -R && d.x < W + R && d.y > -R && d.y < H + R;
        return on ? `<line x1="${d.x}" y1="${d.y}" x2="${pos[i].x}" y2="${pos[i].y}"/><circle cx="${d.x}" cy="${d.y}" r="3.5"/>` : "";
      }).join("");
      pins.forEach((pin, i) => {
        const d = dots[i];
        const on = d.x > -R && d.x < W + R && d.y > -R && d.y < H + R;
        pin.hidden = !on;
        pin.style.width = pin.style.height = `${2 * R}px`;
        pin.style.translate = `${pos[i].x - R}px ${pos[i].y - R}px`;
      });
      if (!pop.hidden) placePop(pins[+pop.dataset.i]);
    }

    function measure() {
      W = map.clientWidth; H = map.clientHeight;
      draw();
    }
    onResize = measure;

    function goTo(v, animate = !reduceMotion) {
      const to = fit(v);
      cancelAnimationFrame(anim);
      if (!animate) { ({ k, cx, cy } = to); draw(); return; }
      const from = { k, cx, cy }, t0 = performance.now(), dur = 600;
      const step = now => {
        const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 3);
        k = from.k * Math.pow(to.k / from.k, e);           // zoom evenly
        cx = from.cx + (to.cx - from.cx) * e;
        cy = from.cy + (to.cy - from.cy) * e;
        draw();
        if (t < 1) anim = requestAnimationFrame(step);
      };
      anim = requestAnimationFrame(step);
    }
    function zoomAt(f, sx = W / 2, sy = H / 2) {
      cancelAnimationFrame(anim);
      const mx = cx + (sx - W / 2) / k, my = cy + (sy - H / 2) / k;   // keep this point still
      k *= f; clamp();
      cx = mx - (sx - W / 2) / k; cy = my - (sy - H / 2) / k;
      draw();
    }

    /* Hover / focus: a preview of the photo beside its pin */
    function placePop(pin) {
      const i = +pin.dataset.i, p = PLACES[i];
      const box = pin.getBoundingClientRect(), mb = map.getBoundingClientRect();
      const px = box.left - mb.left + box.width / 2, py = box.top - mb.top + box.height / 2;
      const maxH = Math.min(H - 24, 330), maxW = Math.min(W * 0.45, 340);
      let h = Math.min(maxH - 46, maxW / p.ratio), w = h * p.ratio;
      pop.style.width = `${w + 12}px`;                 // + the card's padding
      $("img", pop).style.height = `${h}px`;
      const right = px + box.width / 2 + 12 + w + 12 < W - 8;
      const x = right ? px + box.width / 2 + 12 : px - box.width / 2 - 12 - (w + 12);
      const y = Math.min(H - h - 46 - 8, Math.max(8, py - (h + 46) / 2));
      pop.style.transform = `translate(${Math.max(8, x)}px, ${y}px)`;
    }
    function showPop(pin) {
      const p = PLACES[+pin.dataset.i];
      pop.dataset.i = pin.dataset.i;
      $("img", pop).src = `${IMG}${p.id}.jpg`;
      $("figcaption", pop).innerHTML = `<strong>${p.name}</strong>, ${p.country}<span>${p.note}</span>`;
      pop.hidden = false;
      placePop(pin);
      pins.forEach(x => x.classList.toggle("active", x === pin));
    }
    function hidePop() { pop.hidden = true; pins.forEach(x => x.classList.remove("active")); }

    /* Press: the photo fills the window, with ← → to flick through the others */
    function openFull(i) {
      fullIdx = (i + PLACES.length) % PLACES.length;
      const p = PLACES[fullIdx];
      $("img", full).src = `${IMG}${p.id}.jpg`;
      $("img", full).alt = `${p.name}, ${p.country}: ${p.note}`;
      $("figcaption", full).innerHTML = `<strong>${p.name}</strong>, ${p.country} · ${p.note}`;
      full.hidden = false;
      hidePop();
      $(".full-close", full).focus({ preventScroll: true });
    }
    function closeFull() {
      if (full.hidden) return false;
      full.hidden = true;
      pins[fullIdx]?.focus({ preventScroll: true });
      return true;
    }
    onBack = closeFull;

    pinsEl.addEventListener("pointerover", e => { const pin = e.target.closest(".pin"); if (pin && !dragging) showPop(pin); });
    pinsEl.addEventListener("pointerout", e => { if (e.target.closest(".pin") && !e.relatedTarget?.closest?.(".pin")) hidePop(); });
    pinsEl.addEventListener("focusin", e => { const pin = e.target.closest(".pin"); if (pin) showPop(pin); });
    pinsEl.addEventListener("focusout", hidePop);
    pinsEl.addEventListener("click", e => { const pin = e.target.closest(".pin"); if (pin && !moved) openFull(+pin.dataset.i); });

    $(".map-tools", root).addEventListener("click", e => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.view) goTo(VIEWS[b.dataset.view]);
      else zoomAt(+b.dataset.zoom);
    });
    full.addEventListener("click", e => {
      if (e.target.closest(".full-prev")) openFull(fullIdx - 1);
      else if (e.target.closest(".full-next")) openFull(fullIdx + 1);
      else if (e.target.closest(".full-close") || e.target === full) closeFull();
    });
    full.addEventListener("keydown", e => {
      if (e.key === "ArrowLeft") openFull(fullIdx - 1);
      if (e.key === "ArrowRight") openFull(fullIdx + 1);
    });

    // Scroll to zoom, drag to move
    map.addEventListener("wheel", e => {
      if (!full.hidden) return;
      e.preventDefault();
      const mb = map.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - mb.left, e.clientY - mb.top);
    }, { passive: false });
    let dragging = null, moved = false;
    map.addEventListener("pointerdown", e => {
      if (e.button !== 0 || e.target.closest(".map-tools, .map-full")) return;
      dragging = { x: e.clientX, y: e.clientY, cx, cy };
      moved = false;
    });
    map.addEventListener("pointermove", e => {
      if (!dragging) return;
      const dx = e.clientX - dragging.x, dy = e.clientY - dragging.y;
      if (!moved && Math.hypot(dx, dy) < 4) return;
      if (!moved) {                                     // a real drag: capture the pointer from here on
        moved = true; map.classList.add("dragging"); hidePop(); cancelAnimationFrame(anim);
        map.setPointerCapture(e.pointerId);
      }
      cx = dragging.cx - dx / k; cy = dragging.cy - dy / k;
      draw();
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = null; map.classList.remove("dragging");
      setTimeout(() => { moved = false; });             // let the click after a drag be ignored
    };
    map.addEventListener("pointerup", endDrag);
    map.addEventListener("pointercancel", endDrag);

    // First paint once the window has its size
    requestAnimationFrame(() => {
      W = map.clientWidth; H = map.clientHeight;
      ({ k, cx, cy } = fit(VIEWS.places));
      draw();
    });
  }

  /* Gentle tilt that follows the pointer while on the desktop */
  desk.addEventListener("pointermove", e => {
    if (current || reduceMotion) return;
    tiltY = (e.clientX / innerWidth - 0.5) * 18;
    tiltX = (0.5 - e.clientY / innerHeight) * 8;
    layout();
  });
  addEventListener("resize", () => { if (!desk.open) return; if (matchMedia("(max-width: 759px)").matches) closeDesk(); else layout(); });

  /* Taskbar clock */
  (function tick() {
    $(".task-clock", desk).textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setTimeout(tick, 15000);
  })();

  /* A one-off, gentle nudge towards the laptop button for first-time visitors */
  (function hint() {
    const btn = $(".desk-toggle");
    const KEY = "deskHintSeen";
    if (!btn || store.get(KEY)) return;
    let tip = null, hideTimer = 0;
    const seen = () => { store.set(KEY, "1"); dismiss(); };
    function place() {
      if (!tip) return;
      const r = btn.getBoundingClientRect();
      tip.style.top = `${r.bottom + 12}px`;
      tip.style.right = `${document.documentElement.clientWidth - r.right - 6}px`;
    }
    function dismiss() {
      clearTimeout(hideTimer);
      btn.classList.remove("hinting");
      if (!tip) return;
      const t = tip; tip = null;
      t.classList.add("out");
      setTimeout(() => t.remove(), 300);
      removeEventListener("resize", place);
    }
    function show() {
      // Only on screens big enough for desk mode, and not over an open dialog
      if (store.get(KEY) || desk.open || document.querySelector("dialog[open]") ||
          getComputedStyle(btn).display === "none") return;
      tip = document.createElement("div");
      tip.className = "desk-nudge mono";
      tip.setAttribute("role", "status");
      tip.innerHTML = `<button class="nudge-open">psst, there's a laptop in here <span aria-hidden="true">↑</span></button>
        <button class="nudge-close" aria-label="Dismiss hint">✕</button>`;
      document.body.append(tip);
      place();
      addEventListener("resize", place);
      btn.classList.add("hinting");
      tip.addEventListener("click", e => {
        if (e.target.closest(".nudge-open")) openDesk();
        seen();
      });
      hideTimer = setTimeout(dismiss, 12000);       // fades away on its own; may come back next visit
    }
    btn.addEventListener("click", seen);
    $$("[data-desk-open]").forEach(b => b.addEventListener("click", seen));
    setTimeout(show, 4000);
  })();

  /* Ways in: top-bar button, The Lab tile, command palette, terminal */
  $$("[data-desk-open]").forEach(b => b.addEventListener("click", openDesk));
  COMMANDS.push({ label: "Desk mode: my interests (3D laptop)", hint: "fun", run: openDesk });
  TERM.desk = () => { term.close(); openDesk(); return ""; };
  window.openDesk = openDesk;
})();

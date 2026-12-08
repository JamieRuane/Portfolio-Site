/* =========================================================
   DESK MODE — the portfolio on a 3D laptop
   Loaded after script.js and uses its helpers ($, $$, openProject,
   openPost, openTerminal, toast, CV_FILE, POSTS, reduceMotion).
   Each desktop icon opens a copy of one of the page's sections in a
   window on the laptop's screen, so there is no second copy of the
   content to keep up to date.
   ========================================================= */
(() => {
  const desk = $("#desk");
  if (!desk) return;

  const LAPTOP_W = 720, LAPTOP_H = 460;
  // Where the screen sits inside the lid (lid padding + bezel), and the window's gap inside the screen
  const SCREEN = { left: 15, top: 23, right: 15, bottom: 15 }, GAP = 8, TASKBAR = 30;
  const ICONS = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    case: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 13h18"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    chart: '<path d="M5 20V11M11 20V5M17 20v-6M3 20h18"/>',
    flag: '<path d="M6 21V4M6 4h11l-2 4 2 4H6"/>',
    file: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    term: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  };
  const APPS = [
    { label: "About me",   icon: "user",  section: "about" },
    { label: "Values",     icon: "star",  section: "learn-more" },
    { label: "Talks",      icon: "mic",   section: "learned" },
    { label: "Industry",   icon: "case",  section: "industry" },
    { label: "Beyond",     icon: "heart", section: "beyond" },
    { label: "This year",  icon: "chart", section: "developed" },
    { label: "What's next", icon: "flag", section: "next" },
    { label: "Contact",    icon: "mail",  section: "contact" },
    { label: "CV.pdf",     icon: "file",  run: () => CV_FILE && window.open(CV_FILE, "_blank", "noopener") },
    { label: "Terminal",   icon: "term",  run: () => openTerminal() },
  ];

  const laptop = $(".laptop", desk), win = $(".desk-window", desk);
  const winTitle = $(".win-title", desk), winBody = $(".win-body", desk), winContent = $(".win-content", desk);
  const taskApp = $(".task-app", desk);
  let current = null, zoom = 1, tiltX = 0, tiltY = 0;

  /* Build the icons and the keyboard once */
  $(".desk-icons", desk).innerHTML = APPS.map((a, i) => `
    <li><button class="desk-icon" data-app="${i}">
      <svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[a.icon]}</svg>${a.label}
    </button></li>`).join("");
  const ROWS = [Array(15).fill(2), [...Array(13).fill(2), 4], [3, ...Array(12).fill(2), 3],
                [4, ...Array(11).fill(2), 4], [5, ...Array(10).fill(2), 5], [3, 2, 3, 12, 3, 2, 2, 3]];
  $(".keyboard", desk).innerHTML = ROWS.flat().map(w => `<span style="grid-column:span ${w}"></span>`).join("");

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
    } else {
      const s = Math.min(vw * 0.7 / LAPTOP_W, vh * 0.48 / LAPTOP_H, 1.3);
      laptop.style.transform =
        `translateY(${-vh * 0.17}px) scale(${s}) rotateX(${-24 + tiltX}deg) rotateY(${tiltY}deg)`;
    }
  }

  function openDesk() {
    if (matchMedia("(max-width: 759px)").matches) { toast("desk mode needs a bigger screen"); return; }
    if (desk.open) return;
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
    desk.classList.remove("on", "zoomed");
    current = null; win.hidden = true; taskApp.textContent = "";
    document.documentElement.style.overflow = "";
  });

  function openApp(app) {
    if (app.run) { app.run(); return; }
    const src = document.getElementById(app.section);
    if (!src) return;
    const copy = src.cloneNode(true);
    copy.removeAttribute("id");
    copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
    copy.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
    winContent.replaceChildren(copy);
    winTitle.textContent = `${app.label} — jamieruane.ie`;
    taskApp.textContent = app.label;
    current = app;
    win.hidden = false;
    desk.classList.add("zoomed");
    layout();
    winBody.scrollTop = 0;
    $(".win-btn", win).focus({ preventScroll: true });
  }
  function closeApp(refocus = true) {
    const was = current;
    current = null; win.hidden = true; taskApp.textContent = "";
    desk.classList.remove("zoomed");
    winContent.replaceChildren();
    layout();
    if (refocus && was) $(`.desk-icon[data-app="${APPS.indexOf(was)}"]`, desk)?.focus({ preventScroll: true });
  }

  /* Icons, taskbar and window buttons */
  desk.addEventListener("click", e => {
    const icon = e.target.closest(".desk-icon");
    if (icon) return openApp(APPS[+icon.dataset.app]);
    if (e.target.closest("[data-desk-exit]")) return closeDesk();
    if (e.target.closest("[data-win-close]")) return closeApp();
    if (e.target.closest("[data-win-site]") && current) {
      const id = current.section;
      closeDesk();
      document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    }
  });
  // Esc steps back: window → desktop → normal site
  desk.addEventListener("cancel", e => { if (current) { e.preventDefault(); closeApp(); } });

  /* The copied section is static HTML, so its interactive bits are wired up here */
  const moreLabel = open => open ? `Show fewer <span aria-hidden="true">↑</span>`
                                 : `Read more (${POSTS.length} talks) <span aria-hidden="true">↓</span>`;
  function activate(e) {
    const t = e.target;
    const card = t.closest(".card[data-id]");
    if (card) { openProject(card.dataset.id); return true; }
    const post = t.closest("[data-post]");
    if (post) { openPost(post.dataset.post); return true; }
    return false;
  }
  winContent.addEventListener("click", e => {
    e.stopPropagation();                      // keep the page's own link handler out of it
    if (activate(e)) { e.preventDefault(); return; }
    const t = e.target;
    const more = t.closest(".read-more");
    if (more) {
      const card = more.closest(".collapsible");
      const collapsed = card.classList.toggle("is-collapsed");
      more.setAttribute("aria-expanded", !collapsed);
      more.innerHTML = collapsed ? `Read more <span aria-hidden="true">↓</span>` : `Show less <span aria-hidden="true">↑</span>`;
      return;
    }
    const moreTalks = t.closest(".more-btn");
    if (moreTalks) {
      const posts = $(".posts", winContent);
      const open = posts.classList.toggle("expanded");
      moreTalks.setAttribute("aria-expanded", open);
      moreTalks.innerHTML = moreLabel(open);
      return;
    }
    const chip = t.closest(".chip[data-filter]");
    if (chip) {
      $$(".chip", winContent).forEach(c => c.classList.toggle("active", c === chip));
      const f = chip.dataset.filter;
      $$(".grid:not(.compact) .card", winContent).forEach(c => c.classList.toggle("hidden", f !== "all" && c.dataset.type !== f));
      return;
    }
    const hash = t.closest('a[href^="#"]');
    if (hash) {
      e.preventDefault();
      const app = APPS.find(a => a.section === hash.getAttribute("href").slice(1));
      if (app) openApp(app);
    }
  });
  winContent.addEventListener("keydown", e => {
    if (e.key === "Enter" && activate(e)) e.preventDefault();
  });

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

  /* Ways in: top-bar button, The Lab tile, command palette, terminal */
  $$("[data-desk-open]").forEach(b => b.addEventListener("click", openDesk));
  COMMANDS.push({ label: "Desk mode (3D laptop)", hint: "fun", run: openDesk });
  TERM.desk = () => { term.close(); openDesk(); return ""; };
  window.openDesk = openDesk;
})();

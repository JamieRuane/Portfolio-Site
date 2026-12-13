/* =========================================================
   CONTENT — edit this to make the site yours
   ========================================================= */
// `links` is optional: add { label, url } pairs (live demo, repo…) and they appear in the detail panel.
const PROJECTS = [
  { id: "drift", title: "Drift City", type: "game", label: "Browser game", logo: "logos/driftcity.png",
    blurb: "An endless neon-city arcade racer for desktop and mobile.",
    tags: ["TypeScript", "React 19", "Three.js", "Zustand", "Vite"],
    thumb: "linear-gradient(135deg,#1a0533,#ff2e88,#00e5ff)",
    body: "Weave through traffic, chain near misses and drifts into combos, collect coins and spend them on six distinct cars, upgrades and cosmetics. There are Endless and 90-second Time Trial modes, with touch controls on mobile. Every model, texture, sound effect and music track is generated procedurally at runtime, so the game ships with no external asset files. It's covered by unit tests and a headless gameplay simulation.",
    links: [
      { label: "Play Drift City ↗", url: "https://jamieruane.github.io/Drift-City/" },
    ] },
  { id: "deadzone", title: "Project: Deadzone", type: "game", label: "Browser game",
    blurb: "A city-set action shooter built from scratch in JavaScript.",
    tags: ["JavaScript", "Canvas / WebGL", "Game AI"],
    thumb: "linear-gradient(135deg,#0f2027,#2c5364,#ff3b3b)",
    body: "A browser shooter with its own city builder, enemy AI, weapon system, multiple game modes, HUD, menus, audio and a persistent player profile, all split into hand-written modules with no game engine." },
  { id: "middle", title: "middLE", type: "game", label: "Reddit daily game · hackathon",
    blurb: "A daily Reddit game where being right doesn't matter. Being average does.",
    tags: ["Devvit Web", "TypeScript", "React 19", "Redis", "Hono"],
    thumb: "linear-gradient(135deg,#ff6b35,#f7c548,#6c4ab6)",
    body: "Built for the Reddit Daily Game Hackathon. Each day brings five prompts, like \"Where does blue stop and green begin?\", and you place a pin where you think the crowd will land, scored on distance from the subreddit's median. A scheduled job posts a new game every midnight, Redis stores each round as a histogram so scoring stays fast at any player count, and a seeded warm-up crowd keeps the first players of the day from being scored against nobody. Results share to the comments as spoiler-free emoji grids.",
    learned: "Building for a real platform's rules, limits and deadline. I had to design for an empty game on day one, stop players gaming their own score, and fit the whole UI inside a post on a phone. Shipping fixes daily from playtesting taught me more than planning up front would have.",
    links: [
      { label: "Source ↗", url: "https://github.com/JamieRuane/middLE" },
    ] },
  { id: "studypool", title: "StudyPool", type: "web", label: "Team hackathon · award winner",
    blurb: "Shared notes and catch-up help for ISE students. Won Best UX and design.",
    tags: ["Team project", "UX design", "Hackathon"],
    thumb: "linear-gradient(135deg,#2b2540,#7b61c9,#e9e4f7)",
    body: "Built in a day with my team at the Tines × ISE Innovation Challenge. StudyPool brings students' notes and study material into one collaborative space, and its catch-up flow helps anyone who missed a lecture or needs extra help get back on track quickly. It won Best UX and design, judged by Tines engineers and ISE staff, \"for the thing everyone in the room wanted to try\".",
    learned: "How much a clear, shared design direction speeds up a team under time pressure. We agreed what the experience should feel like first, then built towards it, and that focus on the user is what the judges noticed." },
  { id: "taster", title: "Taster", type: "web", label: "Web app", logo: "logos/taster.png",
    blurb: "Try an Irish college course before you put it on your CAO.",
    tags: ["JavaScript", "HTML", "CSS"],
    thumb: "linear-gradient(135deg,#134e5e,#71b280)",
    body: "Search any Irish undergraduate course and actually try the work: real tasks, a real week and real exam questions. Course content covers areas from engineering and architecture to arts, business and pharmacy, so students can test-drive a course before committing to it." },
  { id: "codequest", title: "Code Quest", type: "web", label: "Learning platform", logo: "logos/codequest.png",
    blurb: "Duolingo-style courses that teach nine programming languages by doing.",
    tags: ["Node.js", "Firebase", "Firestore", "sql.js"],
    thumb: "linear-gradient(135deg,#3a1c71,#d76d77,#ffaf7b)",
    body: "C, Python, C++, C#, JavaScript, Java, Go, Rust and SQL under one account. Each course has a lesson path, quizzes, a practice deck built from your own mistakes, bookmarks, a glossary and a playground that runs real code. XP, streaks, achievements and a leaderboard are shared across languages, and every exercise is automatically verified against the real compiler or interpreter. It grew out of separate C Quest, Python Quest and C++/C# Quest sites.",
    links: [
      { label: "Try Code Quest ↗", url: "https://jamieruane.github.io/C-Quest-Site/" },
    ] },
  { id: "systemfetch", title: "System Fetch", type: "tool", label: "Team project · Java",
    blurb: "A Java tool that reports a Linux machine's hardware straight from the system.",
    tags: ["Java", "Linux", "Team project", "Code review"],
    thumb: "linear-gradient(135deg,#141e30,#243b55,#4ca1af)",
    body: "Built as a team in ISE. System Fetch reads Linux system interfaces to report the machine's CPU, memory, PCI devices and USB devices.",
    learned: "A shared codebase needs different skills from solo coding. Small pull requests and honest code review kept us from breaking each other's work, and I now use branches and pull requests on my solo projects too. Next time I want to take on more of the planning and task-splitting." },
];

const ROTATING_WORDS = ["games", "learning tools", "dev tools", "web apps"];
const EMAIL = "26445751@studentmail.ul.ie";
const LINKEDIN = "https://www.linkedin.com/in/jamie-ruane-98090329a/";
const CV_FILE = "Jamie_Ruane_CV.pdf";  // the CV next to index.html; set to "" to hide the button

// "What I learned from others" blog posts. Newest first. Add a new object to add a post.
// kind: "Lecturer" | "Students" | "Guest speaker" | "Industry event" (any short label works)
const POSTS = [
  { id: "eoin-obrien", date: "2026-11-18", kind: "Lecturer",
    title: "Careers rarely go in a straight line",
    speaker: "Eoin O'Brien, lecturer and former student",
    excerpt: "Hearing from someone who once sat where I'm sitting made the road ahead feel a lot more open, and a lot less fixed.",
    photos: [
      { src: "evidence/eoin-obrien-talk.webp", alt: "Eoin O'Brien presenting beside a slide reading Problems, Pivots, Profits: 10 Years of Starting Things, to a room of students", caption: "Problems, Pivots, Profits: 10 Years of Starting Things" },
    ],
    takeaways: [
      "There are more future possibilities than the obvious job titles suggest.",
      "Hidden networks matter: many opportunities come through people, not job ads.",
      "Things change, so being adaptable is a skill in itself.",
      "Resilience and dedication count, because it won't always be easy.",
    ],
    body: [
      "What stood out most was that Eoin was a past student himself. It made the talk feel less like advice from above and more like a look at where this path can actually lead.",
      "The idea of hidden networks stuck with me. I had been thinking of career progress as applying for roles one at a time, but a lot of it comes from the people you meet, the conversations you have and who remembers you.",
      "He was honest that it isn't always easy, and that plans change. Hearing that resilience and adaptability matter as much as technical skill was reassuring, because it means setbacks are part of the process rather than a sign that you're on the wrong track.",
    ],
    surprised: "",   // to fill in: something that surprised you
    challenged: "",  // to fill in: a lesson that challenged your thinking
    next: "Treat events and conversations as part of my career, not extras: go to more of them, follow up with people, and stay open to paths I haven't considered yet." },

  { id: "ciaran-oran", date: "2026-11-18", kind: "Students",
    title: "There's no single best residency, only the best one for you",
    speaker: "Ciaran and Óran, students",
    excerpt: "Two students who have been through it explained why the right residency depends on what you want to get out of it.",
    takeaways: [
      "Industry knowledge matters: knowing the companies and what they do helps you choose well.",
      "Find the residency that's best for you, not the one that looks best on paper.",
      "Different residencies suit different aims, whether that's skills, a type of work or a future job.",
    ],
    body: [
      "Hearing from students only a little ahead of me made this talk very practical. They had made the same decisions I'm about to make, so their advice was specific and recent.",
      "The main lesson was that there isn't one ranking of residencies. A placement that's perfect for someone who wants to work at a big company might be wrong for someone who wants to try a startup, learn a particular stack or explore a different area.",
      "That changed how I'm thinking about it. Before choosing, I need to know what I actually want to get from a residency, and I need to know the industry well enough to tell which companies can offer that.",
    ],
    surprised: "",   // to fill in: something that surprised you
    challenged: "",  // to fill in: a lesson that challenged your thinking
    next: "Write down what I want from a residency, research the companies properly, and talk to students who have worked there before I rank my choices." },

  { id: "birgit-penzenstadler", date: "2026-11-18", kind: "Guest speaker",
    title: "Building a career around what you care about",
    speaker: "Birgit Penzenstadler, guest speaker",
    excerpt: "A talk about sustainability, following your passion, and how a varied career can be a strength.",
    photos: [
      { src: "evidence/birgit-penzenstadler-talk.webp", alt: "Birgit Penzenstadler speaking in front of a slide titled Africa: Nigeria and South Africa, showing photos from her work there", caption: "Birgit on her work in Nigeria and South Africa" },
    ],
    takeaways: [
      "Sustainability is something software people can and should think about.",
      "Doing what you're passionate about makes the work more meaningful and easier to keep going with.",
      "A varied career isn't a lack of direction: different experiences build on each other.",
    ],
    body: [
      "Birgit's talk connected software with sustainability, which isn't something I had thought about much when building projects. It made me realise that the choices we make as developers have effects beyond the code itself.",
      "She also spoke about doing what you're passionate about. Her varied career showed that you don't have to pick one narrow lane early on, and that moving between areas can give you a broader view.",
      "That was encouraging for me, because my own projects already range from games to learning platforms to developer tools. Seeing that variety as a strength rather than a lack of focus was a useful shift in perspective.",
    ],
    surprised: "",   // to fill in: something that surprised you
    challenged: "",  // to fill in: a lesson that challenged your thinking
    next: "Keep following the projects I'm genuinely excited about, and start asking how what I build could be more sustainable." },

  { id: "msc-west", date: "2026-11-25", kind: "Industry conference",
    title: "AI on the factory floor is about people first",
    speaker: "Manufacturing & Supply Chain West Conference & Exhibition, UL Sport Arena",
    excerpt: "A day of talks and panels on AI, automation and continuous improvement, and a look at how much software sits behind Irish manufacturing.",
    photos: [
      { src: "evidence/msc-west-panel.jpg", alt: "Four panellists seated on a stage branded Lean Productivity and Continuous Improvement, with an audience in front", caption: "Panel: Beyond Cost-Cutting, Building a Culture of Continuous Improvement" },
      { src: "evidence/msc-west-ai-stage.jpg", alt: "A speaker presenting on the Digital Transformation and AI stage, seen past the AV desk", caption: "The Digital Transformation & AI stage" },
      { src: "evidence/msc-west-badge.jpg", alt: "Jamie holding a delegate badge for the Manufacturing and Supply Chain West conference", caption: "Delegate at MSC West, UL Sport Arena · 25 November 2026" },
    ],
    takeaways: [
      "AI and automation in manufacturing are practical now: the focus is on solving specific problems on the floor, not on hype.",
      "Continuous improvement is a culture, not a cost-cutting exercise. Technology only helps if the people using it trust it.",
      "Good data comes first. You can't automate or improve a process you aren't measuring.",
      "Industry needs software people who understand the operations they're building for.",
    ],
    body: [
      "I attended as an ISE delegate, moving between four stages: Digital Transformation & AI, Automation & Robotics, Lean Productivity & Continuous Improvement, and Precision Engineering & 3D Printing.",
      "The panel that stayed with me was \"Beyond Cost-Cutting: Building a Culture of Continuous Improvement\". The panellists kept coming back to people: improvement sticks when the team on the floor owns it, and fails when it's imposed from above as a way to cut costs.",
      "Walking the exhibition, I saw how much of modern manufacturing now runs on software: sensors, data platforms, automation and AI tools. It's a whole area of software engineering I hadn't really considered.",
    ],
    surprised: "How much software and data work there is in manufacturing. I'd mostly pictured software careers inside tech companies, but nearly every exhibitor was solving problems with software, data or automation.",
    challenged: "I went in thinking of AI as the headline. The speakers treated it as one tool among many, and said the hard part is changing how people work. A tool nobody trusts doesn't get used, however clever it is.",
    next: "Add industrial and manufacturing tech companies to my residency research, and for Ampel, start every client project by understanding the process and the people before automating anything." },

  { id: "dawid-mark-yasmin", date: "2026-11-25", kind: "Students",
    title: "What residency is actually like",
    speaker: "Dawid, Mark and Yasmin, ISE students",
    excerpt: "Three students who have been through residency talked honestly about the skills it takes, the interviews, and the mistakes to avoid.",
    photos: [
      { src: "evidence/ise-insights-talk.webp", alt: "Three students presenting ISE Insights slides on two screens to a full classroom of ISE students", caption: "ISE Insights: Dawid, Mark and Yasmin presenting" },
      { src: "evidence/residency-talk-notes.jpg", alt: "Handwritten notes listing required skills, preparing for technical interviews, front-end and back-end roles, the actual work on residency, mistakes not to make, and making the correct decision", caption: "My notes from the talk" },
    ],
    takeaways: [
      "Know the skills each residency needs, and build them before you apply.",
      "Technical interviews take real preparation, not just coursework.",
      "Different residencies offer very different roles, from front-end to back-end, so the role matters as much as the company.",
      "Learn from the mistakes other students made so you don't repeat them.",
    ],
    body: [
      "Dawid, Mark and Yasmin talked us through residency from the student side: what partners look for, how they prepared for interviews, and what their days were actually like once they started.",
      "The part I valued most was the honesty about the actual work. Hearing what a student really does day to day on residency, rather than what a job description says, made it much easier to picture myself there.",
      "They also split residencies by role. Some placements are mostly front-end, others mostly back-end, and the same company can offer very different experiences. That matters to me, because I want to work on back-end and cloud systems.",
    ],
    surprised: "How much the day-to-day work varies between residencies. I'd assumed most placements would be similar, but the role you're given shapes what you learn far more than the company's name.",
    challenged: "I had been treating technical interviews as something I'd handle when they came. Their advice made it clear that interview preparation is a skill of its own, and that strong projects alone won't get you through.",
    next: "Choose residencies by the role, not just the company, aiming for back-end and cloud work. Start weekly technical interview practice now, and avoid the mistakes they warned about by researching every partner properly before ranking them." },

  { id: "sinead-hilt", date: "2026-11-30", kind: "Industry speaker",
    title: "Interviews are a skill you practise",
    speaker: "Sinead, Hilt",
    excerpt: "Sinead from Hilt on preparing for interviews: practise out loud, show your soft skills, and use the STAR method to tell your story.",
    takeaways: [
      "Interview performance comes from practice. Rehearse answers out loud, not just in your head.",
      "Soft skills matter as much as technical ones: communication, teamwork and how you handle problems.",
      "Use the STAR method (Situation, Task, Action, Result) to give clear, specific answers.",
      "Prepare real examples in advance, so you aren't searching for one under pressure.",
    ],
    body: [
      "Sinead's talk was practical from start to finish. Coming from industry, she explained what interviewers are actually listening for, and it isn't only whether you know the answer.",
      "Her main point was that interviewing is a skill like any other, and it improves with practice. Answers that sound fine in your head often come out rambling the first time you say them, so rehearsing out loud makes a real difference.",
      "She also introduced the STAR method: describe the Situation, the Task you had, the Action you took, and the Result. It turns a vague story into a clear, specific example, and it gives the interviewer what they need to judge you.",
    ],
    surprised: "How much weight employers put on soft skills. I'd expected a technical role to be judged mostly on technical ability, but she made it clear that how you communicate and work with others can decide between two equally skilled candidates.",
    challenged: "I'd assumed good projects would speak for themselves. Sinead showed that they only count if you can explain them well. An impressive project described vaguely lands worse than a simple one explained clearly with STAR.",
    next: "Before residency interviews, write STAR examples from my own experience (council chairperson, Code Quest, the System Fetch team project and the Reddit hackathon), practise them out loud, and do at least two mock interviews." },

  { id: "brian-flynn", date: "2026-12-09", kind: "Industry speaker",
    title: "Smart investing runs on software",
    speaker: "Brian Flynn, founder of Shannonside Capital and former UL student",
    excerpt: "A UL graduate who founded an investment firm and still leads its development team, on smart investing and the part software plays in it.",
    photos: [
      { src: "evidence/brian-flynn-talk.webp", alt: "Brian Flynn presenting to a classroom of ISE students, with slides reading Shannonside Capital ISE guest talk by Brian Flynn, founder, head of investment research, dev team lead", caption: "Shannonside Capital guest talk" },
    ],
    takeaways: [
      "Smart investing is about research and discipline, not guesswork.",
      "Software sits at the centre of modern investment work: data, research tools and automation.",
      "Founders with technical skills can lead both the business and the engineering behind it.",
      "A UL degree can lead well beyond a typical software job.",
    ],
    body: [
      "Brian studied at UL, so like Eoin's talk this was a look at where the same path can lead. He founded Shannonside Capital and is its head of investment research and its dev team lead at the same time.",
      "He spoke about making smart investments, and how much of that now depends on software. Collecting data, researching companies and testing ideas all run on tools that someone has to build and maintain.",
      "It showed me a different side of the industry. Finance is often treated as a separate world from software engineering, but in his firm the two are tightly linked, and the developers are part of how decisions are made.",
    ],
    surprised: "That one person could hold both roles, leading the investment research and the development team. I'd assumed those would be separate jobs held by very different people.",
    challenged: "I'd thought of fintech mainly as banks and payment apps. Brian's talk showed that software is just as important in investment research, which widens the kinds of companies I could work for.",
    next: "Add fintech and investment firms to my residency research, and keep building the business side of my skills alongside the technical side, as I'm already doing with Ampel." },
];

/* =========================================================
   HELPERS
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch {} },
};
const mouse = { x: innerWidth / 2, y: innerHeight / 2, active: false };

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2200);
}
function accent() { return getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(); }

/* =========================================================
   1. PARTICLE FIELD — reacts to cursor, ripples on click
   ========================================================= */
const field = (() => {
  const cvs = $("#field"), ctx = cvs.getContext("2d");
  let W, H, dots = [], mode = "drift", ripples = [];
  const SPACING = 34;

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cvs.width = innerWidth * dpr; H = cvs.height = innerHeight * dpr;
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.scale(dpr, dpr);
    dots = [];
    for (let y = SPACING / 2; y < innerHeight; y += SPACING)
      for (let x = SPACING / 2; x < innerWidth; x += SPACING)
        dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
  }

  function frame(t) {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const col = accent();
    const fg = getComputedStyle(document.body).color;
    for (const d of dots) {
      // gentle idle wave
      const wave = reduceMotion ? 0 : Math.sin(t / 1400 + d.ox * 0.01 + d.oy * 0.013) * 3;
      let tx = d.ox, ty = d.oy + wave;

      const dx = d.x - mouse.x, dy = d.y - mouse.y;
      const dist = Math.hypot(dx, dy), R = 140;
      if (mouse.active && dist < R) {
        const f = (1 - dist / R);
        const dir = mode === "attract" ? -1 : 1;
        tx += (dx / (dist || 1)) * f * 40 * dir;
        ty += (dy / (dist || 1)) * f * 40 * dir;
      }
      for (const r of ripples) {
        const rd = Math.hypot(d.ox - r.x, d.oy - r.y);
        const band = Math.abs(rd - r.r);
        if (band < 40) {
          const push = (1 - band / 40) * 18 * r.life;
          tx += ((d.ox - r.x) / (rd || 1)) * push;
          ty += ((d.oy - r.y) / (rd || 1)) * push;
        }
      }
      d.vx += (tx - d.x) * 0.12; d.vy += (ty - d.y) * 0.12;
      d.vx *= 0.72; d.vy *= 0.72;
      d.x += d.vx; d.y += d.vy;

      const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
      const hot = Math.min(disp / 20, 1);
      ctx.globalAlpha = 0.18 + hot * 0.8;
      ctx.fillStyle = hot > 0.15 ? col : fg;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.2 + hot * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ripples = ripples.filter(r => (r.r += 9, r.life *= 0.965, r.life > 0.05));
    requestAnimationFrame(frame);
  }

  addEventListener("resize", resize);
  addEventListener("pointerdown", e => {
    if (e.target.closest("dialog, a, button, input")) return;
    ripples.push({ x: e.clientX, y: e.clientY, r: 0, life: 1 });
  });
  resize();
  requestAnimationFrame(frame);

  return {
    toggleMode() { mode = mode === "drift" ? "attract" : "drift"; return mode; },
  };
})();

addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.active = true; });
document.addEventListener("pointerleave", () => (mouse.active = false));

/* =========================================================
   2. CUSTOM CURSOR + MAGNETIC ELEMENTS
   ========================================================= */
if (finePointer && !reduceMotion) {
  const cur = $(".cursor"), label = $(".cursor-label");
  let cx = mouse.x, cy = mouse.y;
  (function loop() {
    cx += (mouse.x - cx) * 0.22; cy += (mouse.y - cy) * 0.22;
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();
  document.addEventListener("pointerover", e => {
    const el = e.target.closest("[data-cursor]");
    cur.classList.toggle("big", !!el);
    label.textContent = el ? el.dataset.cursor : "";
  });

  document.addEventListener("pointermove", e => {
    $$("[data-magnetic]").forEach(el => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2), my = e.clientY - (r.top + r.height / 2);
      const near = Math.abs(mx) < r.width / 2 + 30 && Math.abs(my) < r.height / 2 + 30;
      el.style.transform = near ? `translate(${mx * 0.25}px, ${my * 0.35}px)` : "";
    });
  });
} else {
  $(".cursor").remove();
}

/* =========================================================
   3. HERO — text scramble, word rotator, live clock
   ========================================================= */
function scramble(el) {
  const target = el.dataset.text, chars = "!<>-_\\/[]{}—=+*^?#01";
  let frame = 0;
  const total = target.length * 2 + 10;
  (function tick() {
    el.textContent = target.split("").map((c, i) =>
      c === " " ? " " : frame > i * 2 + 6 ? c : chars[(Math.random() * chars.length) | 0]
    ).join("");
    if (++frame <= total) requestAnimationFrame(tick);
  })();
}
if (!reduceMotion) $$(".scramble").forEach((el, i) => setTimeout(() => scramble(el), i * 250));
$$(".scramble").forEach(el => el.addEventListener("pointerenter", () => scramble(el)));

(() => {
  const el = $(".rotator"); let i = 0;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % ROTATING_WORDS.length;
      el.textContent = ROTATING_WORDS[i];
      el.classList.remove("out"); el.classList.add("in");
      void el.offsetWidth;
      el.classList.remove("in");
    }, 450);
  }, 2600);
})();

(function clock() {
  $("#clock").textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  setTimeout(clock, 15000);
})();
$("#year").textContent = new Date().getFullYear();

/* =========================================================
   4. WORK — render cards, filter, 3D tilt, detail drawer
   ========================================================= */
// Main work (sites and tools) goes in #project-grid; games get their own, smaller #games-grid.
const renderCards = list => list.map((p, i) => `
  <article class="card reveal" data-type="${p.type}" data-id="${p.id}" data-cursor="open" tabindex="0">
    <div class="thumb" style="--thumb:${p.thumb}"></div>
    ${p.logo ? `<img class="logo" src="${p.logo}" alt="${p.title} logo" loading="lazy" />` : ""}
    <span class="idx">${String(i + 1).padStart(2, "0")} / ${p.label}</span>
    <div class="meta">
      <h3>${p.title}</h3>
      <p>${p.blurb}</p>
      <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    </div>
  </article>`).join("");
$("#project-grid").innerHTML = renderCards(PROJECTS.filter(p => p.type !== "game"));
$("#games-grid").innerHTML = renderCards(PROJECTS.filter(p => p.type === "game"));

$$("#developed .chip").forEach(chip => chip.addEventListener("click", () => {
  $$("#developed .chip").forEach(c => c.classList.toggle("active", c === chip));
  const f = chip.dataset.filter;
  $$("#project-grid .card").forEach(card => card.classList.toggle("hidden", f !== "all" && card.dataset.type !== f));
}));

$$(".card").forEach(card => {
  card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.setProperty("--mx", `${px * 100}%`);
    card.style.setProperty("--my", `${py * 100}%`);
    if (!reduceMotion) card.style.transform = `rotateY(${(px - 0.5) * 12}deg) rotateX(${(0.5 - py) * 12}deg)`;
  });
  card.addEventListener("pointerleave", () => (card.style.transform = ""));
  const open = () => openProject(card.dataset.id);
  card.addEventListener("click", open);
  card.addEventListener("keydown", e => e.key === "Enter" && open());
});

function openProject(id) {
  const p = PROJECTS.find(x => x.id === id);
  if (!p) return;
  $("#project-drawer .drawer-body").innerHTML = `
    <div class="hero-img" style="--thumb:${p.thumb}">${p.logo ? `<img class="logo" src="${p.logo}" alt="${p.title} logo" />` : ""}</div>
    ${projectHTML(p)}`;
  $("#project-drawer").showModal();
  $("#project-drawer").scrollTop = 0;
}
function projectHTML(p) {
  return `
    <p class="mono" style="color:var(--muted)">${p.label}</p>
    <h2>${p.title}</h2>
    <p>${p.blurb}</p>
    <p style="color:var(--muted)">${p.body.replace(/`([^`]+)`/g, "<code>$1</code>")}</p>
    <div class="tags drawer-tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
    ${p.links ? `<div class="hero-cta" style="margin-top:28px">${p.links.map((l, i) =>
      `<a class="btn ${i ? "ghost" : ""}" href="${l.url}" target="_blank" rel="noopener">${l.label}</a>`).join("")}</div>` : ""}
    ${p.learned ? `<h4 class="drawer-h">What it taught me</h4><p>${p.learned}</p>` : ""}`;
}


/* =========================================================
   4b. WHAT I LEARNED FROM OTHERS — blog cards + full post in the drawer
   ========================================================= */
const fmtDate = d => new Date(d + "T12:00:00").toLocaleDateString("en-IE", { day: "numeric", month: "short", year: "numeric" });
const readMins = p => Math.max(1, Math.round([p.excerpt, ...p.body, ...p.takeaways, p.next].join(" ").split(/\s+/).length / 200));

// Only the first POSTS_SHOWN talks show until "Read more" is pressed.
const POSTS_SHOWN = 2;
$("#posts").innerHTML = POSTS.map((p, i) => `
  <article class="post reveal${i >= POSTS_SHOWN ? " is-extra" : ""}" data-post="${p.id}" data-cursor="read" tabindex="0">
    <div class="post-meta mono"><span class="post-kind">${p.kind}</span><span>${fmtDate(p.date)}</span><span>${readMins(p)} min read</span></div>
    <h3>${p.title}</h3>
    <p class="speaker">${p.speaker}</p>
    <p class="excerpt">${p.excerpt}</p>
    <span class="read mono">Read reflection <span>→</span></span>
  </article>`).join("")
  // The brief needs at least four talks or events: show placeholder cards until there are four.
  + Array.from({ length: Math.max(0, 4 - POSTS.length) }, (_, i) => `
  <article class="post post-placeholder reveal" aria-label="Placeholder for talk ${POSTS.length + i + 1}">
    <div class="post-meta mono"><span class="post-kind">to fill in</span></div>
    <h3>Talk ${POSTS.length + i + 1}</h3>
    <p class="excerpt">Add your notes from another guest speaker, industry talk or employer event here.</p>
  </article>`).join("");
$("#post-count").textContent = `· ${POSTS.length} of 4+ reflections`;

$$(".post:not(.post-placeholder)").forEach(el => {
  el.addEventListener("pointermove", e => {
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
  });
  const open = () => openPost(el.dataset.post);
  el.addEventListener("click", open);
  el.addEventListener("keydown", e => e.key === "Enter" && open());
});

/* "Read more (N talks)": reveal the rest of the talks */
if (POSTS.length > POSTS_SHOWN) {
  const posts = $("#posts");
  const btn = document.createElement("button");
  btn.className = "btn ghost small more-btn";
  btn.setAttribute("aria-controls", "posts");
  const label = () => {
    const open = posts.classList.contains("expanded");
    btn.setAttribute("aria-expanded", open);
    btn.innerHTML = open ? `Show fewer <span aria-hidden="true">↑</span>`
                         : `Read more (${POSTS.length} talks) <span aria-hidden="true">↓</span>`;
  };
  btn.addEventListener("click", () => {
    const opening = !posts.classList.contains("expanded");
    posts.classList.toggle("expanded", opening);
    label();
    if (opening) $(".post.is-extra", posts)?.focus({ preventScroll: true });
    else posts.closest("section").scrollIntoView({ behavior: "smooth" });
  });
  label();
  posts.after(btn);
}

/* Compact cards: Beyond the classroom and My values show the photo, title and
   key line; "Read more" reveals the full reflection (.activity-points). */
$$("#beyond .activity, #learn-more .value-card").forEach((card, i) => {
  const more = $(".activity-points", card);
  if (!more) return;
  more.id ||= `card-more-${i}`;
  card.classList.add("collapsible", "is-collapsed");
  const btn = document.createElement("button");
  btn.className = "read-more mono";
  btn.setAttribute("aria-controls", more.id);
  const label = () => {
    const collapsed = card.classList.contains("is-collapsed");
    btn.setAttribute("aria-expanded", !collapsed);
    btn.innerHTML = collapsed ? `Read more <span aria-hidden="true">↓</span>`
                              : `Show less <span aria-hidden="true">↑</span>`;
  };
  btn.addEventListener("click", () => { card.classList.toggle("is-collapsed"); label(); });
  label();
  more.after(btn);
});

/* Links elsewhere on the page that open a talk write-up: <a data-post="id"> */
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-post]");
  if (a) { e.preventDefault(); openPost(a.dataset.post); }
});

function openPost(id) {
  const p = POSTS.find(x => x.id === id);
  if (!p) return;
  $("#project-drawer .drawer-body").innerHTML = postHTML(p);
  $("#project-drawer").showModal();
  $("#project-drawer").scrollTop = 0;
}
function postHTML(p) {
  return `
    <article class="post-full">
      <div class="post-meta mono"><span class="post-kind">${p.kind}</span><span>${fmtDate(p.date)}</span><span>${readMins(p)} min read</span></div>
      <h2>${p.title}</h2>
      <p class="speaker">${p.speaker}</p>
      ${p.body.map(par => `<p>${par}</p>`).join("")}
      ${(p.photos || []).map(ph => `<figure class="evidence post-photo"><img src="${ph.src}" alt="${ph.alt}" loading="lazy" /><figcaption class="mono">${ph.caption}</figcaption></figure>`).join("")}
      <h4>Key messages</h4>
      <ul class="takeaways">${p.takeaways.map(t => `<li>${t}</li>`).join("")}</ul>
      ${p.surprised ? `<h4>Something that surprised me</h4><p>${p.surprised}</p>` : ""}
      ${p.challenged ? `<h4>A lesson that challenged my thinking</h4><p>${p.challenged}</p>` : ""}
      <div class="next"><h4 style="margin-top:0">How this may influence my career decisions</h4><p>${p.next}</p></div>
    </article>`;
}

/* PDF / print copy: the full talk reflections and project write-ups only open in
   pop-ups on screen, so they are also written into the page, shown only in print. */
$("#posts").insertAdjacentHTML("afterend",
  `<div class="print-only print-posts">${POSTS.map(postHTML).join("")}</div>`);
$("#games-grid").insertAdjacentHTML("afterend",
  `<div class="print-only print-projects"><h3 class="sub-head">Projects and games</h3>${PROJECTS.map(p => `<article class="print-project">${projectHTML(p)}</article>`).join("")}</div>`);

/* Close any dialog via [data-close] or backdrop click */
$$("dialog").forEach(d => {
  d.addEventListener("click", e => {
    if (e.target === d || e.target.closest("[data-close]")) d.close();
  });
});

/* Phone / small-screen menu: close it when a section link is chosen */
const menu = $("#menu");
$("#open-menu").addEventListener("click", () => menu.showModal());
$$("#menu a").forEach(a => a.addEventListener("click", () => menu.close()));

/* "Download CV" button: shown only when CV_FILE is set (see the top of this file) */
if (CV_FILE) { $("#cv-link").href = CV_FILE; $("#cv-link").hidden = false; }

/* =========================================================
   5. SCROLL — reveal, progress bar, active section index
   ========================================================= */
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
}), { threshold: 0.15 });
$$(".reveal").forEach(el => io.observe(el));

const sections = $$("main section");
const sectionIO = new IntersectionObserver(entries => entries.forEach(en => {
  if (!en.isIntersecting) return;
  const id = en.target.id;
  $$(".section-index li").forEach(li => li.classList.toggle("active", li.dataset.target === id));
  $$(".nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
}), { threshold: 0.4 });
sections.forEach(s => sectionIO.observe(s));
$$(".section-index li").forEach(li => li.addEventListener("click", () =>
  document.getElementById(li.dataset.target).scrollIntoView()));

addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $(".progress span").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
}, { passive: true });

/* =========================================================
   6. THEME + ACCENT
   ========================================================= */
const root = document.documentElement;
const ACCENTS = ["#c6ff3d", "#ff5c39", "#7a5cff", "#00e0c6", "#ffcc00", "#ff4fa3"];
function setTheme(t) { root.dataset.theme = t; store.set("theme", t); }
function setAccent(c) { root.style.setProperty("--accent", c); store.set("accent", c); }
setTheme(store.get("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
if (store.get("accent")) setAccent(store.get("accent"));

$("#theme-toggle").addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));
function shuffleAccent() {
  const cur = accent();
  const next = ACCENTS.filter(c => c !== cur)[(Math.random() * (ACCENTS.length - 1)) | 0];
  setAccent(next); toast(`accent → ${next}`);
}

/* =========================================================
   7. LAB
   ========================================================= */
$$("[data-lab]").forEach(b => b.addEventListener("click", () => {
  if (b.dataset.lab === "gravity") toast(`particles: ${field.toggleMode()}`);
  if (b.dataset.lab === "accent") shuffleAccent();
}));

/* =========================================================
   8. COMMAND PALETTE (Ctrl/Cmd + K)
   ========================================================= */
const COMMANDS = [
  ...["home", "about", "learn-more", "learned", "industry", "beyond", "developed", "next", "declarations", "contact", "lab"].map(s => ({
    label: `Go to ${s}`, hint: "nav", run: () => document.getElementById(s).scrollIntoView() })),
  ...PROJECTS.map(p => ({ label: `Open ${p.title}`, hint: "project", run: () => openProject(p.id) })),
  { label: "Toggle theme", hint: "ui", run: () => $("#theme-toggle").click() },
  { label: "Shuffle accent colour", hint: "ui", run: shuffleAccent },
  { label: "Toggle particle gravity", hint: "lab", run: () => toast(`particles: ${field.toggleMode()}`) },
  { label: "Open terminal", hint: "fun", run: openTerminal },
  ...POSTS.map(p => ({ label: `Read: ${p.title}`, hint: "talk", run: () => openPost(p.id) })),
  { label: "Open LinkedIn", hint: "contact", run: () => window.open(LINKEDIN, "_blank", "noopener") },
  ...(CV_FILE ? [{ label: "Open CV", hint: "contact", run: () => window.open(CV_FILE, "_blank", "noopener") }] : []),
  { label: "Copy email", hint: "contact", run: () => navigator.clipboard?.writeText(EMAIL).then(() => toast("email copied")) },
];
const palette = $("#palette"), pInput = $("#palette-input"), pList = $("#palette-list");
let pSel = 0, pMatches = COMMANDS;

function renderPalette() {
  const q = pInput.value.toLowerCase().trim();
  pMatches = COMMANDS.filter(c => c.label.toLowerCase().includes(q));
  pSel = Math.min(pSel, Math.max(pMatches.length - 1, 0));
  pList.innerHTML = pMatches.map((c, i) =>
    `<li role="option" class="${i === pSel ? "sel" : ""}" data-i="${i}">${c.label}<small>${c.hint}</small></li>`
  ).join("") || `<li>No results</li>`;
}
function openPalette() { pInput.value = ""; pSel = 0; renderPalette(); palette.showModal(); pInput.focus(); }
function runSelected(i = pSel) { const c = pMatches[i]; if (!c) return; palette.close(); c.run(); }

pInput.addEventListener("input", () => { pSel = 0; renderPalette(); });
pInput.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { pSel = (pSel + 1) % pMatches.length; renderPalette(); e.preventDefault(); }
  if (e.key === "ArrowUp") { pSel = (pSel - 1 + pMatches.length) % pMatches.length; renderPalette(); e.preventDefault(); }
  if (e.key === "Enter") runSelected();
});
pList.addEventListener("click", e => { const li = e.target.closest("li[data-i]"); if (li) runSelected(+li.dataset.i); });
$("#open-palette").addEventListener("click", openPalette);

/* =========================================================
   9. TERMINAL EASTER EGG
   ========================================================= */
const term = $("#terminal"), tOut = $("#term-out"), tIn = $("#term-input");
const TERM = {
  help: () => "commands: <span class='acc'>whoami, projects, open &lt;id&gt;, talks, read &lt;id&gt;, skills, contact, cv, desk, theme, accent, clear, exit</span>",
  whoami: () => "Jamie Ruane — student developer at the University of Limerick.\nI build games, learning platforms and tools developers actually use.",
  projects: () => PROJECTS.map(p => `  <span class='acc'>${p.id.padEnd(10)}</span>${p.title} — ${p.blurb}`).join("\n"),
  talks: () => POSTS.map(p => `  <span class='acc'>${p.id.padEnd(22)}</span>${p.title}`).join("\n"),
  read: id => { const p = POSTS.find(x => x.id === id); if (!p) return `no post "${id}". try 'talks'`; term.close(); openPost(id); return ""; },
  open: id => { const p = PROJECTS.find(x => x.id === id); if (!p) return `no project "${id}". try 'projects'`; term.close(); openProject(id); return ""; },
  skills: () => "languages  TypeScript · JavaScript · Python · C · C++ · C#\nfrontend   React · Three.js · Canvas\nbackend    Node.js · Firebase / Firestore\ntesting    Vitest · node:test · Firebase emulators",
  contact: () => `web:    <span class='acc'>jamieruane.ie</span>\nemail:  <span class='acc'>${EMAIL}</span>\ngithub: <span class='acc'>github.com/JamieRuane</span>\nlinkedin: <span class='acc'>linkedin.com/in/jamie-ruane-98090329a</span>` + (CV_FILE ? `\ncv:     type <span class='acc'>cv</span> to open it` : ""),
  cv: () => { if (!CV_FILE) return "no CV yet"; window.open(CV_FILE, "_blank", "noopener"); return "opening CV…"; },
  theme: () => { $("#theme-toggle").click(); return `theme → ${root.dataset.theme}`; },
  accent: () => { shuffleAccent(); return "accent shuffled"; },
  sudo: () => "nice try.",
  clear: () => { tOut.innerHTML = ""; return ""; },
  exit: () => { term.close(); return ""; },
};
function print(html) { if (html) tOut.insertAdjacentHTML("beforeend", html + "\n"); tOut.scrollTop = tOut.scrollHeight; }
function openTerminal() {
  if (!tOut.innerHTML) print("Welcome. Type <span class='acc'>help</span> to get started.\n");
  term.showModal(); tIn.focus();
}
$("#term-form").addEventListener("submit", e => {
  e.preventDefault();
  const raw = tIn.value.trim(); tIn.value = "";
  if (!raw) return;
  const [cmd, ...args] = raw.split(/\s+/);
  print(`<span class="cmd">❯ ${raw.replace(/</g, "&lt;")}</span>`);
  print(TERM[cmd] ? TERM[cmd](...args) : `command not found: ${cmd.replace(/</g, "&lt;")}`);
});
$("#open-terminal").addEventListener("click", openTerminal);

/* =========================================================
   10. KEYBOARD — Ctrl+K palette, ` terminal, Konami code
   ========================================================= */
const KONAMI = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
let kPos = 0;
addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault(); palette.open ? palette.close() : openPalette(); return;
  }
  const typing = e.target.closest("input, textarea");
  if (!typing && e.key === "`") { e.preventDefault(); openTerminal(); return; }
  if (typing) return;
  kPos = e.key === KONAMI[kPos] ? kPos + 1 : (e.key === KONAMI[0] ? 1 : 0);
  if (kPos === KONAMI.length) {
    kPos = 0;
    document.body.animate(
      [{ filter: "hue-rotate(0deg)" }, { filter: "hue-rotate(360deg)" }],
      { duration: 2000, iterations: 2 });
    toast("🎮 cheat code unlocked");
  }
});

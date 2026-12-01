import { GITHUB, LINKEDIN, SITE, releases, work, workMore, stack, exploring, certs, hackathons, contests, projects, route, achievements } from "./data.js";
import { arrow, trophy, workViz, buildArt, projectViz, emblem, seal } from "./art.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const motion = !!gsap && !!ScrollTrigger && !reduced;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const ext = (href, label, aria) => `<a class="text-link" href="${href}" target="_blank" rel="noopener"${aria ? ` aria-label="${esc(aria)}"` : ""}>${esc(label)}</a>`;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const isLight = () => root.dataset.theme === "light";

if (motion) gsap.registerPlugin(ScrollTrigger, ...(window.ScrambleTextPlugin ? [window.ScrambleTextPlugin] : []));
else root.classList.remove("motion", "is-loading");
if (finePointer && !reduced) root.classList.add("has-cursor");

/* =====================================================================
   Content
   ===================================================================== */

const certTotal = certs.reduce((n, c) => n + c.items.length, 0);
const workTotal = work.length + workMore.length;

$("#tally").innerHTML =
  `So far: <a class="text-link" href="#work">${workTotal} projects at work</a>, ` +
  `<a class="text-link" href="#certs">${certTotal} certifications</a>, ` +
  `<a class="text-link" href="#hackathons">${hackathons.length} hackathon builds</a>, ` +
  `<a class="text-link" href="#contests">${contests.length} contests</a> and ` +
  `<a class="text-link" href="#projects">${projects.length} side projects</a>.`;

// Changelog rows. The oldest entry sits on its own branch.
$("#releases").innerHTML = releases
  .map((r, i) => {
    const last = i === releases.length - 1;
    const refs = [r.current ? '<span class="ref ref-head">HEAD -&gt; main</span>' : "", last ? '<span class="ref ref-branch">nit-trichy</span>' : "", `<span class="ref">tag: v${esc(r.v)}</span>`, r.current ? '<span class="now"><i aria-hidden="true"></i>LIVE</span>' : ""].join("");
    return `<li class="commit${last ? " on-branch" : ""}" data-v="v${esc(r.v)}">
      <i class="node" aria-hidden="true"></i>
      <p class="refs">${refs}</p>
      <h3>${esc(r.title)}</h3>
      <p class="meta">${esc(r.org)}, ${esc(r.year)}</p>
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}
    </li>`;
  })
  .join("");

const title = (w) =>
  [w.from, w.via].filter(Boolean).map((t) => `<span class="from">${esc(t)}</span>${arrow}`).join("") + `<span>${esc(w.to)}</span>`;
$("#bento").innerHTML = work
  .map(
    (w) => `<article class="tile ${w.size}">
      <div class="tile-viz">${workViz(w.viz)}</div>
      <div class="tile-text"><p class="kind">${esc(w.kind)}</p><h3 class="tile-title">${title(w)}</h3>${w.note ? `<p class="tile-note">With ${esc(w.note)}</p>` : ""}</div>
    </article>`
  )
  .join("");
$("#bentoMore").innerHTML = workMore.map((w) => `<li class="tile"><p class="kind">${esc(w.kind)}</p><h3>${esc(w.to)}</h3></li>`).join("");

// Stack: plates are stacked bottom-up, the list reads top-down.
const HUES = [190, 265, 150, 22];
$("#iso").innerHTML = stack
  .map((l, i) => `<div class="plate" data-i="${i}" style="--i:${stack.length - 1 - i};--h:${HUES[i]}"><span>${esc(l.layer)}</span></div>`)
  .reverse()
  .join("");
$("#layers").innerHTML = stack.map((l, i) => `<li data-i="${i}" style="--h:${HUES[i]}"><i></i><b>${esc(l.layer)}</b><span>${l.items.map(esc).join(", ")}</span></li>`).join("");
$("#exploring").innerHTML = `Exploring next: <b>${exploring.map(esc).join("</b>, <b>")}</b>.`;

$("#certLede").textContent = `${certTotal} in total from ${certs.length} companies. Pick one to deal its cards.`;
const mono = (name) => (name === "UnitedHealth Group" ? "UHG" : name === "DataExpert.io" ? "De" : name[0]);
$("#dock").innerHTML = certs
  .map((c, i) => `<button type="button" role="tab" aria-selected="false" data-i="${i}" style="--h:${c.hue}" aria-label="${esc(c.co)}, ${c.items.length} ${c.items.length > 1 ? "certifications" : "certification"}"><span class="mono">${esc(mono(c.co))}</span><span class="lbl">${esc(c.co)}</span></button>`)
  .join("");

$("#hackLede").textContent = `${hackathons.length} so far, each built end to end for a different organiser in a different domain.`;
$("#pile").innerHTML = hackathons
  .map(
    (h, i) => `<article class="slab" style="--c:${h.c};--i:${i}">
      <div class="slab-text">
        <p class="kind">Build ${i + 1} of ${hackathons.length}</p>
        <h3>${esc(h.n)}</h3>
        <p class="for">${esc(h.dom)}, built for <b>${esc(h.org)}</b></p>
        <p class="desc">${esc(h.t)}</p>
        ${ext(GITHUB + h.repo, "Read the source on GitHub", `${h.n} source on GitHub`)}
      </div>
      <div class="slab-art">${buildArt(h.art)}</div>
    </article>`
  )
  .join("");

$("#contestList").innerHTML = contests
  .map(
    (c) => `<li class="contest">
      <span class="wash" aria-hidden="true"></span>
      <div><h3>${esc(c.n)}</h3><p>${esc(c.t)}</p></div>
      <div class="side">${c.award ? seal(c.award) : ""}${c.url ? ext(c.url, c.linkLabel || "View the entry", `${c.n}, view the entry`) : ""}</div>
    </li>`
  )
  .join("");

$("#projectList").innerHTML = projects
  .map(
    (p) => `<article class="win${p.live ? " is-up" : ""}" style="--c:${p.c}">
      <div class="win-bar"><span class="win-dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="win-url"><i aria-hidden="true"></i>${p.live ? esc(new URL(p.live).host) : "github.com/demonjd2026-afk/" + esc(p.repo)}</span></div>
      <div class="win-viz">${projectViz(p.viz)}</div>
      <div class="win-body">
        <h3>${esc(p.n)}</h3>
        <p>${esc(p.t)}</p>
        <p class="tags">${p.tags.map(esc).join(", ")}</p>
        <div class="links">${p.live ? ext(p.live, "Open the live app", `${p.n} live app`) : ""}${ext(GITHUB + p.repo, "Read the source", `${p.n} source on GitHub`)}</div>
      </div>
    </article>`
  )
  .join("");

$("#marquee").innerHTML = "<span>If you have an idea, let's make it happen</span>".repeat(4);

(function tick() {
  try {
    $("#ist").textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());
  } catch (e) {}
  setTimeout(tick, 15000);
})();

/* =====================================================================
   Achievements
   ===================================================================== */

let won = [];
try { won = JSON.parse(localStorage.getItem("jd-achievements") || "[]").filter((id) => achievements.some((a) => a.id === id)); } catch (e) {}
function drawTrophies() {
  const count = `${won.length}/${achievements.length}`;
  $("#trophyCount").textContent = count;
  $("#trayTitle").textContent = `Achievements, ${won.length} of ${achievements.length} found`;
  $("#trophiesHead").textContent = `Achievements, ${won.length} of ${achievements.length} found`;
  $("#tray").innerHTML = achievements.map((a) => `<li class="${won.includes(a.id) ? "is-won" : ""}">${esc(won.includes(a.id) ? a.name : a.hint)}</li>`).join("");
  $("#trophyList").innerHTML = achievements.map((a) => `<li class="${won.includes(a.id) ? "is-won" : ""}"><span>${esc(a.name)}</span><small>${won.includes(a.id) ? "Found" : esc(a.hint)}</small></li>`).join("");
}
function unlock(id) {
  if (won.includes(id)) return;
  const a = achievements.find((x) => x.id === id);
  if (!a) return;
  won.push(id);
  try { localStorage.setItem("jd-achievements", JSON.stringify(won)); } catch (e) {}
  drawTrophies();
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `${trophy}<div><small>Achievement ${won.length} of ${achievements.length}</small><b>${esc(a.name)}</b></div>`;
  $("#toasts").appendChild(t);
  setTimeout(() => t.remove(), 4300);
  const btn = $("#trophyBtn");
  btn.classList.remove("is-new");
  void btn.offsetWidth;
  btn.classList.add("is-new");
}
drawTrophies();
const trophies = $("#trophies");
$("#trophyBtn").addEventListener("click", () => { trophies.showModal(); if (lenis) lenis.stop(); });
trophies.addEventListener("close", () => lenis && lenis.start());
trophies.addEventListener("click", (e) => e.target === trophies && trophies.close());
$("#trophyReset").addEventListener("click", () => { won = []; try { localStorage.removeItem("jd-achievements"); } catch (e) {} drawTrophies(); });

/* =====================================================================
   Scrolling, cursor, small shared behaviours
   ===================================================================== */

let lenis = null;
if (motion && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function goTo(target, opts = {}) {
  const el = typeof target === "string" ? $(target) : target;
  if (target !== 0 && !el) return;
  const y = target === 0 ? 0 : el;
  if (lenis) lenis.scrollTo(y, { offset: el && el.id !== "top" ? -40 : 0, duration: 1.4, ...opts });
  else if (el) el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
}
document.addEventListener("click", (e) => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const el = $(a.getAttribute("href"));
  if (!el) return;
  e.preventDefault();
  stopTour();
  goTo(el);
  history.replaceState(null, "", a.getAttribute("href"));
});

// Top progress line, current section name, and the last achievement.
const sections = $$("main > section");
const where = $("#where");
let current = null;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progress").style.setProperty("--p", max > 0 ? (scrollY / max).toFixed(4) : 0);
  let cur = sections[0];
  for (const s of sections) if (s.getBoundingClientRect().top <= innerHeight * 0.5) cur = s;
  if (cur !== current) {
    current = cur;
    const name = cur.dataset.name;
    if (motion && window.ScrambleTextPlugin) gsap.to(where, { duration: 0.7, scrambleText: { text: name, chars: "upperCase", speed: 0.5 }, overwrite: true });
    else where.textContent = name;
  }
  if (max > 0 && scrollY > max - 40) unlock("end");
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

// A ring follows the pointer and names what can be dragged.
if (root.classList.contains("has-cursor")) {
  const cur = $("#cursor");
  const label = $("span", cur);
  cur.classList.add("is-hidden");
  const xTo = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3.out" });
  const yTo = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3.out" });
  addEventListener("pointermove", (e) => {
    xTo(e.clientX);
    yTo(e.clientY);
    cur.classList.remove("is-hidden");
    const t = e.target.closest ? e.target : null;
    const tagged = t && t.closest("[data-cursor]");
    cur.classList.toggle("is-label", !!tagged);
    cur.classList.toggle("is-link", !tagged && !!(t && t.closest("a,button,[role=tab]")));
    if (tagged) label.textContent = tagged.dataset.cursor;
  }, { passive: true });
  document.addEventListener("pointerleave", () => cur.classList.add("is-hidden"));
  document.addEventListener("pointerenter", () => cur.classList.remove("is-hidden"));
}

// Buttons lean toward the pointer.
if (motion && finePointer)
  $$("[data-magnet]").forEach((el) => {
    const k = +el.dataset.magnet || 0.25;
    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - r.left - r.width / 2) * k);
      yTo((e.clientY - r.top - r.height / 2) * k);
    });
    el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
  });

// Illustrations animate only while their section is on screen.
if ("IntersectionObserver" in window) {
  const live = new IntersectionObserver((list) => list.forEach((en) => en.target.classList.toggle("is-live", en.isIntersecting)), { rootMargin: "10% 0px" });
  $$(".work, .builds-sec, .projects-sec").forEach((s) => live.observe(s));
} else $$(".work, .builds-sec, .projects-sec").forEach((s) => s.classList.add("is-live"));

/* =====================================================================
   1. Hero: opening gates, name, snap, globe
   ===================================================================== */

const nameEl = $("#name");
const chars = [];
$$(".ln", nameEl).forEach((ln) => {
  const text = ln.textContent;
  ln.textContent = "";
  for (const c of text) {
    const s = document.createElement("span");
    s.className = "ch";
    s.textContent = c;
    ln.appendChild(s);
    chars.push(s);
  }
});

let globe = null;
const globeReady = (async () => {
  try {
    const { createGlobe } = await import("./globe.js");
    globe = createGlobe($("#globe"), $("#pins"), route, { still: reduced, onSpin: () => unlock("spin") });
  } catch (e) {
    globe = null;
  }
  if (!globe) return $("#globe").remove();
  globe.setTheme(isLight());
  if (!motion) globe.intro.value = 1;
})();

function heroIn() {
  const rest = [".hero .role", ".hero .actions", ".hero-foot", ".bar"];
  gsap.fromTo(chars, { "--cw": 50, opacity: 0, yPercent: 35 }, { "--cw": 150, opacity: 1, yPercent: 0, duration: 1.5, stagger: 0.05, ease: "expo.out" });
  gsap.fromTo(rest, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1, stagger: 0.09, delay: 0.7, ease: "expo.out", clearProps: "transform", onComplete: nameHover });
  if (globe) gsap.to(globe.intro, { value: 1, duration: 2.6, ease: "power2.out" });
}

// Count up, light the seam, swing the gates open and let the light spill out.
function openGates() {
  if (!motion) return;
  const boot = $("#boot");
  const n = { v: 0 };
  gsap.set(chars, { opacity: 0 });
  gsap.set([".hero .role", ".hero .actions", ".hero-foot", ".bar"], { opacity: 0 });
  gsap
    .timeline({ defaults: { ease: "power3.inOut" } })
    .to(n, { v: 100, duration: 1.2, ease: "power2.inOut", onUpdate: () => ($("#bootNum").textContent = Math.round(n.v)) })
    .to(".seam", { scaleY: 1, duration: 0.5, ease: "power3.out" }, "-=0.4")
    .add(() => { root.classList.add("is-opening"); root.classList.remove("is-loading"); })
    .to(".gate-light", { opacity: 1, duration: 0.3, ease: "none" })
    .to([".boot-num", ".boot-name"], { opacity: 0, duration: 0.3 }, "<")
    .to(".gate-l", { rotateY: 88, duration: 1.7 }, "<0.1")
    .to(".gate-r", { rotateY: -88, duration: 1.7 }, "<")
    .to(".seam", { opacity: 0, duration: 0.5 }, "<")
    .to(".gate-light", { opacity: 0, scale: 1.5, duration: 1.3, ease: "power2.in" }, "<0.55")
    .add(heroIn, "<0.1")
    .to(".gate", { opacity: 0, duration: 0.4 }, "-=0.45")
    .add(() => { root.classList.remove("is-opening"); boot.remove(); });
}

// Letters narrow as the pointer comes close, like the name is being pressed.
function nameHover() {
  if (!motion || !finePointer) return;
  const setters = chars.map((c) => gsap.quickTo(c, "--cw", { duration: 0.5, ease: "power3.out" }));
  let boxes = [];
  const measure = () => (boxes = chars.map((c) => { const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY }; }));
  measure();
  addEventListener("resize", measure);
  const hero = $("#top");
  hero.addEventListener("pointermove", (e) => {
    if (snapping) return;
    const px = e.clientX + scrollX, py = e.clientY + scrollY;
    const reach = innerWidth * 0.2;
    boxes.forEach((b, i) => setters[i](150 - 85 * Math.max(0, 1 - Math.hypot(b.x - px, b.y - py) / reach) ** 1.5));
  });
  hero.addEventListener("pointerleave", () => setters.forEach((s) => s(150)));
}

// The snap: the name blows away as dust, then drifts back.
let snapping = false;
function snap() {
  if (snapping || reduced) return;
  snapping = true;
  unlock("snap");
  const hero = $("#top");
  const hr = hero.getBoundingClientRect();
  const W = Math.ceil(hr.width), H = Math.ceil(hr.height);
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const cv = document.createElement("canvas");
  cv.className = "dust";
  cv.width = W * dpr;
  cv.height = H * dpr;
  hero.appendChild(cv);
  const ctx = cv.getContext("2d");

  // Draw the letters off screen exactly where they sit, then turn their pixels into dust.
  const off = document.createElement("canvas");
  off.width = W;
  off.height = H;
  const o = off.getContext("2d", { willReadFrequently: true });
  const cs = getComputedStyle(nameEl);
  const fs = parseFloat(cs.fontSize);
  o.font = `${cs.fontWeight} ${fs}px Anybody, sans-serif`;
  o.fillStyle = "#fff";
  chars.forEach((c) => {
    const r = c.getBoundingClientRect();
    const t = c.textContent.toUpperCase();
    const m = o.measureText(t);
    if (!m.width) return;
    const asc = m.fontBoundingBoxAscent || fs * 0.9, desc = m.fontBoundingBoxDescent || fs * 0.25;
    o.save();
    o.translate(r.left - hr.left, r.top - hr.top + r.height / 2 + (asc - desc) / 2);
    o.scale(r.width / m.width, 1);
    o.fillText(t, 0, 0);
    o.restore();
  });
  const nr = nameEl.getBoundingClientRect();
  const x0 = Math.max(0, Math.floor(nr.left - hr.left)), y0 = Math.max(0, Math.floor(nr.top - hr.top) - 10);
  const w = Math.min(W - x0, Math.ceil(nr.width) + 4), h = Math.min(H - y0, Math.ceil(nr.height) + 20);
  const px = o.getImageData(x0, y0, w, h).data;
  const step = innerWidth < 900 ? 3 : 4;
  const dust = [];
  for (let y = 0; y < h; y += step)
    for (let x = 0; x < w; x += step)
      if (px[4 * (y * w + x) + 3] > 120) dust.push(x0 + x, y0 + y, Math.random(), Math.random(), x / w);

  const ink = cs.color;
  const sparks = [ink, ink, ink, ink, "#ff5b2e", "#6fe3ff"];
  const OUT = 1.5, HOLD = 0.5, BACK = 1.7;
  const start = performance.now();
  (function frame(now) {
    const t = (now - start) / 1000;
    const back = t >= OUT + HOLD;
    const e = clamp(back ? 1 - (t - OUT - HOLD) / BACK : t / OUT, 0, 1);
    const edge = (e / 0.62) * 108;
    const mask = e <= 0 ? "none" : back
      ? `linear-gradient(90deg,#000 ${(98 - edge).toFixed(1)}%,transparent ${(104 - edge).toFixed(1)}%)`
      : `linear-gradient(90deg,transparent ${(edge - 4).toFixed(1)}%,#000 ${(edge + 2).toFixed(1)}%)`;
    nameEl.style.webkitMaskImage = mask;
    nameEl.style.maskImage = mask;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < dust.length; i += 5) {
      const a = dust[i + 2], b = dust[i + 3];
      const lag = back ? 1 - dust[i + 4] : dust[i + 4];
      const u = (e - 0.6 * lag - 0.07 * a) / 0.36;
      if (u <= 0 || u >= 1) continue;
      const f = u * u * (3 - 2 * u);
      const size = step * (1 - 0.65 * f);
      ctx.globalAlpha = 1 - f;
      ctx.fillStyle = sparks[((i / 5) % sparks.length) | 0];
      ctx.fillRect(dust[i] + f * (40 + 270 * a) + 10 * Math.sin(6 * u + 6 * b) * f, dust[i + 1] - f * (20 + 180 * b) + 8 * Math.sin(9 * u + 9 * a) * f, size, size);
    }
    if (t < OUT + HOLD + BACK) return requestAnimationFrame(frame);
    nameEl.style.webkitMaskImage = nameEl.style.maskImage = "";
    cv.remove();
    snapping = false;
  })(start);
}
nameEl.addEventListener("click", snap);
$("#snapBtn").addEventListener("click", snap);
if (reduced) $("#snapBtn").hidden = true;

/* =====================================================================
   2. About: scrubbed statement and the badge on its lanyard
   ===================================================================== */

if (motion) {
  const st = $("#statement");
  st.innerHTML = st.textContent.split(" ").map((w) => `<span class="wd">${esc(w)}</span>`).join(" ");
  gsap.fromTo($$(".wd", st), { "--o": 0.14 }, { "--o": 1, ease: "none", stagger: 0.12, scrollTrigger: { trigger: st, start: "top 80%", end: "bottom 50%", scrub: 0.4 } });
  $$("main h2:not(.sr)").forEach((h) =>
    gsap.fromTo(h, { "--w": 55 }, { "--w": innerWidth < 700 ? 96 : 122, ease: "none", scrollTrigger: { trigger: h, start: "top 98%", end: "top 38%", scrub: 0.5 } })
  );
}

(function lanyard() {
  const box = $("#lanyard"), badge = $("#badge"), strap = $("#strapPath");
  const REST_Y = 56;
  let W = 0, anchorX = 0, ANCHOR_Y = -260;
  const pos = { x: 0, y: REST_Y }, vel = { x: 0, y: 0 };
  let dragging = false, grab = { x: 0, y: 0 }, travelled = 0, running = false, seen = false, last = 0, idle = 0;

  function measure() {
    W = box.clientWidth;
    anchorX = W / 2;
    ANCHOR_Y = innerWidth < 960 ? -70 : -260; // stacked layout: hang from just above the box
    if (!dragging) pos.x = anchorX;
    draw();
  }
  function draw() {
    const dx = pos.x - anchorX, dy = pos.y - ANCHOR_Y;
    const angle = Math.atan2(dx, dy);
    badge.style.transform = `translate(${(pos.x - anchorX).toFixed(1)}px,${pos.y.toFixed(1)}px) rotate(${(-angle * 57.3 + vel.x * 0.004).toFixed(2)}deg)`;
    const slack = Math.max(0, REST_Y - ANCHOR_Y - Math.hypot(dx, dy));
    strap.setAttribute("d", `M${anchorX} ${ANCHOR_Y} Q${(anchorX + dx * 0.5 + slack * 0.6 * Math.sign(dx || 1)).toFixed(1)} ${(ANCHOR_Y + dy * 0.5 + slack * 0.4).toFixed(1)} ${pos.x.toFixed(1)} ${(pos.y + 12).toFixed(1)}`);
  }
  function frame(now) {
    if (!running) return;
    const dt = Math.min((now - last) / 1000, 0.032);
    last = now;
    if (!dragging) {
      idle += dt;
      const sway = Math.sin(idle * 0.9) * 26;
      vel.x += (-34 * (pos.x - anchorX) + sway - 3.2 * vel.x) * dt;
      vel.y += (-60 * (pos.y - REST_Y) - 7 * vel.y) * dt;
      pos.x += vel.x * dt;
      pos.y += vel.y * dt;
    }
    draw();
    requestAnimationFrame(frame);
  }
  const sync = () => {
    const want = seen && !reduced;
    if (want && !running) { running = true; last = performance.now(); requestAnimationFrame(frame); }
    else if (!want) running = false;
  };

  badge.addEventListener("pointerdown", (e) => {
    dragging = true;
    travelled = 0;
    const r = box.getBoundingClientRect();
    grab = { x: e.clientX - r.left - pos.x, y: e.clientY - r.top - pos.y };
    badge.setPointerCapture(e.pointerId);
  });
  badge.addEventListener("pointermove", (e) => {
    const r = box.getBoundingClientRect();
    if (dragging) {
      const nx = clamp(e.clientX - r.left - grab.x, anchorX - W * 0.75, anchorX + W * 0.75);
      const ny = clamp(e.clientY - r.top - grab.y, REST_Y - 90, REST_Y + 130);
      vel.x = (nx - pos.x) * 60;
      vel.y = (ny - pos.y) * 60;
      travelled += Math.abs(nx - pos.x) + Math.abs(ny - pos.y);
      pos.x = nx;
      pos.y = ny;
      if (reduced) draw();
    } else if (finePointer) {
      // Tilt and move the foil while hovering.
      const b = badge.getBoundingClientRect();
      const u = (e.clientX - b.left) / b.width, v = (e.clientY - b.top) / b.height;
      badge.style.setProperty("--ry", ((u - 0.5) * 22).toFixed(1) + "deg");
      badge.style.setProperty("--rx", ((0.5 - v) * 16).toFixed(1) + "deg");
      badge.style.setProperty("--hx", (u * 100).toFixed(0) + "%");
      badge.style.setProperty("--hy", (v * 100).toFixed(0) + "%");
      badge.style.setProperty("--ho", "0.75");
    }
  });
  const drop = () => {
    if (!dragging) return;
    dragging = false;
    vel.x = clamp(vel.x, -1800, 1800);
    vel.y = clamp(vel.y, -1200, 1200);
    if (travelled > 80) unlock("badge");
    if (reduced) { pos.x = anchorX; pos.y = REST_Y; draw(); }
  };
  badge.addEventListener("pointerup", drop);
  badge.addEventListener("pointercancel", drop);
  badge.addEventListener("pointerleave", () => ["--rx", "--ry", "--ho"].forEach((p) => badge.style.removeProperty(p)));

  addEventListener("resize", measure);
  measure();
  if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { seen = en.isIntersecting; sync(); }).observe(box);
})();

/* =====================================================================
   3. Changelog: draw the commit graph as the page scrolls
   ===================================================================== */

(function graph() {
  const box = $("#graph"), rows = $$(".commit", box), big = $("#bigVer");
  const main = $("#graphMain"), branch = $("#graphBranch");
  main.setAttribute("pathLength", "1");
  branch.setAttribute("pathLength", "1");
  function layout() {
    const b = box.getBoundingClientRect();
    const p = rows.map((r) => { const n = $(".node", r).getBoundingClientRect(); return [n.left + n.width / 2 - b.left, n.top + n.height / 2 - b.top]; });
    const fork = p[p.length - 2], leaf = p[p.length - 1];
    main.setAttribute("d", `M${p[0][0]} ${p[0][1]} L${fork[0]} ${fork[1]}`);
    branch.setAttribute("d", `M${fork[0]} ${fork[1]} C${fork[0]} ${fork[1] + 40}, ${leaf[0]} ${fork[1] + 20}, ${leaf[0]} ${fork[1] + 70} L${leaf[0]} ${leaf[1]}`);
  }
  layout();
  addEventListener("resize", layout);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  const activate = (row) => {
    rows.forEach((r) => r.classList.toggle("is-active", r === row));
    const v = row.dataset.v;
    if (big.dataset.v === v) return;
    big.dataset.v = v;
    if (motion && window.ScrambleTextPlugin) gsap.to(big, { duration: 0.6, scrambleText: { text: v, chars: "0123456789.", speed: 0.6 }, overwrite: true });
    else big.textContent = v;
  };
  if (!motion) return activate(rows[0]);
  gsap.fromTo(main, { "--draw": 1 }, { "--draw": 0, ease: "none", scrollTrigger: { trigger: box, start: "top 70%", end: "bottom 75%", scrub: 0.5 } });
  gsap.fromTo(branch, { "--draw": 1 }, { "--draw": 0, ease: "none", scrollTrigger: { trigger: rows[rows.length - 1], start: "top 85%", end: "top 45%", scrub: 0.5 } });
  rows.forEach((row) => ScrollTrigger.create({ trigger: row, start: "top 58%", end: "bottom 58%", onToggle: (self) => self.isActive && activate(row) }));
  activate(rows[0]);
})();

/* =====================================================================
   4. Work: light follows the pointer across the tiles; pods roll over
   ===================================================================== */

$$(".bento, .bento-more").forEach((grid) =>
  grid.addEventListener("pointermove", (e) =>
    $$(".tile", grid).forEach((t) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", e.clientX - r.left + "px");
      t.style.setProperty("--my", e.clientY - r.top + "px");
    })
  )
);
(function pods() {
  const pods = $$(".pod");
  if (!pods.length) return;
  if (reduced) return pods.forEach((p, i) => p.classList.toggle("is-new", i < 15));
  // A rolling update: one pod at a time moves to the new platform, then the cycle restarts.
  const order = pods.map((_, i) => i).sort(() => Math.random() - 0.5);
  let k = 0, hold = 0;
  setInterval(() => {
    if (!$("#work").classList.contains("is-live")) return;
    if (k < order.length) pods[order[k++]].classList.add("is-new");
    else if (++hold > 9) { pods.forEach((p) => p.classList.remove("is-new")); k = 0; hold = 0; }
  }, 190);
})();

/* =====================================================================
   5. Stack: the layers pull apart
   ===================================================================== */

(function iso() {
  const iso = $("#iso");
  const hot = (i, on) => {
    $$(".plate", iso).forEach((p) => p.classList.toggle("is-hot", on && p.dataset.i === String(i)));
    $$("#layers li").forEach((l) => l.classList.toggle("is-hot", on && l.dataset.i === String(i)));
  };
  $$("#layers li").forEach((li) => {
    li.addEventListener("pointerenter", () => hot(li.dataset.i, true));
    li.addEventListener("pointerleave", () => hot(li.dataset.i, false));
  });
  $$(".plate", iso).forEach((p) => {
    p.addEventListener("pointerenter", () => hot(p.dataset.i, true));
    p.addEventListener("pointerleave", () => hot(p.dataset.i, false));
  });
  if (!motion) return iso.style.setProperty("--gap", "72px");
  gsap.fromTo(iso, { "--gap": "10px" }, { "--gap": innerWidth < 700 ? "64px" : "92px", ease: "none", scrollTrigger: { trigger: "#stack", start: "top 75%", end: "center 55%", scrub: 0.6 } });
})();

/* =====================================================================
   6. Certifications: dock and dealt cards
   ===================================================================== */

(function certsUI() {
  const dock = $("#dock"), deck = $("#deck");
  const tabs = $$("button", dock);
  const seen = new Set();
  function deal(i, animate = true) {
    const c = certs[i];
    seen.add(i);
    if (seen.size === certs.length) unlock("decks");
    tabs.forEach((t, k) => t.setAttribute("aria-selected", k === i));
    deck.style.setProperty("--h", c.hue);
    deck.innerHTML = c.items
      .map(
        (it, k) => `<article class="card${it.gold ? " is-gold" : ""}" style="--h:${c.hue}"><div class="card-face">
          <p class="card-co">${esc(c.co)}</p>
          ${emblem(esc(it.code), k + i * 3, c.hue, it.gold)}
          <h3>${esc(it.n)}</h3>${it.d ? `<time>${esc(it.d)}</time>` : ""}
          <span class="card-holo" aria-hidden="true"></span>
        </div></article>`
      )
      .join("");
    if (motion && animate) gsap.from($$(".card", deck), { y: 70, rotateY: -65, rotateZ: -6, opacity: 0, duration: 0.8, stagger: 0.05, ease: "power3.out", clearProps: "transform,opacity" });
    if (ScrollTrigger) ScrollTrigger.refresh();
  }
  tabs.forEach((t, i) => t.addEventListener("click", () => deal(i)));
  dock.addEventListener("keydown", (e) => {
    const i = tabs.indexOf(document.activeElement);
    if (i < 0 || !/Arrow(Left|Right)/.test(e.key)) return;
    const n = (i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
    tabs[n].focus();
    deal(n);
    e.preventDefault();
  });
  // Dock icons grow as the pointer nears them.
  if (finePointer && !reduced) {
    dock.addEventListener("pointermove", (e) =>
      tabs.forEach((t) => {
        const r = t.getBoundingClientRect();
        t.style.setProperty("--s", (1 + 0.5 * Math.max(0, 1 - Math.abs(e.clientX - (r.left + r.width / 2)) / 150)).toFixed(3));
      })
    );
    dock.addEventListener("pointerleave", () => tabs.forEach((t) => t.style.setProperty("--s", 1)));
  }
  // Cards tilt and their foil follows the pointer.
  deck.addEventListener("pointermove", (e) => {
    const card = e.target.closest(".card");
    $$(".card", deck).forEach((c) => c !== card && ["--rx", "--ry"].forEach((p) => c.style.removeProperty(p)));
    if (!card || !finePointer) return;
    const r = card.getBoundingClientRect();
    const u = (e.clientX - r.left) / r.width, v = (e.clientY - r.top) / r.height;
    card.style.setProperty("--ry", ((u - 0.5) * 24).toFixed(1) + "deg");
    card.style.setProperty("--rx", ((0.5 - v) * 18).toFixed(1) + "deg");
    card.style.setProperty("--hx", (u * 100).toFixed(0) + "%");
    card.style.setProperty("--hy", (v * 100).toFixed(0) + "%");
  });
  deck.addEventListener("pointerleave", () => $$(".card", deck).forEach((c) => ["--rx", "--ry"].forEach((p) => c.style.removeProperty(p))));
  deal(1, false);
  window.dealCerts = deal;
})();

/* =====================================================================
   7. Hackathon builds: each card settles back as the next one arrives
   ===================================================================== */

if (motion) {
  const slabs = $$(".slab");
  slabs.forEach((s, i) => {
    if (i === slabs.length - 1) return;
    gsap.to(s, { scale: 0.9 + 0.012 * i, ease: "none", scrollTrigger: { trigger: slabs[i + 1], start: "top bottom", end: "top 20%", scrub: true } });
  });
}

/* =====================================================================
   8. Contests: rows fill from the side the pointer came from
   ===================================================================== */

$$(".contest").forEach((row) => {
  const side = (e) => { const r = row.getBoundingClientRect(); return e.clientY < r.top + r.height / 2 ? "top" : "bottom"; };
  row.addEventListener("pointerenter", (e) => { row.style.setProperty("--from", side(e)); row.classList.add("is-in"); });
  row.addEventListener("pointerleave", (e) => { row.style.setProperty("--from", side(e)); row.classList.remove("is-in"); });
});

/* =====================================================================
   9. Side projects: windows tilt toward the pointer
   ===================================================================== */

if (finePointer && !reduced)
  $$(".win").forEach((w) => {
    w.addEventListener("pointermove", (e) => {
      const r = w.getBoundingClientRect();
      w.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 7).toFixed(2) + "deg");
      w.style.setProperty("--rx", ((0.5 - (e.clientY - r.top) / r.height) * 6).toFixed(2) + "deg");
    });
    w.addEventListener("pointerleave", () => ["--rx", "--ry"].forEach((p) => w.style.removeProperty(p)));
  });

/* =====================================================================
   10. Contact: the line runs faster the faster you scroll
   ===================================================================== */

if (motion) {
  const track = $("#marquee");
  let x = 0;
  gsap.ticker.add((t, dt) => {
    const unit = track.scrollWidth / 4;
    if (!unit) return;
    const v = lenis ? lenis.velocity : 0;
    x -= (0.07 + Math.min(Math.abs(v), 60) * 0.02) * dt * (v < 0 ? -1 : 1);
    x = ((x % unit) - unit) % unit;
    track.style.transform = `translate3d(${x.toFixed(1)}px,0,0)`;
  });
}

/* =====================================================================
   Theme
   ===================================================================== */

const themeBtn = $("#themeBtn");
function applyTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode");
  $('meta[name="theme-color"]').content = t === "light" ? "#e9ecfb" : "#05060f";
  if (globe) globe.setTheme(t === "light");
  try { localStorage.setItem("jd-theme", t); } catch (e) {}
}
function switchTheme(e) {
  const next = isLight() ? "dark" : "light";
  unlock("lights");
  if (!document.startViewTransition || reduced) return applyTheme(next);
  const r = themeBtn.getBoundingClientRect();
  const x = e && e.clientX ? e.clientX : r.left + r.width / 2;
  const y = e && e.clientY ? e.clientY : r.top + r.height / 2;
  const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.startViewTransition(() => applyTheme(next)).ready.then(() => {
    root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 700, easing: "cubic-bezier(.2,.8,.2,1)", pseudoElement: "::view-transition-new(root)" });
  }).catch(() => {});
}
themeBtn.addEventListener("click", switchTheme);
themeBtn.setAttribute("aria-label", isLight() ? "Switch to dark mode" : "Switch to light mode");

/* =====================================================================
   Tour: scrolls through everything, opening each deck on the way
   ===================================================================== */

let touring = false;
let tourTimer = 0;
const tourBar = $("#tourBar");
function stopTour() {
  if (!touring) return;
  touring = false;
  clearTimeout(tourTimer);
  tourBar.hidden = true;
}
function playTour() {
  if (touring) return;
  touring = true;
  tourBar.hidden = false;
  const steps = [];
  const wait = (ms) => steps.push((next) => (tourTimer = setTimeout(next, ms)));
  const scrollTo = (getY, speed = 520) =>
    steps.push((next) => {
      const y = clamp(getY(), 0, document.documentElement.scrollHeight - innerHeight);
      const dur = reduced ? 0 : clamp(Math.abs(y - scrollY) / speed, 1.2, 14);
      if (lenis) lenis.scrollTo(y, { duration: dur, easing: (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2), lock: false });
      else window.scrollTo(0, y);
      tourTimer = setTimeout(next, dur * 1000 + 150);
    });
  const top = (el) => el.getBoundingClientRect().top + scrollY;
  sections.slice(1).forEach((sec) => {
    scrollTo(() => top(sec) - 40);
    wait(1300);
    if (sec.id === "certs")
      certs.forEach((_, i) => {
        steps.push((next) => { window.dealCerts(i); tourTimer = setTimeout(next, 1500); });
      });
    // Long sections are read through at a steady pace.
    scrollTo(() => Math.max(scrollY, top(sec) + sec.offsetHeight - innerHeight), 330);
    wait(900);
  });
  steps.push((next) => { unlock("tour"); next(); });
  let i = 0;
  (function run() {
    if (!touring) return;
    if (i >= steps.length) return stopTour();
    steps[i++](run);
  })();
}
$("#tourBtn").addEventListener("click", (e) => { e.stopPropagation(); playTour(); });
["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stopTour, { passive: true }));

/* =====================================================================
   Command palette
   ===================================================================== */

const palette = $("#palette");
const palInput = $("#palInput");
const palList = $("#palList");
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
$("#jumpKey").textContent = isMac ? "⌘K" : "Ctrl K";
const open = (url) => window.open(url, "_blank", "noopener");
const commands = [
  ...sections.map((s) => ({ label: s.id === "top" ? "Start" : s.dataset.name, hint: "Section", run: () => goTo(s) })),
  { label: "Play the tour", hint: "Action", run: playTour },
  { label: "Snap the name", hint: "Action", run: () => { goTo(0, { duration: 0.8 }); setTimeout(snap, 1000); } },
  { label: "Switch between dark and light", hint: "Action", run: () => switchTheme() },
  { label: "Show achievements", hint: "Action", run: () => $("#trophyBtn").click() },
  { label: "Copy the link to this site", hint: "Action", run: () => navigator.clipboard && navigator.clipboard.writeText(SITE).catch(() => {}) },
  { label: "LinkedIn profile", hint: "Link", run: () => open(LINKEDIN) },
  { label: "GitHub profile", hint: "Link", run: () => open(GITHUB) },
  ...hackathons.map((h) => ({ label: h.n, hint: `Hackathon build, ${h.org}`, run: () => open(GITHUB + h.repo) })),
  ...projects.flatMap((p) => [
    ...(p.live ? [{ label: `${p.n} live app`, hint: "Side project", run: () => open(p.live) }] : []),
    { label: `${p.n} source`, hint: "Side project", run: () => open(GITHUB + p.repo) },
  ]),
  ...contests.filter((c) => c.url).map((c) => ({ label: c.n, hint: "Contest entry", run: () => open(c.url) })),
];
let shown = [];
let sel = 0;
function renderPalette() {
  const q = palInput.value.trim().toLowerCase();
  shown = commands.filter((c) => !q || (c.label + " " + c.hint).toLowerCase().includes(q));
  sel = Math.min(sel, Math.max(0, shown.length - 1));
  palList.innerHTML = shown.length
    ? shown.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}"><span>${esc(c.label)}</span><small>${esc(c.hint)}</small></li>`).join("")
    : `<li class="empty">Nothing matches. Try "hackathon" or "github".</li>`;
  palInput.setAttribute("aria-activedescendant", shown.length ? "pal-" + sel : "");
  const cur = $('[aria-selected="true"]', palList);
  if (cur) cur.scrollIntoView({ block: "nearest" });
}
function openPalette() {
  if (palette.open) return;
  stopTour();
  unlock("palette");
  palInput.value = "";
  sel = 0;
  renderPalette();
  palette.showModal();
  if (lenis) lenis.stop();
}
function runSelected() {
  const c = shown[sel];
  if (!c) return;
  palette.close();
  if (lenis) lenis.start();
  c.run();
}
palette.addEventListener("close", () => lenis && lenis.start());
palette.addEventListener("click", (e) => {
  if (e.target === palette) return palette.close();
  const li = e.target.closest("li[data-i]");
  if (li) { sel = +li.dataset.i; runSelected(); }
});
palList.addEventListener("pointermove", (e) => {
  const li = e.target.closest("li[data-i]");
  if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; renderPalette(); }
});
palInput.addEventListener("input", () => { sel = 0; renderPalette(); });
palInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { sel = (sel + 1) % Math.max(1, shown.length); renderPalette(); e.preventDefault(); }
  else if (e.key === "ArrowUp") { sel = (sel - 1 + shown.length) % Math.max(1, shown.length); renderPalette(); e.preventDefault(); }
  else if (e.key === "Enter") { runSelected(); e.preventDefault(); }
});
$("#jumpBtn").addEventListener("click", openPalette);
addEventListener("keydown", (e) => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
  if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
    e.preventDefault();
    palette.open ? palette.close() : openPalette();
  }
});

/* =====================================================================
   Start
   ===================================================================== */

if (motion) {
  // Open the gates once fonts and the globe are ready, or after a short wait.
  const ready = Promise.all([document.fonts && document.fonts.ready ? document.fonts.ready : null, globeReady]);
  Promise.race([ready, new Promise((r) => setTimeout(r, 2500))]).then(openGates);
  setTimeout(() => root.classList.remove("is-loading"), 9000);
  addEventListener("load", () => ScrollTrigger.refresh());
}

import { GITHUB, LINKEDIN, SITE, releases, shipped, stack, exploring, fde, certs, hackathons, contests, projects } from "./data.js";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;
const motion = !!gsap && !!ScrollTrigger && !reduced;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const arrow = '<svg viewBox="0 0 20 10" width="20" height="10" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const ext = (href, label, aria) =>
  `<a class="text-link" href="${href}" target="_blank" rel="noopener"${aria ? ` aria-label="${esc(aria)}"` : ""}>${esc(label)}</a>`;

/* ---------- Content ---------- */

const certTotal = certs.reduce((n, c) => n + c.items.length, 1);

$("#tally").innerHTML =
  `So far: <a class="text-link" href="#work">${shipped.length} projects at work</a>, ` +
  `<a class="text-link" href="#certs">${certTotal} certifications</a>, ` +
  `<a class="text-link" href="#hackathons">${hackathons.length} hackathon builds</a>, ` +
  `<a class="text-link" href="#contests">${contests.length} contests</a> and ` +
  `<a class="text-link" href="#projects">${projects.length} side projects</a>.`;

$("#releases").innerHTML = releases
  .map(
    (r) => `<li class="release${r.current ? " is-current" : ""}">
      <span class="ver">v${esc(r.v)}</span>
      <h3>${esc(r.title)}${r.current ? '<span class="now">Current</span>' : ""}</h3>
      <p class="meta">${esc(r.org)}, ${esc(r.year)}</p>
      ${r.note ? `<p class="note">${esc(r.note)}</p>` : ""}
    </li>`
  )
  .join("");

$("#shipped").innerHTML = shipped
  .map((s) => {
    const steps = [s.from, s.via].filter(Boolean).map((t) => `<span class="from">${esc(t)}</span>${arrow}`).join("");
    return `<li class="ship">
      <span class="kind">${esc(s.kind)}</span>
      <span class="what">${steps}<span class="to" data-text="${esc(s.to)}">${esc(s.to)}</span>${s.with ? `<span class="with">with ${esc(s.with)}</span>` : ""}</span>
    </li>`;
  })
  .join("");

$("#stack").innerHTML = stack.map((l) => `<li><b>${esc(l.layer)}</b><span>${l.items.map(esc).join(", ")}</span></li>`).join("");
$("#exploring").innerHTML = `Exploring next: <b>${exploring.map(esc).join("</b>, <b>")}</b>.`;

$("#certLede").textContent = `${certTotal} in total. Pick a company to see what it certified.`;
$("#fde").innerHTML = `<h3>${esc(fde.title)}</h3><p>${esc(fde.org)}</p><p>${esc(fde.note)}</p>`;
$("#cos").innerHTML = certs
  .map(
    (c, i) => `<div class="co" style="--h:${c.hue}">
      <button type="button" aria-expanded="false" aria-controls="co-${i}">${esc(c.co)}<small>${c.items.length} ${c.items.length > 1 ? "certifications" : "certification"}</small></button>
      <div class="co-panel" id="co-${i}" inert><div><ul class="caps">${c.items
        .map((it, k) => `<li class="cap" style="--i:${k}"><b>${esc(it.code)}</b><span>${esc(it.n)}</span>${it.d ? `<time>${esc(it.d)}</time>` : ""}</li>`)
        .join("")}</ul></div></div>
    </div>`
  )
  .join("");

$("#hackLede").textContent = `${hackathons.length} so far, each built end to end for a different organiser in a different domain.`;
$("#builds").innerHTML = hackathons
  .map(
    (h, i) => `<li class="build" style="--c:${h.c}">
      <button type="button" aria-expanded="false" aria-controls="build-${i}">
        <span class="bn">${esc(h.n)}</span>
        <span class="bm">${esc(h.dom)}, built for <b>${esc(h.org)}</b></span>
      </button>
      <div class="build-panel" id="build-${i}" inert><div>
        <p>${esc(h.t)}</p>
        ${ext(GITHUB + h.repo, "Read the source on GitHub", `${h.n} source on GitHub`)}
      </div></div>
    </li>`
  )
  .join("");

$("#contestList").innerHTML = contests
  .map(
    (c) => `<li class="contest">
      <div><h3>${esc(c.n)}</h3><p>${esc(c.t)}</p></div>
      <div class="side">${c.award ? `<span class="award">${esc(c.award)}</span>` : ""}${c.url ? ext(c.url, c.linkLabel || "View the entry", `${c.n}, view the entry`) : ""}</div>
    </li>`
  )
  .join("");

$("#projectList").innerHTML = projects
  .map(
    (p) => `<article class="project${p.live ? " is-live" : ""}" style="--c:${p.c}">
      <p class="state"><i aria-hidden="true"></i>${p.live ? esc(new URL(p.live).host) : "Source only"}</p>
      <h3>${esc(p.n)}</h3>
      <p>${esc(p.t)}</p>
      <p class="tags">${p.tags.map(esc).join(", ")}</p>
      <div class="links">${p.live ? ext(p.live, "Open the live app", `${p.n} live app`) : ""}${ext(GITHUB + p.repo, "Read the source", `${p.n} source on GitHub`)}</div>
    </article>`
  )
  .join("");

$$("#rail a").forEach((a) => (a.innerHTML = `<span>${a.textContent}</span>`));

/* ---------- Clock ---------- */

(function tick() {
  try {
    $("#ist").textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());
  } catch (e) {}
  setTimeout(tick, 15000);
})();

/* ---------- Smooth scroll ---------- */

let lenis = null;
if (motion && window.Lenis) {
  lenis = new window.Lenis({ lerp: 0.1 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
function goTo(target, opts = {}) {
  const el = typeof target === "string" ? $(target) : target;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: el.id === "top" ? 0 : -40, duration: 1.4, ...opts });
  else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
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
addEventListener("scroll", () => root.classList.toggle("scrolled", scrollY > innerHeight * 0.6), { passive: true });

/* ---------- Particle core ---------- */

let core = null;
const sections = $$("main > section");
let activeSection = null;
let tintLock = null;

function isLight() {
  return root.dataset.theme === "light";
}
// On the light theme the same hues are deepened so they read against a pale background.
function shade(hex) {
  if (!isLight()) return hex;
  const n = parseInt(hex.slice(1), 16);
  const mix = (v, to) => Math.round(v + (to - v) * 0.5);
  const r = mix((n >> 16) & 255, 10), g = mix((n >> 8) & 255, 15), b = mix(n & 255, 60);
  return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
}
function tint(a, b, dur = 1.2) {
  if (!core) return;
  const set = (col, hex) => {
    const n = parseInt(shade(hex).slice(1), 16);
    const to = { r: ((n >> 16) & 255) / 255, g: ((n >> 8) & 255) / 255, b: (n & 255) / 255 };
    if (gsap) gsap.to(col, { ...to, duration: reduced ? 0 : dur, ease: "power2.out", overwrite: true });
    else Object.assign(col, to);
  };
  set(core.colors.a, a);
  set(core.colors.b, b);
}
function activate(sec, instant) {
  if (activeSection === sec) return;
  activeSection = sec;
  const d = sec.dataset;
  root.style.setProperty("--glow", innerWidth < 900 && sec.id !== "top" && sec.id !== "contact" ? Math.min(+d.glow, 0.16) : d.glow);
  if (core) {
    const to = { prog: +d.shape, x: +d.x, scale: +d.scale, y: innerWidth < 900 ? +(d.my || 0) : 0 };
    if (gsap && !instant && !reduced) gsap.to(core.state, { ...to, duration: 1.8, ease: "power3.inOut", overwrite: "auto" });
    else Object.assign(core.state, to);
    if (!tintLock) tint(d.ca, d.cb);
  }
  $$("#rail a").forEach((a) => a.setAttribute("aria-current", a.getAttribute("href") === "#" + sec.id ? "true" : "false"));
}
function watchSections() {
  const pick = () => {
    const mid = innerHeight * 0.55;
    let cur = sections[0];
    for (const s of sections) if (s.getBoundingClientRect().top <= mid) cur = s;
    activate(cur);
  };
  addEventListener("scroll", pick, { passive: true });
  addEventListener("resize", () => { const s = activeSection; activeSection = null; activate(s, true); });
  pick();
}

async function startCore() {
  const canvas = $("#core");
  try {
    const { createCore } = await import("./core.js");
    core = createCore(canvas, { count: innerWidth < 900 ? 14000 : 34000, still: reduced });
  } catch (e) {
    core = null;
  }
  if (!core) {
    canvas.remove();
    return;
  }
  core.setTheme(isLight());
  const s = activeSection;
  activeSection = null;
  if (s) activate(s, true);
  if (motion) gsap.to(core.state, { intro: 1, duration: 2.6, ease: "power2.out" });
  else core.state.intro = 1;

  addEventListener("pointerdown", (e) => {
    if (!motion || e.target.closest("a,button,input,dialog")) return;
    gsap.fromTo(core.state, { pulse: 0 }, { pulse: 1, duration: 1.4, ease: "power2.out", overwrite: "auto" });
  });
}

/* ---------- Hero ---------- */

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

function intro() {
  if (!motion) {
    root.classList.remove("is-loading");
    return;
  }
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.set(chars, { "--cw": 50, opacity: 0, yPercent: 30 })
    .set([".hero .role", ".hero .actions", ".hero .clock", ".bar"], { opacity: 0, y: 14 })
    .add(() => root.classList.remove("is-loading"))
    .to(chars, { "--cw": 150, opacity: 1, yPercent: 0, duration: 1.5, stagger: 0.055 }, 0.15)
    .to([".hero .role", ".hero .actions", ".hero .clock", ".bar"], { opacity: 1, y: 0, duration: 1, stagger: 0.09, clearProps: "transform" }, 0.9)
    .add(nameHover);
}

// Letters narrow as the pointer comes close, like the name is being pressed.
function nameHover() {
  if (!motion || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const setters = chars.map((c) => gsap.quickTo(c, "--cw", { duration: 0.5, ease: "power3.out" }));
  let boxes = [];
  const measure = () => (boxes = chars.map((c) => { const r = c.getBoundingClientRect(); return { x: r.left + r.width / 2 + scrollX, y: r.top + r.height / 2 + scrollY }; }));
  measure();
  addEventListener("resize", measure);
  const hero = $("#top");
  hero.addEventListener("pointermove", (e) => {
    const px = e.clientX + scrollX, py = e.clientY + scrollY;
    const reach = innerWidth * 0.2;
    boxes.forEach((b, i) => {
      const d = Math.hypot(b.x - px, b.y - py);
      setters[i](150 - 85 * Math.max(0, 1 - d / reach) ** 1.5);
    });
  });
  hero.addEventListener("pointerleave", () => setters.forEach((s) => s(150)));
}

/* ---------- The snap: the name blows away as dust, then drifts back ---------- */

let snapping = false;
function snap() {
  if (snapping || reduced) return;
  snapping = true;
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
  o.font = `${cs.fontWeight} ${parseFloat(cs.fontSize)}px Anybody, sans-serif`;
  o.fillStyle = "#fff";
  chars.forEach((c) => {
    const r = c.getBoundingClientRect();
    const t = c.textContent.toUpperCase();
    const m = o.measureText(t);
    if (!m.width) return;
    const asc = m.fontBoundingBoxAscent || parseFloat(cs.fontSize) * 0.9;
    const desc = m.fontBoundingBoxDescent || parseFloat(cs.fontSize) * 0.25;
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
  if (core && gsap) gsap.fromTo(core.state, { pulse: 0 }, { pulse: 1, duration: 1.6, ease: "power2.out", overwrite: "auto" });

  (function frame(now) {
    const t = (now - start) / 1000;
    const back = t >= OUT + HOLD;
    const e = Math.max(0, Math.min(1, back ? 1 - (t - OUT - HOLD) / BACK : t / OUT));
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
      ctx.fillStyle = sparks[(i / 5) % sparks.length | 0];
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

/* ---------- Scroll-linked type ---------- */

function scrollType() {
  if (!motion) return;
  const st = $("#statement");
  st.innerHTML = st.textContent.split(" ").map((w) => `<span class="wd">${esc(w)}</span>`).join(" ");
  gsap.fromTo($$(".wd", st), { "--o": 0.14 }, { "--o": 1, ease: "none", stagger: 0.12, scrollTrigger: { trigger: st, start: "top 78%", end: "bottom 48%", scrub: 0.4 } });

  $$("main h2").forEach((h) => {
    gsap.fromTo(h, { "--w": 55 }, { "--w": innerWidth < 700 ? 96 : 122, ease: "none", scrollTrigger: { trigger: h, start: "top 98%", end: "top 38%", scrub: 0.5 } });
  });
}

/* ---------- Work rows: the result decodes on hover ---------- */

const GLYPHS = "/<>{}[]=+*#01";
$$(".ship").forEach((row) => {
  const to = $(".to", row);
  let raf = 0;
  row.addEventListener("pointerenter", (e) => {
    if (reduced || e.pointerType === "touch") return;
    const text = to.dataset.text;
    const start = performance.now();
    cancelAnimationFrame(raf);
    (function step(now) {
      const done = Math.floor((now - start) / 22);
      to.textContent = [...text].map((c, i) => (i < done || c === " " ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join("");
      if (done < text.length) raf = requestAnimationFrame(step);
      else to.textContent = text;
    })(start);
  });
});

/* ---------- Certifications ---------- */

function toggle(wrap, open) {
  const btn = $("button", wrap);
  const panel = wrap.children[1];
  wrap.classList.toggle("is-open", open);
  btn.setAttribute("aria-expanded", open);
  panel.inert = !open;
}
const coEls = $$(".co");
coEls.forEach((co) =>
  $("button", co).addEventListener("click", () => {
    const open = !co.classList.contains("is-open");
    coEls.forEach((c) => toggle(c, false));
    toggle(co, open);
    setTimeout(() => ScrollTrigger && ScrollTrigger.refresh(), 600);
  })
);

/* ---------- Hackathon builds ---------- */

const buildEls = $$(".build");
let buildIdx = -1;
let buildTimer = 0;
let buildsHeld = false;
const detail = $("#buildDetail");
function showDetail(i) {
  const h = hackathons[i];
  if (!h) return;
  detail.style.setProperty("--c", h.c);
  detail.innerHTML = `<p class="bd-org">Built for <b>${esc(h.org)}</b></p><p class="bd-dom">${esc(h.dom)}</p><p class="bd-text">${esc(h.t)}</p>${ext(GITHUB + h.repo, "Read the source on GitHub", `${h.n} source on GitHub`)}`;
  if (motion) gsap.fromTo(detail.children, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power3.out", overwrite: true });
}
function openBuild(i, fromUser) {
  buildIdx = i;
  buildEls.forEach((b, k) => toggle(b, k === i));
  showDetail(i);
  if (i >= 0 && activeSection && activeSection.id === "hackathons") tint(hackathons[i].c, "#ffffff", 0.8);
  if (fromUser) {
    buildsHeld = true;
    clearInterval(buildTimer);
  }
}
buildEls.forEach((b, i) => {
  $("button", b).addEventListener("click", () => openBuild(buildIdx === i ? -1 : i, true));
  b.addEventListener("pointerenter", (e) => { if (e.pointerType !== "touch" && buildIdx !== i) openBuild(i, true); });
});
openBuild(0);
// Until someone takes over, the list steps through the builds on its own while it is on screen.
if (!reduced && "IntersectionObserver" in window) {
  new IntersectionObserver(
    ([en]) => {
      clearInterval(buildTimer);
      if (en.isIntersecting) {
        tintLock = "builds";
        if (buildIdx >= 0) tint(hackathons[buildIdx].c, "#ffffff", 0.8);
        if (!buildsHeld && !touring) buildTimer = setInterval(() => openBuild((buildIdx + 1) % buildEls.length), 3200);
      } else if (tintLock === "builds") {
        tintLock = null;
        if (activeSection) tint(activeSection.dataset.ca, activeSection.dataset.cb);
      }
    },
    { rootMargin: "-35% 0px -35% 0px" }
  ).observe($("#builds"));
}

/* ---------- Side projects: light follows the pointer ---------- */

$$(".project").forEach((p) =>
  p.addEventListener("pointermove", (e) => {
    const r = p.getBoundingClientRect();
    p.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
    p.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
  })
);

/* ---------- Theme ---------- */

const themeBtn = $("#themeBtn");
function applyTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute("aria-label", t === "light" ? "Switch to dark mode" : "Switch to light mode");
  $('meta[name="theme-color"]').content = t === "light" ? "#e9ecfb" : "#05060f";
  if (core) {
    core.setTheme(t === "light");
    if (tintLock === "builds" && buildIdx >= 0) tint(hackathons[buildIdx].c, "#ffffff", 0);
    else if (activeSection) tint(activeSection.dataset.ca, activeSection.dataset.cb, 0);
  }
  try { localStorage.setItem("jd-theme", t); } catch (e) {}
}
function switchTheme(e) {
  const next = isLight() ? "dark" : "light";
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

/* ---------- Tour ---------- */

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
  buildsHeld = true;
  clearInterval(buildTimer);
  tourBar.hidden = false;
  const steps = [];
  const wait = (ms) => steps.push((next) => (tourTimer = setTimeout(next, ms)));
  const scrollTo = (el, dur = 2.2, offset = -40) =>
    steps.push((next) => {
      goTo(el, { duration: reduced ? 0 : dur, offset, lock: false });
      tourTimer = setTimeout(next, (reduced ? 0 : dur * 1000) + 200);
    });
  sections.slice(1).forEach((sec) => {
    scrollTo(sec);
    wait(1600);
    if (sec.id === "about") { scrollTo(sec, 2.6, innerHeight * 0.35); wait(900); }
    if (sec.id === "work") { scrollTo($("#stack"), 2.4, -innerHeight * 0.45); wait(1400); }
    if (sec.id === "certs")
      coEls.forEach((co) => {
        steps.push((next) => { coEls.forEach((c) => toggle(c, c === co)); tourTimer = setTimeout(next, 700); });
        scrollTo(co, 1, -innerHeight * 0.3);
        wait(1300);
      });
    if (sec.id === "hackathons")
      buildEls.forEach((b, i) => {
        steps.push((next) => { openBuild(i); tourTimer = setTimeout(next, 500); });
        scrollTo(b, 0.9, -innerHeight * 0.35);
        wait(1500);
      });
    if (sec.id === "projects") { scrollTo($("#projectList"), 2.4, -innerHeight * 0.2); wait(1800); }
  });
  wait(2500);
  let i = 0;
  (function run() {
    if (!touring) return;
    if (i >= steps.length) return stopTour();
    steps[i++](run);
  })();
}
$("#tourBtn").addEventListener("click", (e) => { e.stopPropagation(); playTour(); });
["wheel", "touchstart", "keydown"].forEach((ev) => addEventListener(ev, stopTour, { passive: true }));

/* ---------- Command palette ---------- */

const palette = $("#palette");
const palInput = $("#palInput");
const palList = $("#palList");
const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
$("#jumpKey").textContent = isMac ? "⌘K" : "Ctrl K";

const open = (url) => window.open(url, "_blank", "noopener");
const commands = [
  ...$$("#rail a").map((a) => ({ label: a.textContent, hint: "Section", run: () => goTo(a.getAttribute("href")) })),
  { label: "Play the tour", hint: "Action", run: playTour },
  { label: "Snap the name", hint: "Action", run: () => { goTo("#top", { duration: 0.8 }); setTimeout(snap, 1000); } },
  { label: "Switch between dark and light", hint: "Action", run: () => switchTheme() },
  { label: "Copy the link to this site", hint: "Action", run: () => navigator.clipboard && navigator.clipboard.writeText(SITE) },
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

/* ---------- Start ---------- */

if (motion) gsap.registerPlugin(ScrollTrigger);
else root.classList.remove("motion", "is-loading");
watchSections();
scrollType();
startCore();
(document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(intro);
setTimeout(() => root.classList.remove("is-loading"), 4000);

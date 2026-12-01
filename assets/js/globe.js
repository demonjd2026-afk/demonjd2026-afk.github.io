// The hero globe: a dotted Earth with a signal spreading from the route, orbiting satellites and bloom.
// Drag to spin it. Rendering stops while the hero is off screen.
import * as THREE from "../vendor/three.bundle.min.js";
import { LAND } from "./land.js";

const RAD = Math.PI / 180;
const toVec = (lat, lon, r = 1) =>
  new THREE.Vector3(r * Math.cos(lat * RAD) * Math.sin(lon * RAD), r * Math.sin(lat * RAD), r * Math.cos(lat * RAD) * Math.cos(lon * RAD));

function landPositions() {
  const bin = atob(LAND);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const pairs = new Int16Array(bytes.buffer);
  const pos = new Float32Array((pairs.length / 2) * 3);
  for (let i = 0; i < pairs.length; i += 2) toVec(pairs[i] / 100, pairs[i + 1] / 100).toArray(pos, (i / 2) * 3);
  return pos;
}

const DOT_VERT = /* glsl */ `
attribute float aRnd;
uniform float uSize, uTime, uIntro;
uniform vec3 uOrigin;
varying float vA;
varying float vHot;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  float facing = dot(normalize(normalMatrix * position), normalize(-mv.xyz));
  // A signal leaves the route and travels around the planet.
  float d = acos(clamp(dot(position, uOrigin), -1.0, 1.0));
  float wave = smoothstep(0.07, 0.0, abs(d - fract(uTime * 0.085) * 3.3)) * (1.0 - d / 3.3);
  float twinkle = 0.7 + 0.3 * sin(uTime * 1.3 + aRnd * 60.0);
  float born = smoothstep(0.0, 0.25, uIntro * 1.25 - aRnd);
  vHot = wave;
  vA = smoothstep(-0.02, 0.4, facing) * born * (twinkle * 0.8 + wave * 1.1);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1.0 + wave * 0.7) / -mv.z;
}`;
const DOT_FRAG = /* glsl */ `
precision mediump float;
uniform vec3 uCol, uHot;
uniform float uAlpha;
varying float vA;
varying float vHot;
void main() {
  float a = smoothstep(0.5, 0.2, length(gl_PointCoord - 0.5));
  if (a < 0.02) discard;
  gl_FragColor = vec4(mix(uCol, uHot, clamp(vHot, 0.0, 1.0)), a * vA * uAlpha);
}`;

const SHELL_VERT = /* glsl */ `
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normalize(normalMatrix * normal);
  vV = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;
const BODY_FRAG = /* glsl */ `
precision mediump float;
uniform vec3 uBg, uRim;
varying vec3 vN;
varying vec3 vV;
void main() {
  float f = pow(1.0 - max(dot(vN, vV), 0.0), 3.0);
  gl_FragColor = vec4(mix(uBg, uRim, f * 0.32), 1.0);
}`;
const AIR_FRAG = /* glsl */ `
precision mediump float;
uniform vec3 uRim;
uniform float uPower;
varying vec3 vN;
void main() {
  float i = pow(max(0.62 - dot(vN, vec3(0.0, 0.0, 1.0)), 0.0), 3.0) * uPower;
  gl_FragColor = vec4(uRim, i);
}`;
const ARC_FRAG = /* glsl */ `
precision mediump float;
uniform vec3 uCol;
uniform float uTime, uIntro;
varying vec2 vUv;
void main() {
  float head = fract(uTime * 0.45);
  float trail = smoothstep(0.55, 0.0, fract(head - vUv.x));
  gl_FragColor = vec4(uCol, (0.35 + trail) * step(vUv.x, uIntro));
}`;
const UV_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

export function createGlobe(canvas, pinsEl, route, { still = false, onSpin } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" });
  } catch (e) {
    return null;
  }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.z = 5;
  const world = new THREE.Group();
  const globe = new THREE.Group();
  world.add(globe);
  scene.add(world);

  const uTime = { value: 0 };
  const uIntro = { value: 0 };
  const colors = {
    bg: new THREE.Color("#05060f"),
    dot: new THREE.Color("#7fa8ff"),
    hot: new THREE.Color("#dff6ff"),
    rim: new THREE.Color("#2a4fe6"),
    route: new THREE.Color("#ff5b2e"),
  };

  // Land dots
  scene.background = colors.bg;
  const land = landPositions();
  const dotGeo = new THREE.BufferGeometry();
  dotGeo.setAttribute("position", new THREE.BufferAttribute(land, 3));
  const rnd = new Float32Array(land.length / 3);
  for (let i = 0; i < rnd.length; i++) rnd[i] = Math.random();
  dotGeo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 1));
  const end = route[route.length - 1];
  const dotMat = new THREE.ShaderMaterial({
    vertexShader: DOT_VERT,
    fragmentShader: DOT_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: { uSize: { value: 10 }, uTime, uIntro, uOrigin: { value: toVec(end[1], end[2]) }, uCol: { value: colors.dot }, uHot: { value: colors.hot }, uAlpha: { value: 1 } },
  });
  globe.add(new THREE.Points(dotGeo, dotMat));

  // Solid body hides the far side; the air shell glows at the limb.
  const body = new THREE.Mesh(
    new THREE.SphereGeometry(0.992, 64, 48),
    new THREE.ShaderMaterial({ vertexShader: SHELL_VERT, fragmentShader: BODY_FRAG, uniforms: { uBg: { value: colors.bg }, uRim: { value: colors.rim } } })
  );
  globe.add(body);
  const airMat = new THREE.ShaderMaterial({
    vertexShader: SHELL_VERT,
    fragmentShader: AIR_FRAG,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: { uRim: { value: colors.rim }, uPower: { value: 0.5 } },
  });
  const air = new THREE.Mesh(new THREE.SphereGeometry(1.12, 64, 48), airMat);
  world.add(air);

  // Route: pins and arcs between consecutive stops.
  const pinVecs = route.map((r) => toVec(r[1], r[2], 1.004));
  const pinGeo = new THREE.BufferGeometry().setFromPoints(pinVecs);
  pinGeo.setAttribute("aRnd", new THREE.BufferAttribute(new Float32Array(route.length), 1));
  const pinMat = new THREE.ShaderMaterial({
    vertexShader: DOT_VERT,
    fragmentShader: DOT_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: { uSize: { value: 30 }, uTime, uIntro, uOrigin: { value: new THREE.Vector3(0, -1, 0) }, uCol: { value: colors.route }, uHot: { value: colors.route }, uAlpha: { value: 1 } },
  });
  globe.add(new THREE.Points(pinGeo, pinMat));
  const arcMat = new THREE.ShaderMaterial({
    vertexShader: UV_VERT,
    fragmentShader: ARC_FRAG,
    transparent: true,
    depthWrite: false,
    uniforms: { uCol: { value: colors.route }, uTime, uIntro },
  });
  for (let i = 0; i < route.length - 1; i++) {
    const a = toVec(route[i][1], route[i][2]);
    const b = toVec(route[i + 1][1], route[i + 1][2]);
    const lift = 0.03 + a.angleTo(b) * 0.55;
    const pts = [];
    for (let k = 0; k <= 24; k++) {
      const t = k / 24;
      pts.push(a.clone().lerp(b, t).normalize().multiplyScalar(1.004 + Math.sin(Math.PI * t) * lift));
    }
    globe.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, 0.0035, 6), arcMat));
  }

  // Satellites on tilted orbits.
  const sats = [];
  const ringMat = new THREE.LineBasicMaterial({ color: colors.rim, transparent: true, opacity: 0.28 });
  const satMat = new THREE.MeshBasicMaterial({ color: colors.hot });
  [[1.32, 0.5, 0.2, 0.22], [1.48, -0.9, 0.6, -0.15], [1.7, 1.25, -0.3, 0.1]].forEach(([r, rx, rz, speed], i) => {
    const pts = [];
    for (let k = 0; k <= 128; k++) pts.push(new THREE.Vector3(Math.cos((k / 128) * 2 * Math.PI) * r, 0, Math.sin((k / 128) * 2 * Math.PI) * r));
    const orbit = new THREE.Group();
    orbit.rotation.set(rx, 0, rz);
    orbit.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), ringMat));
    const sat = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 12), satMat);
    orbit.add(sat);
    world.add(orbit);
    sats.push({ sat, r, speed, phase: i * 2.1 });
  });

  // Distant stars.
  const starPos = new Float32Array(900 * 3);
  for (let i = 0; i < 900; i++) {
    const v = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(9 + Math.random() * 16);
    v.z = -Math.abs(v.z) - 4;
    v.toArray(starPos, i * 3);
  }
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 1.4, sizeAttenuation: false, transparent: true, opacity: 0.55 });
  const stars = new THREE.Points(new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(starPos, 3)), starMat);
  scene.add(stars);

  // Bloom
  const composer = new THREE.EffectComposer(renderer);
  composer.addPass(new THREE.RenderPass(scene, camera));
  const bloom = new THREE.UnrealBloomPass(new THREE.Vector2(1, 1), 0.38, 0.12, 0.34);
  composer.addPass(bloom);
  composer.addPass(new THREE.OutputPass());

  // Labels are plain HTML, positioned from the 3D pins every frame.
  const labels = route.map((r, i) => {
    const el = document.createElement("span");
    el.className = "pin pin-" + i;
    el.textContent = r[0];
    pinsEl.appendChild(el);
    return el;
  });

  // Start with the route facing the viewer.
  const home = { y: -80 * RAD, x: -12 * RAD };
  const spin = { y: 0, x: 0, vy: 0, vx: 0 };
  const view = { light: false, w: 1, h: 1, narrow: false };
  const tmp = new THREE.Vector3();
  const tmpN = new THREE.Vector3();

  function resize() {
    const r = canvas.getBoundingClientRect();
    view.w = Math.max(1, r.width);
    view.h = Math.max(1, r.height);
    view.narrow = view.w < 900;
    const dpr = Math.min(window.devicePixelRatio || 1, view.narrow ? 1.5 : 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(view.w, view.h, false);
    composer.setPixelRatio(dpr);
    composer.setSize(view.w, view.h);
    camera.aspect = view.w / view.h;
    camera.updateProjectionMatrix();
    const halfH = Math.tan(15 * RAD) * 5;
    const halfW = halfH * camera.aspect;
    if (view.narrow) {
      const s = Math.min(0.95, halfW * 1.04);
      world.scale.setScalar(s);
      world.position.set(0, halfH * 0.36, 0);
    } else {
      world.scale.setScalar(1.02);
      world.position.set(halfW * 0.47, halfH * 0.02, 0);
    }
    dotMat.uniforms.uSize.value = view.h * dpr * 0.0105 * world.scale.x;
    pinMat.uniforms.uSize.value = view.h * dpr * 0.034 * world.scale.x;
  }

  let dragging = false;
  let lastX = 0, lastY = 0, moved = 0;
  canvas.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = 0;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    spin.vy = dx * 0.005;
    spin.vx = dy * 0.004;
    spin.y += spin.vy;
    spin.x += spin.vx;
    moved += Math.abs(dx) + Math.abs(dy);
    if (moved > 120 && onSpin) onSpin();
  });
  const release = () => (dragging = false);
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  let running = false;
  let visible = true;
  let last = performance.now();
  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!still) uTime.value += dt;
    if (!dragging) {
      spin.y += spin.vy;
      spin.x += spin.vx;
      spin.vy *= 0.95;
      spin.vx *= 0.9;
      spin.x *= 0.97; // ease back to level
    }
    spin.x = Math.max(-0.7, Math.min(0.7, spin.x));
    const sway = still ? 0 : Math.sin(uTime.value * 0.16) * 0.22;
    globe.rotation.set(home.x + spin.x, home.y + spin.y + sway, 0);
    sats.forEach((s) => {
      const a = s.phase + uTime.value * s.speed;
      s.sat.position.set(Math.cos(a) * s.r, 0, Math.sin(a) * s.r);
    });

    if (view.light) renderer.render(scene, camera);
    else composer.render();

    // Place the labels.
    globe.updateMatrixWorld();
    for (let i = 0; i < labels.length; i++) {
      tmp.copy(pinVecs[i]).applyMatrix4(globe.matrixWorld);
      tmpN.copy(pinVecs[i]).transformDirection(globe.matrixWorld);
      const facing = tmpN.dot(tmp.clone().sub(camera.position).normalize().negate());
      tmp.project(camera);
      const x = (tmp.x * 0.5 + 0.5) * view.w, y = (-tmp.y * 0.5 + 0.5) * view.h;
      labels[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      labels[i].style.opacity = (Math.max(0, Math.min(1, (facing - 0.25) * 4)) * uIntro.value).toFixed(2);
    }
  }
  function sync() {
    const want = visible && !document.hidden;
    if (want && !running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    } else if (!want) running = false;
  }

  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", sync);
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; sync(); }).observe(canvas);
  sync();

  return {
    intro: uIntro,
    setTheme(light) {
      view.light = light;
      colors.bg.set(light ? "#e9ecfb" : "#05060f");
      colors.dot.set(light ? "#1b2f8f" : "#7fa8ff");
      colors.hot.set(light ? "#e0400f" : "#dff6ff");
      colors.rim.set(light ? "#8fa2ee" : "#2a4fe6");
      colors.route.set(light ? "#e0400f" : "#ff5b2e");
      stars.visible = !light;
      airMat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      airMat.uniforms.uPower.value = light ? 0.7 : 0.5;
      airMat.needsUpdate = true;
      ringMat.opacity = light ? 0.5 : 0.28;
      satMat.color.set(light ? "#0a0f2c" : "#dff6ff");
    },
  };
}

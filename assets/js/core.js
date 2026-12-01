// The particle core: one point cloud that morphs between six shapes as the page scrolls.
// Shapes: 0 portal tunnel, 1 rising spiral, 2 cluster lattice, 3 orbit rings, 4 constellation, 5 portal.
import * as THREE from "../vendor/three.module.min.js";

const TAU = Math.PI * 2;
const TUNNEL_RINGS = 18;
const TUNNEL_GAP = 0.5;

function gauss() {
  return (Math.random() + Math.random() + Math.random() + Math.random() - 2) / 2;
}

function buildShapes(n) {
  const shapes = Array.from({ length: 6 }, () => new Float32Array(n * 3));
  const put = (s, i, x, y, z) => {
    shapes[s][i * 3] = x;
    shapes[s][i * 3 + 1] = y;
    shapes[s][i * 3 + 2] = z;
  };

  // Seven nodes for the constellation, one per hackathon build.
  const nodes = [];
  for (let k = 0; k < 7; k++) {
    const a = (k / 7) * TAU;
    nodes.push([Math.cos(a) * 1.35, Math.sin(a * 2) * 0.35, Math.sin(a) * 1.35]);
  }

  for (let i = 0; i < n; i++) {
    const u = i / n;

    // 0: portal. A sharp gate ring in front (z > 0 marks it as fixed) and a tunnel of rings behind it.
    {
      const a = Math.random() * TAU;
      if (u < 0.2) {
        const r = 1.5 + gauss() * 0.004;
        put(0, i, Math.cos(a) * r, Math.sin(a) * r, 0.02);
      } else if (u < 0.92) {
        const k = Math.floor(Math.random() * TUNNEL_RINGS);
        const r = 1.42 + gauss() * 0.003;
        put(0, i, Math.cos(a) * r, Math.sin(a) * r, -(k + 0.5) * TUNNEL_GAP);
      } else {
        // Light streaks running down the tunnel at fixed angles.
        const lane = (Math.floor(Math.random() * 24) / 24) * TAU;
        put(0, i, Math.cos(lane) * 1.42, Math.sin(lane) * 1.42, -Math.random() * TUNNEL_RINGS * TUNNEL_GAP);
      }
    }

    // 1: spiral ribbon that widens as it climbs
    {
      const t = Math.random();
      const a = t * TAU * 3.2;
      const r = 0.45 + t * 0.8 + (Math.random() - 0.5) * 0.3;
      put(1, i, Math.cos(a) * r, -1.55 + t * 3.1 + gauss() * 0.03, Math.sin(a) * r);
    }

    // 2: lattice of nodes with links along the axes
    {
      const g = 5;
      const sp = 0.62;
      const off = ((g - 1) * sp) / 2;
      const c = [0, 1, 2].map(() => Math.floor(Math.random() * g));
      const p = c.map((v) => v * sp - off);
      if (Math.random() < 0.72) {
        put(2, i, p[0] + gauss() * 0.06, p[1] + gauss() * 0.06, p[2] + gauss() * 0.06);
      } else {
        const ax = Math.floor(Math.random() * 3);
        p[ax] = Math.random() * (g - 1) * sp - off;
        put(2, i, p[0], p[1], p[2]);
      }
    }

    // 3: a core with six tilted orbit rings
    {
      if (Math.random() < 0.12) {
        const v = new THREE.Vector3(gauss(), gauss(), gauss()).normalize().multiplyScalar(0.24);
        put(3, i, v.x, v.y, v.z);
      } else {
        const k = Math.floor(Math.random() * 6);
        const r = 0.6 + k * 0.19;
        const a = Math.random() * TAU;
        const v = new THREE.Vector3(Math.cos(a) * r, gauss() * 0.012, Math.sin(a) * r);
        v.applyEuler(new THREE.Euler(k * 0.55 + 0.3, 0, k * 0.9));
        put(3, i, v.x, v.y, v.z);
      }
    }

    // 4: constellation of seven nodes joined into a loop
    {
      const k = Math.floor(Math.random() * 7);
      const a = nodes[k];
      if (Math.random() < 0.62) {
        const v = new THREE.Vector3(gauss(), gauss(), gauss()).normalize().multiplyScalar(0.2 * Math.cbrt(Math.random()));
        put(4, i, a[0] + v.x, a[1] + v.y, a[2] + v.z);
      } else {
        const b = Math.random() < 0.7 ? nodes[(k + 1) % 7] : nodes[(k + 3) % 7];
        const t = Math.random();
        put(4, i, a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
      }
    }

    // 5: portal ring facing the viewer, with a faint spiral inside
    {
      if (Math.random() < 0.8) {
        const a = Math.random() * TAU;
        const b = Math.random() * TAU;
        const r = 1.5 + Math.cos(b) * 0.09 * Math.random();
        put(5, i, Math.cos(a) * r, Math.sin(a) * r, Math.sin(b) * 0.09);
      } else {
        const t = Math.random();
        const a = t * TAU * 4 + Math.floor(Math.random() * 3) * (TAU / 3);
        const r = 1.38 * Math.sqrt(t);
        put(5, i, Math.cos(a) * r, Math.sin(a) * r, -0.5 * (1 - t));
      }
    }
  }
  return shapes;
}

const VERT = /* glsl */ `
attribute vec3 p1;
attribute vec3 p2;
attribute vec3 p3;
attribute vec3 p4;
attribute vec3 p5;
attribute vec4 aRnd;
uniform float uProg;
uniform float uTime;
uniform float uSpin;
uniform float uTilt;
uniform float uTunnel;
uniform float uIntro;
uniform float uSize;
uniform float uAspect;
uniform float uPulse;
uniform vec2 uMouse;
varying float vMix;
varying float vFade;

float w(float q, float i) { return max(0.0, 1.0 - abs(q - i)); }

vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }
vec3 rotZ(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x - s * p.y, s * p.x + c * p.y, p.z); }

void main() {
  // Each point leaves for the next shape at its own moment.
  float fl = floor(uProg);
  float f = uProg - fl;
  float f2 = smoothstep(0.0, 1.0, clamp((f - aRnd.x * 0.35) / 0.65, 0.0, 1.0));
  float q = fl + f2;

  // The portal tunnel flows toward the viewer; its gate ring (z > 0) stays put.
  float w0 = w(q, 0.0);
  vec3 gate = position;
  float flows = step(position.z, 0.0);
  gate.z = mix(gate.z, -mod(-position.z - uTime * 0.28, uTunnel), flows);
  float depth = -gate.z / uTunnel;
  float tunnelFade = mix(1.0, smoothstep(0.0, 0.08, depth) * (1.0 - smoothstep(0.25, 1.0, depth)), flows);

  vec3 body = p1 * w(q, 1.0) + p2 * w(q, 2.0) + p3 * w(q, 3.0) + p4 * w(q, 4.0);
  vec3 facing = rotZ(gate * w0, uSpin * 0.25) + rotZ(p5 * w(q, 5.0), uSpin * 0.6);
  vec3 pos = rotY(body, uSpin + uTilt) + rotY(facing, uTilt * 0.5);

  // Scatter mid-flight, then settle.
  float mid = sin(f2 * 3.14159);
  pos += (aRnd.yzw - 0.5) * mid * 1.1;

  // Slow breathing.
  pos += 0.012 * (1.0 - w0) * vec3(sin(uTime * 0.7 + aRnd.y * 40.0), cos(uTime * 0.6 + aRnd.z * 40.0), sin(uTime * 0.5 + aRnd.w * 40.0));

  // A click sends a shell outward.
  float shell = smoothstep(0.35, 0.0, abs(length(pos) - uPulse * 3.0)) * (1.0 - uPulse);
  pos += normalize(pos + 0.0001) * shell * 0.35;

  // Intro: fly in from far away.
  vec3 far = normalize(aRnd.yzw - 0.5) * (5.0 + aRnd.x * 7.0);
  float arrive = smoothstep(0.0, 1.0, clamp(uIntro * 1.45 - aRnd.x * 0.45, 0.0, 1.0));
  pos = mix(far, pos, arrive);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mv;

  // The pointer pushes nearby points aside.
  vec2 d = clip.xy / clip.w - uMouse;
  d.x *= uAspect;
  float push = smoothstep(0.32, 0.0, length(d)) * 0.16;
  clip.xy += normalize(d + 0.00001) * push * clip.w * vec2(1.0 / uAspect, 1.0);

  gl_Position = clip;
  gl_PointSize = uSize * (0.55 + aRnd.x * 0.9) / -mv.z;
  vMix = clamp(pos.y * 0.33 + 0.5 + (aRnd.y - 0.5) * 0.35, 0.0, 1.0);
  vFade = arrive * (0.55 + 0.45 * aRnd.z) * mix(1.0, tunnelFade, w0);
}
`;

const FRAG = /* glsl */ `
precision mediump float;
uniform vec3 uColA;
uniform vec3 uColB;
uniform float uAlpha;
varying float vMix;
varying float vFade;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.08, d);
  if (a < 0.01) discard;
  gl_FragColor = vec4(mix(uColA, uColB, vMix), a * uAlpha * vFade);
}
`;

export function createCore(canvas, { count = 24000, still = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: "high-performance" });
  } catch (e) {
    return null;
  }
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  camera.position.z = 7;

  const shapes = buildShapes(count);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(shapes[0], 3));
  for (let s = 1; s < 6; s++) geo.setAttribute("p" + s, new THREE.BufferAttribute(shapes[s], 3));
  const rnd = new Float32Array(count * 4);
  for (let i = 0; i < rnd.length; i++) rnd[i] = Math.random();
  geo.setAttribute("aRnd", new THREE.BufferAttribute(rnd, 4));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 20);

  const uniforms = {
    uProg: { value: 0 },
    uTime: { value: 0 },
    uSpin: { value: 0 },
    uTilt: { value: 0 },
    uTunnel: { value: TUNNEL_RINGS * TUNNEL_GAP },
    uIntro: { value: 0 },
    uSize: { value: 10 },
    uAspect: { value: 1 },
    uPulse: { value: 1 },
    uAlpha: { value: 0.8 },
    uMouse: { value: new THREE.Vector2(9, 9) },
    uColA: { value: new THREE.Color("#6fe3ff") },
    uColB: { value: new THREE.Color("#8e7bff") },
  };
  const mat = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  scene.add(points);

  // Everything the page animates lives on this object.
  const state = { prog: 0, x: 0, y: 0, scale: 1, intro: 0, pulse: 1, tiltX: 0, tiltY: 0 };
  const pointer = { x: 9, y: 9, tx: 0, ty: 0 };
  let narrow = false;
  let running = true;
  let spin = 0;
  let last = performance.now();

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    uniforms.uAspect.value = w / h;
    uniforms.uSize.value = h * dpr * 0.021;
    narrow = w < 900;
  }
  resize();
  window.addEventListener("resize", resize);

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch") return;
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
      pointer.tx = pointer.x;
      pointer.ty = pointer.y;
    },
    { passive: true }
  );
  document.addEventListener("pointerleave", () => {
    pointer.x = 9;
    pointer.y = 9;
  });

  function frame(now) {
    if (!running) return;
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (!still) {
      uniforms.uTime.value += dt;
      spin += dt * 0.11;
    }
    state.tiltY += (pointer.tx * 0.35 - state.tiltY) * 0.05;
    state.tiltX += (-pointer.ty * 0.22 - state.tiltX) * 0.05;

    uniforms.uProg.value = state.prog;
    uniforms.uIntro.value = state.intro;
    uniforms.uPulse.value = state.pulse;
    uniforms.uSpin.value = spin;
    uniforms.uTilt.value = state.tiltY;
    uniforms.uMouse.value.set(pointer.x, pointer.y);

    const fit = narrow ? 0.78 : 1;
    points.position.set(narrow ? 0 : state.x, state.y, 0);
    points.scale.setScalar(state.scale * fit);
    points.rotation.x = 0.18 * Math.min(1, state.prog) * Math.min(1, 5 - state.prog) + state.tiltX;
    renderer.render(scene, camera);
  }
  requestAnimationFrame(frame);

  document.addEventListener("visibilitychange", () => {
    const on = !document.hidden;
    if (on && !running) {
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    } else if (!on) {
      running = false;
    }
  });

  return {
    state,
    colors: { a: uniforms.uColA.value, b: uniforms.uColB.value },
    setTheme(light) {
      mat.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
      uniforms.uAlpha.value = light ? 0.9 : 0.8;
      mat.needsUpdate = true;
    },
  };
}

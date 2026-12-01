// Small hand-built illustrations, returned as SVG strings. All motion is CSS (see site.css).

export const arrow = '<svg viewBox="0 0 20 10" width="20" height="10" aria-hidden="true"><path d="M0 5h17M13 1l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
export const trophy = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

const svg = (cls, box, body) => `<svg class="${cls}" viewBox="${box}" aria-hidden="true">${body}</svg>`;

/* ---------- Work tiles ---------- */
export function workViz(key) {
  if (key === "java") return '<div class="viz reel"><small>Java</small><span><b>11</b><b>17</b><b>21</b></span></div>';
  let b = "";
  if (key === "pods") {
    for (let r = 0; r < 3; r++) for (let c = 0; c < 8; c++) b += `<rect class="pod" x="${28 + c * 44}" y="${14 + r * 44}" width="28" height="28" rx="7"/>`;
  } else if (key === "packages") {
    b += '<rect class="soft" x="28" y="56" width="46" height="62" rx="7"/><path class="soft" d="M38 74h26M38 88h26M38 102h26"/>';
    b += '<path class="soft" d="M308 104h62a18 18 0 0 0 3-35 26 26 0 0 0-50-6 20 20 0 0 0-15 41z"/>';
    b += '<path class="soft" stroke-dasharray="3 6" d="M70 82 C 150 10, 250 10, 328 70"/>';
    for (let i = 0; i < 4; i++) b += `<rect class="parcel" style="--d:${i}" x="-6" y="-6" width="12" height="12" rx="3"/>`;
    b += '<text x="51" y="140" text-anchor="middle">On-prem</text><text x="340" y="140" text-anchor="middle">SaaS</text>';
  } else if (key === "dag") {
    const n = [[40, 75, 0], [135, 32, 1], [135, 118, 1], [230, 32, 2], [230, 118, 2], [315, 75, 3], [375, 75, 4]];
    const e = [[0, 1], [0, 2], [1, 3], [2, 4], [1, 4], [3, 5], [4, 5], [5, 6]];
    b += e.map(([a, c]) => `<path class="soft" d="M${n[a][0]} ${n[a][1]}L${n[c][0]} ${n[c][1]}"/>`).join("");
    b += n.map(([x, y, d]) => `<circle class="dag-node" style="--d:${d}" cx="${x}" cy="${y}" r="13"/>`).join("");
  } else if (key === "pipeline") {
    ["Data Factory", "Databricks", "Power BI"].forEach((t, i) => {
      b += `<rect class="soft" x="${8 + i * 140}" y="20" width="104" height="46" rx="10"/><text x="${60 + i * 140}" y="47" text-anchor="middle">${t}</text>`;
      if (i < 2) b += `<path class="flow" d="M${112 + i * 140} 43h36"/>`;
    });
    [26, 40, 32, 52, 46].forEach((h, i) => (b += `<rect class="bar-up" style="--d:${i}" x="${296 + i * 19}" y="${138 - h}" width="11" height="${h}" rx="3"/>`));
    b += '<path class="soft" d="M8 138h270" stroke-dasharray="2 7"/>';
  } else if (key === "scan") {
    [250, 190, 280, 160, 230].forEach((w, i) => {
      const y = 22 + i * 26;
      b += `<rect x="64" y="${y - 4}" width="${w}" height="8" rx="4" fill="var(--line-2)"/>`;
      b += `<path class="finding-x" style="--d:${i}" fill="none" stroke-width="2.5" stroke-linecap="round" d="M26 ${y - 6}l12 12M38 ${y - 6}l-12 12"/>`;
      b += `<path class="finding-ok" style="--d:${i}" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M25 ${y}l5 6 10-12"/>`;
    });
    b += '<path class="scanline" d="M16 8h368"/>';
  }
  return svg("viz", "0 0 400 150", b);
}

/* ---------- Hackathon builds ---------- */
export function buildArt(key) {
  let b = "";
  const L = (d, cls = "ln", extra = "") => `<path class="${cls}" pathLength="1" d="${d}" ${extra}/>`;
  if (key === "ledger") {
    b += '<rect class="ln" x="46" y="34" width="228" height="192" rx="14"/>' + L("M160 34v192", "thin") + L("M46 76h228", "thin");
    [70, 44, 86, 58].forEach((w, i) => {
      const y = 100 + i * 28;
      b += `<rect class="fill blink" style="--d:${i}" x="${148 - w}" y="${y}" width="${w}" height="10" rx="5"/>`;
      b += `<rect class="fill blink" style="--d:${i + 2}" x="172" y="${y}" width="${[58, 86, 44, 70][i]}" height="10" rx="5"/>`;
    });
    b += L("M118 212l14 14 28-32", "ln draw", 'style="--d:2"');
  } else if (key === "orbit") {
    b += L("M40 130 A120 54 0 1 1 280 130 A120 54 0 1 1 40 130", "thin");
    b += '<circle class="ln" cx="160" cy="130" r="46"/>' + L("M118 122q42-22 84 0M116 142q44 22 88 0M160 84v92", "thin");
    b += '<g class="orbit"><rect class="fill" x="-9" y="-6" width="18" height="12" rx="3"/><path class="ln" d="M-22 0h-10M22 0h10"/></g>';
    [0, 1, 2, 3, 4].forEach((i) => (b += L(`M${30 + i * 8} ${214 + i * 9}q130 -26 ${260 - i * 16} 0`, "thin")));
    [70, 130, 190, 250].forEach((x, i) => (b += `<circle class="fill blink" style="--d:${i}" cx="${x}" cy="${226 + (i % 2) * 14}" r="4"/>`));
  } else if (key === "tree") {
    const n = [[160, 42], [90, 118], [230, 118], [50, 204], [130, 204], [190, 204], [270, 204]];
    [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]].forEach(([a, c]) => (b += L(`M${n[a][0]} ${n[a][1]}L${n[c][0]} ${n[c][1]}`, "thin")));
    b += L(`M160 42L230 118L270 204`, "ln draw");
    n.forEach(([x, y], i) => (b += `<circle class="ln" cx="${x}" cy="${y}" r="11" fill="var(--bg)"/>`));
    b += '<circle class="fill blink" cx="130" cy="204" r="7"/><circle class="fill" cx="270" cy="204" r="6"/>';
  } else if (key === "gate") {
    b += '<rect class="ln" x="146" y="30" width="28" height="200" rx="8"/>' + L("M160 84v-22M160 198v-22", "thin");
    b += L("M16 96 C 56 56, 96 136, 146 96", "ln draw") + L("M174 96 C 214 56, 254 136, 304 96", "ln draw", 'style="--d:2"');
    b += L("M16 164 C 56 204, 96 124, 146 164", "thin draw", 'style="--d:1"') + L("M174 164 C 214 124, 254 204, 304 164", "thin draw", 'style="--d:3"');
    b += '<circle class="fill blink" cx="160" cy="96" r="6"/><circle class="fill blink" style="--d:3" cx="160" cy="164" r="6"/>';
  } else if (key === "wave") {
    [30, 62, 96, 54, 120, 150, 84, 132, 60, 104, 44, 78, 36].forEach((h, i) => (b += `<rect class="fill eq" style="--d:${i}" x="${38 + i * 19}" y="${150 - h / 2}" width="9" height="${h}" rx="4.5"/>`));
    b += L("M70 40h180", "thin");
    [70, 130, 190, 250].forEach((x, i) => (b += `<circle class="fill blink" style="--d:${i * 2}" cx="${x}" cy="40" r="7"/>`));
  } else if (key === "clause") {
    b += L("M60 28h110l40 40v164H60z", "ln") + L("M170 28v40h40", "ln");
    [96, 120, 144, 168, 192].forEach((y, i) => (b += L(`M82 ${y}h${[104, 84, 110, 70, 96][i]}`, "thin")));
    b += L("M256 70v120", "thin");
    [70, 130, 190].forEach((y, i) => (b += `<circle class="ln" cx="256" cy="${y}" r="12" fill="var(--bg)"/><circle class="fill blink" style="--d:${i * 3}" cx="256" cy="${y}" r="5"/>`));
    b += L("M212 100h32M212 160h32", "thin draw");
  } else if (key === "scope") {
    b += '<rect class="ln" x="28" y="38" width="264" height="184" rx="14"/>';
    b += L("M28 130h264M94 38v184M160 38v184M226 38v184", "thin");
    b += L("M40 160 H78 V96 H112 V160 H146 V96 H180 V160 H214 V96 H248 V160 H282", "ln draw");
    [78, 146, 214].forEach((x, i) => (b += `<path class="fill blink" style="--d:${i * 2}" d="M${x - 7} 52h14l-7 11z"/>`));
    b += '<path class="thin sweep" d="M30 44v172"/>';
  }
  return svg("art", "0 0 320 260", b);
}

/* ---------- Side projects ---------- */
export function projectViz(key) {
  let b = "";
  if (key === "grid") {
    const f = (x) => 66 - 24 * Math.sin(x / 30) - 9 * Math.sin(x / 11);
    let a = "", c = "";
    for (let x = 0; x <= 250; x += 6) a += (x ? "L" : "M") + x + " " + f(x).toFixed(1);
    for (let x = 250; x <= 400; x += 6) c += (x > 250 ? "L" : "M") + x + " " + f(x).toFixed(1);
    b += `<path d="${a} L250 130 L0 130Z" fill="currentColor" opacity=".14"/><path d="${a}" fill="none" stroke="currentColor" stroke-width="2.5"/>`;
    b += `<path d="${c}" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5 5" opacity=".8"/><path d="M250 6v120" stroke="var(--line-2)"/>`;
    b += `<circle class="pulse" cx="250" cy="${f(250).toFixed(1)}" r="6" fill="currentColor"/><circle cx="250" cy="${f(250).toFixed(1)}" r="4" fill="currentColor"/>`;
    b += '<text x="244" y="16" text-anchor="end">grid load</text><text x="256" y="16">forecast</text>';
  } else if (key === "air") {
    for (let r = 0; r < 5; r++) for (let c = 0; c < 19; c++) b += `<circle cx="${20 + c * 20}" cy="${14 + r * 22}" r="1.5" fill="var(--line-2)"/>`;
    [[60, 36, 0], [140, 80, 1], [200, 36, 0], [260, 58, 0], [320, 80, 1], [360, 36, 0]].forEach(([x, y, hot], i) => {
      const col = hot ? "var(--flare)" : "currentColor";
      b += `<circle class="pulse" style="--d:${i}" cx="${x}" cy="${y}" r="7" fill="none" stroke="${col}" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="4" fill="${col}"/>`;
    });
    b += '<text x="8" y="126">stations reporting, two over the hazard line</text>';
  } else if (key === "transit") {
    [["M10 30 H150 L190 70 H390", "#ff5a47", 9, 0], ["M10 86 H110 L150 46 H300 L340 86 H390", "#ffb23e", 11, -3], ["M60 118 V70 L100 22 H390", "#39c6b4", 13, -6]].forEach(([d, col, t, dl]) => {
      b += `<path d="${d}" fill="none" stroke="${col}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
      [0, -t / 2].forEach((o) => (b += `<circle class="train" r="5" style="offset-path:path('${d}');--t:${t}s;--dl:${dl + o}s"/>`));
    });
    [[150, 30], [190, 70], [150, 46], [300, 46], [100, 22], [60, 70]].forEach(([x, y]) => (b += `<circle cx="${x}" cy="${y}" r="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="1.5"/>`));
  } else if (key === "envs") {
    ["dev", "staging", "prod"].forEach((t, i) => {
      const x = 22 + i * 132;
      b += `<rect x="${x}" y="34" width="84" height="50" rx="10" fill="${i === 2 ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2"/>`;
      b += `<text x="${x + 42}" y="64" text-anchor="middle" style="font-size:12px;fill:${i === 2 ? "var(--bg)" : "var(--ink)"}">${t}</text>`;
      if (i < 2) b += `<path class="flow" d="M${x + 84} 59h48"/><circle class="packet" style="--dl:${i * 0.9}s" cx="${x + 84}" cy="59" r="4.5"/>`;
    });
    b += '<text x="22" y="112">every change ships through the same pipeline</text>';
  }
  return svg("viz", "0 0 400 130", b);
}

/* ---------- Certification emblems ---------- */
function poly(n, r, rot = 0, inner = 1) {
  const pts = [];
  const steps = inner === 1 ? n : n * 2;
  for (let i = 0; i < steps; i++) {
    const a = rot + (i * 2 * Math.PI) / steps;
    const rr = inner !== 1 && i % 2 ? r * inner : r;
    pts.push((60 + rr * Math.sin(a)).toFixed(1) + "," + (60 - rr * Math.cos(a)).toFixed(1));
  }
  return `<polygon points="${pts.join(" ")}"/>`;
}
const SHAPES = [
  () => poly(6, 54),
  () => '<path d="M60 6 106 20v36q0 36-46 58Q14 92 14 56V20z"/>',
  () => poly(12, 55, 0, 0.86),
  () => poly(8, 54, Math.PI / 8),
  () => poly(4, 56),
  () => '<circle cx="60" cy="60" r="52"/>',
  () => poly(5, 56),
  () => poly(8, 56, 0, 0.74),
  () => '<rect x="12" y="12" width="96" height="96" rx="22"/>',
  () => '<path d="M8 30h104v18a12 12 0 0 0 0 24v18H8V72a12 12 0 0 0 0-24z"/>',
  () => poly(7, 55),
];
export function emblem(code, i, hue, gold) {
  const shape = SHAPES[i % SHAPES.length]();
  const fill = gold ? "#ffc53d" : `hsl(${hue} 85% ${62 + (i % 3) * 6}%)`;
  const size = code.length > 6 ? 21 : code.length > 4 ? 25 : 31;
  return `<svg class="card-emblem" viewBox="0 0 120 120" aria-hidden="true">
    <g fill="${fill}">${shape}</g>
    <g transform="translate(60 60) scale(.8) translate(-60 -60)" fill="none" stroke="rgba(5,6,15,.55)" stroke-width="2.4" stroke-dasharray="${i % 2 ? "none" : "6 5"}">${shape}</g>
    <text x="60" y="${61 + size * 0.34}" text-anchor="middle" font-size="${size}" fill="#05060f">${code}</text>
  </svg>`;
}

export function seal(text) {
  const t = (text + " ✦ ").repeat(2);
  return `<svg class="seal" viewBox="0 0 120 120" role="img" aria-label="${text}">
    <defs><path id="sealPath" d="M60 60m-49 0a49 49 0 1 1 98 0a49 49 0 1 1-98 0"/></defs>
    <g class="ring"><text><textPath href="#sealPath" textLength="304" lengthAdjust="spacing">${t}</textPath></text></g>
    <path d="M60 36l7 15 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2z" fill="currentColor"/>
  </svg>`;
}

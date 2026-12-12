// One continuous hillside. Every object has a fixed home on a terrain tier; native scroll is the camera.
// Two compositions of the same world: `wide` (desktop, 1440 units across) and `tall` (phone, 600 across).
import CRESTS from './crests.js';
import { itemShadow, postShadow } from './hillside-shadows.js';
import { layoutSkyAnnouncements } from './sky-announcements.js?v=parallax';
import { placeTrailBoard } from './trail-boards.js?v=theme-note';

const A = 'assets/mvp/', P = A + 'props/', E = A + 'environment/', H_ = 'assets/hillside/';
// name: [src, intrinsic width, intrinsic height, optional ground line from the top]
const ART = {
  cloudLong: [E + 'atmosphere/cloud-long.webp', 1000, 181], cloudPuff: [E + 'atmosphere/cloud-puff.webp', 1000, 358], cloudWisp: [E + 'atmosphere/cloud-wisp.webp', 1000, 159],
  tower: [E + 'atmosphere/morganton-water-tower.webp', 587, 1000],
  watts: [H_ + 'watts.webp', 640, 394, 362], barn: [H_ + 'morganton-barn.webp', 700, 345], sphere: [H_ + 'sphere-monument.webp', 420, 394], tetra: [H_ + 'tetragranny.webp', 420, 411],
  gate: [H_ + 'fruit-circuit-gate.webp', 420, 345], pinwheel: [H_ + 'pixel-pinwheel.webp', 388, 420], pump: [H_ + 'drip-irrigation-pump.webp', 420, 373],
  crate: [H_ + 'harvest-crate.webp', 420, 238], solar: [H_ + 'leaf-solar-charger.webp', 420, 407], drawers: [H_ + 'component-drawers.webp', 420, 371],
  breadboard: [H_ + 'toast-breadboard.webp', 420, 331], battery: [H_ + 'bubble-tea-battery.webp', 405, 420],
  compost: [H_ + 'compost-monitor.webp', 420, 351], controller: [H_ + 'cookie-controller.webp', 420, 282],
  printer: [H_ + 'recipe-card-printer.webp', 420, 361],
  bit: [H_ + 'bit-master.webp', 480, 568], amp: [H_ + 'amp-master.webp', 451, 600], bite: [H_ + 'bite-master.webp', 480, 540],
  bench: [P + 'tables-v2/amp-bench.webp', 510, 270], desk: [P + 'tables-v2/bite-desk.webp', 430, 230], notice: [P + 'notice-frame.svg', 1180, 850],
  stem: [E + 'left-stem.svg', 280, 720], leafA: [E + 'left-leaf-a.svg', 240, 320], leafB: [E + 'right-leaf-a.svg', 240, 320],
};
// The end billboard is assembled from separate painted pieces, not the flat notice icon.
const BILLBOARD = {
  panel: [P + 'billboard-v2/billboard-panel.webp', 1600, 610],
  post: [P + 'billboard-v2/billboard-post.webp', 141, 1200],
  inside: { left: .105, top: .235, right: .885, bottom: .80 },
};
// Each hill: its painted crest (bottom faded out) over a seamless tile of the same grass, so the
// ground is textured all the way down. Both are generated from assets/mvp/environment/terrain-v2.
const STRIP = {
  edge: n => H_ + `terrain/${n}-edge.webp`, ground: n => H_ + `terrain/${n}-ground.webp`, tileAspect: 169 / 1600, fadeFrom: .793,
  base: { 'far-ridge-right': '#adbd68', 'middle-hill-left': '#6e904b', 'middle-hill-right': '#769853', 'near-bank': '#567949', 'front-bank': '#3c5a37' },
};
// Where things rest on a support: the middle of its painted top face, as a fraction of image height.
const SURFACE = { bench: .12, desk: .14 };

// Tier: strip art, approximate crest y, horizontal span (×W), mirrored or not, parallax depth.
// `pathW`: width of the route where this tier is the nearest surface; `via`: route points on this tier.
// `clearing`: a copy block placed at (x, y, w); `h` is its planned height. Every tier below moves by the
//   difference between real and planned height, so the gap after each clearing stays as designed
//   whatever the text does (long copy, an open FAQ, text zoom).
//   `gap` reserves ground after an added clearing, before the next painted hill rises over it.
//   `in`/`out` say where along its top/bottom edge the route enters and leaves.
// `sign`: the sponsor billboard, standing just past the info clearing; `ground` is where its posts stand.
//   However tall its logos make it, every tier after it moves down to keep the ground below it clear.
// Items: x is the centre; base at `ground` (absolute y, moves with its tier) or crest + `sink`.
//   `on` sets an item on a support item's top surface, offset by `dx` (and down by `sink`). `bed` is worked ground
//   (soil or trodden grass) under a station.
const LAYOUTS = {
  wide: {
    W: 1440,
    clouds: [['cloudWisp', 470, 30, 440], ['cloudLong', 1080, 60, 640], ['cloudPuff', 760, 240, 230], ['cloudPuff', 1350, 260, 290],
      ['cloudWisp', 1240, 470, 300], ['cloudLong', 770, 600, 300]],
    tiers: [
      { id: 'ridge', strip: 'far-ridge-right', crest: 650, span: 1.2, depth: .22, items: [
        { a: 'tower', x: 770, w: 104, sink: 16 }, { a: 'watts', x: 1100, w: 500, sink: 16 } ] },
      { id: 'meadow', strip: 'middle-hill-left', crest: 770, span: 1.1, flip: true, depth: .09, items: [
        { a: 'pinwheel', x: 1390, w: 84, sink: 18, cls: 'sway slow' } ] },
      { id: 'gate', strip: 'near-bank', crest: 918, pathW: 30, via: [[884, 918], [876, 970]],
        clearing: { copy: 'about', x: 140, y: 1040, w: 1160, h: 0, gap: 140, in: .9, out: .5 }, items: [
        { a: 'gate', x: 880, w: 172, sink: 30 } ] },
      { id: 'themeStop', strip: 'middle-hill-left', crest: 1080, span: 1.2, pathW: 42,
        trail: { kind: 'theme', x: 370, w: 600, ground: 1250, gap: -120 },
        signpost: { x: 1090, w: 460 }, items: [] },
      { id: 'sphere', strip: 'middle-hill-right', crest: 1075, span: 1.15, pathW: 46, via: [[592, 1135], [590, 1200], [650, 1265]], items: [
        { a: 'sphere', x: 1215, w: 250, sink: 62 } ] },
      { id: 'garden', strip: 'near-bank', crest: 1250, span: 1.25, flip: true, pathW: 70, via: [[720, 1310]],
        clearing: { copy: 'societal-impact', x: 800, y: 1350, w: 500, h: 350, in: .14, out: .3 }, items: [
        { a: 'bed', kind: 'soil', x: 255, ground: 1592, w: 300, h: 56 },
        { a: 'solar', x: 105, w: 130, ground: 1550 }, { a: 'pump', x: 330, w: 170, ground: 1600, id: 'pump' },
        { a: 'crate', x: 475, w: 150, ground: 1590 }, { a: 'bit', x: 620, w: 220, ground: 1655 },
        { a: 'plant', x: -20, top: 1700, h: 380 } ] },

      { id: 'barn', strip: 'middle-hill-left', crest: 2000, span: 1.2, pathW: 82, via: [[870, 2060], [905, 2150]], items: [
        { a: 'barn', x: 1215, w: 420, sink: 40 } ] },
      { id: 'workshop', strip: 'near-bank', crest: 2150, span: 1.2, pathW: 92, via: [[1000, 2250], [975, 2390]],
        clearing: { copy: 'amp', x: 420, y: 2490, w: 600, h: 322, in: .86, out: .2 }, items: [
        { a: 'bed', kind: 'trodden', x: 520, ground: 2370, w: 820, h: 100 },
        { a: 'bench', x: 480, w: 340, ground: 2370, id: 'bench' },
        { on: 'bench', a: 'drawers', dx: -95, w: 100 }, { on: 'bench', a: 'breadboard', dx: 50, w: 115, sink: 5, id: 'breadboard' },
        { a: 'amp', x: 770, w: 210, ground: 2410 },
        { a: 'plant', x: 1300, top: 2470, h: 420, flip: true } ] },

      { id: 'lane', strip: 'middle-hill-right', crest: 3030, span: 1.2, pathW: 100, via: [[540, 3080], [480, 3190]], items: [
        { a: 'tetra', x: 190, w: 300, sink: 78 } ] },
      { id: 'play', strip: 'near-bank', crest: 3180, span: 1.25, flip: true, pathW: 110,
        clearing: { copy: 'bite', x: 140, y: 3300, w: 520, h: 295, in: .6, out: .7 }, items: [
        { a: 'bed', kind: 'trodden', x: 1140, ground: 3480, w: 560, h: 90 },
        { a: 'desk', x: 1060, w: 320, ground: 3470, id: 'desk' },
        { on: 'desk', a: 'controller', dx: -80, w: 105, sink: 7 }, { on: 'desk', a: 'printer', dx: 70, w: 92 },
        { a: 'bite', x: 1265, w: 195, ground: 3505 } ] },

      { id: 'fieldBack', strip: 'middle-hill-left', crest: 3900, span: 1.2, pathW: 114, via: [[600, 3950], [760, 4060]], items: [
        { a: 'pinwheel', x: 1240, w: 80, sink: 22, cls: 'sway slow' } ] },
      { id: 'field', strip: 'near-bank', crest: 4050, span: 1.25, pathW: 116, via: [[900, 4150]],
        clearing: { copy: 'ai', x: 800, y: 4250, w: 500, h: 400, in: .2, out: .5 }, items: [
        { a: 'bed', kind: 'trodden', x: 360, ground: 4300, w: 560, h: 90 },
        { a: 'crate', x: 170, w: 150, ground: 4300 }, { a: 'compost', x: 360, w: 150, ground: 4300 },
        { a: 'printer', x: 545, w: 125, ground: 4295 } ] },

      { id: 'galleryStop', strip: 'middle-hill-right', crest: 4780, span: 1.2, pathW: 116,
        trail: { kind: 'gallery', x: 720, w: 920, ground: 5690, gap: 110 }, items: [] },
      { id: 'quiet', strip: 'middle-hill-left', crest: 4900, span: 1.2, pathW: 120, via: [[600, 4950], [700, 5040]], items: [
        { a: 'solar', x: 1230, w: 115, sink: 30 } ] },
      { id: 'info', strip: 'near-bank', crest: 5030, span: 1.3, pathW: 130,
        clearing: { copy: 'details', x: 200, y: 5140, w: 1040, h: 648, in: .5, out: .5 }, items: [
        { a: 'printer', x: 1340, w: 120, ground: 5330 }, { a: 'plant', x: -150, top: 5380, h: 420 } ] },

      { id: 'answers', strip: 'middle-hill-left', crest: 5900, span: 1.3, pathW: 134,
        clearing: { copy: 'answers', x: 200, y: 6040, w: 1040, h: 0, gap: 260, in: .5, out: .5 }, items: [] },

      { id: 'gatherBack', strip: 'middle-hill-right', crest: 6080, span: 1.2, pathW: 140, sign: { copy: 'footer', x: 340, w: 760, ground: 6110 }, items: [
        { a: 'crate', x: 110, w: 140, sink: 40 }, { a: 'pinwheel', x: 1340, w: 84, sink: 24, cls: 'sway slow' } ] },
      { id: 'gather', strip: 'near-bank', crest: 6210, span: 1.3, flip: true, pathW: 150,
        clearing: { copy: 'finale', x: 370, y: 6530, w: 700, h: 202, in: .5, out: .5 }, items: [] },

      { id: 'end', strip: 'front-bank', crest: 6890, span: 1.3, pathW: 160, items: [] },
    ],
  },
  tall: {
    W: 600,
    clouds: [['cloudPuff', 550, 740, 170], ['cloudLong', 115, 653, 275], ['cloudPuff', 525, 640, 170]],
    tiers: [
      { id: 'ridge', strip: 'far-ridge-right', crest: 900, span: 1.9, depth: .2, items: [
        { a: 'tower', x: 140, w: 84, sink: 5 }, { a: 'watts', x: 390, w: 366, sink: 15 } ] },
      { id: 'meadow', strip: 'middle-hill-left', crest: 1015, span: 1.9, flip: true, depth: .08, items: [
        { a: 'pinwheel', x: 80, w: 60, sink: 12, cls: 'sway slow' } ] },
      { id: 'gate', strip: 'near-bank', crest: 1172, span: 1.9, pathW: 24, via: [[332, 1180], [332, 1210]],
        clearing: { copy: 'about', x: 50, y: 1280, w: 500, h: 0, gap: 120, in: .6, out: .5 }, items: [
        { a: 'gate', x: 330, w: 140, sink: 22 } ] },
      { id: 'themeStop', strip: 'middle-hill-left', crest: 1300, span: 2, pathW: 32,
        trail: { kind: 'theme', x: 300, w: 530, ground: 1740, gap: 100 },
        signpost: { x: 300, w: 500 }, items: [] },
      { id: 'sphere', strip: 'middle-hill-right', crest: 1220, span: 2, pathW: 36, via: [[392, 1190], [414, 1240]], items: [
        { a: 'sphere', x: 510, w: 134, sink: 40 } ] },
      { id: 'garden', strip: 'near-bank', crest: 1340, span: 2.1, flip: true, pathW: 54, via: [[488, 1325], [516, 1440]],
        clearing: { copy: 'societal-impact', x: 50, y: 1600, w: 500, h: 620, in: .8, out: .66 }, items: [
        { a: 'bed', kind: 'soil', x: 109, ground: 1430, w: 163, h: 44 },
        { a: 'pump', x: 123, w: 111, ground: 1430, id: 'pump' }, { a: 'crate', x: 242, w: 98, ground: 1440 },
        { a: 'bit', x: 375, w: 146, ground: 1453 } ] },

      { id: 'barn', strip: 'middle-hill-left', crest: 2420, span: 2, pathW: 60, via: [[400, 2380], [474, 2520]], items: [
        { a: 'barn', x: 158, w: 235, sink: 24 } ] },
      { id: 'workshop', strip: 'near-bank', crest: 2560, span: 2, pathW: 70, via: [[505, 2640]],
        clearing: { copy: 'amp', x: 50, y: 2800, w: 500, h: 500, in: .72, out: .4 }, items: [
        { a: 'bed', kind: 'trodden', x: 217, ground: 2658, w: 395, h: 56 },
        { a: 'bench', x: 147, w: 208, ground: 2654, id: 'bench' }, { on: 'bench', a: 'drawers', dx: -55, w: 68 },
        { on: 'bench', a: 'breadboard', dx: 42, w: 74, sink: 3, id: 'breadboard' }, { a: 'amp', x: 334, w: 138, ground: 2665 } ] },

      { id: 'lane', strip: 'middle-hill-right', crest: 3560, span: 2, pathW: 80, via: [[245, 3510], [154, 3660]], items: [
        { a: 'tetra', x: 435, w: 175, sink: 50 } ] },
      { id: 'play', strip: 'near-bank', crest: 3700, span: 2.1, flip: true, pathW: 90, via: [[105, 3770], [161, 3900]],
        clearing: { copy: 'bite', x: 50, y: 3970, w: 500, h: 620, in: .38, out: .48 }, items: [
        { a: 'bed', kind: 'trodden', x: 380, ground: 3815, w: 395, h: 56 },
        { a: 'desk', x: 457, w: 216, ground: 3810, id: 'desk' },
        { on: 'desk', a: 'controller', dx: -52, w: 74, sink: 5 }, { on: 'desk', a: 'printer', dx: 47, w: 65 },
        { a: 'bite', x: 264, w: 142, ground: 3820 } ] },

      { id: 'fieldBack', strip: 'middle-hill-left', crest: 4820, span: 2, pathW: 94, via: [[310, 4760], [370, 4870]], items: [
        { a: 'pinwheel', x: 508, w: 76, sink: 18, cls: 'sway slow' } ] },
      { id: 'field', strip: 'near-bank', crest: 4960, span: 2.1, pathW: 96, via: [[490, 5010]],
        clearing: { copy: 'ai', x: 50, y: 5180, w: 500, h: 560, in: .72, out: .5 }, items: [
        { a: 'bed', kind: 'trodden', x: 200, ground: 5040, w: 364, h: 56 },
        { a: 'solar', x: 84, w: 105, ground: 5035 }, { a: 'crate', x: 195, w: 107, ground: 5044 },
        { a: 'compost', x: 313, w: 105, ground: 5038 } ] },

      { id: 'galleryStop', strip: 'middle-hill-right', crest: 5840, span: 2, pathW: 98,
        trail: { kind: 'gallery', x: 300, w: 560, ground: 6520, gap: 40 }, items: [] },
      { id: 'quiet', strip: 'middle-hill-left', crest: 5940, span: 2, pathW: 100, via: [[260, 5980], [300, 6060]], items: [] },
      { id: 'info', strip: 'near-bank', crest: 6080, span: 2.1, pathW: 110,
        clearing: { copy: 'details', x: 40, y: 6190, w: 520, h: 1280, in: .5, out: .5 }, items: [] },

      { id: 'answers', strip: 'middle-hill-left', crest: 7500, span: 2.1, pathW: 116,
        clearing: { copy: 'answers', x: 40, y: 7610, w: 520, h: 0, gap: 180, in: .5, out: .5 }, items: [] },

      { id: 'gatherBack', strip: 'middle-hill-right', crest: 7640, span: 2, pathW: 120, sign: { copy: 'footer', x: 50, w: 500, ground: 7690 }, items: [] },
      { id: 'gather', strip: 'near-bank', crest: 7760, span: 2.1, flip: true, pathW: 130,
        clearing: { copy: 'finale', x: 50, y: 8080, w: 500, h: 410, in: .5, out: .5 }, items: [] },

      { id: 'end', strip: 'front-bank', crest: 8680, span: 2.1, pathW: 140, items: [] },
    ],
  },
};

const svg = document.getElementById('world-art');
const clouds = document.getElementById('clouds');
const landscape = document.getElementById('landscape');
const world = document.querySelector('.world');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let s = 1, depthGroups = [], lastDepth = null, roofTop = 0, gateTop = 0;

const r1 = n => Math.round(n * 10) / 10;
const tierGeom = (t, W) => {
  const span = t.span || 1, tw = W * span, left = (W - tw) / 2;
  return { tw, left, th: tw * CRESTS[t.strip].aspect, y: t.crest - .16 * tw };
};
function crestY(t, x, W) {
  const g = tierGeom(t, W), prof = CRESTS[t.strip].crest;
  let u = (x - g.left) / g.tw; if (t.flip) u = 1 - u;
  const i = Math.max(0, Math.min(prof.length - 1.001, u * 48)), f = i - Math.floor(i);
  return g.y + (prof[Math.floor(i)] * (1 - f) + prof[Math.ceil(i)] * f) * g.tw;
}
// Deterministic randomness, so the scattered detail is identical on every visit and re-layout.
function rng(seed) {
  return () => {
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const hash = str => [...str].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619), 2166136261);

// Catmull-Rom through the points, as cubic Béziers.
function controls(p, closed) {
  const n = p.length, at = i => closed ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))], segs = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const [a, b, c, e] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    segs.push([b, [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6], c]);
  }
  return segs;
}
function smooth(p, closed) {
  return `M${p[0].map(r1)}` + controls(p, closed).map(([, c1, c2, c]) => `C${c1.map(r1)} ${c2.map(r1)} ${c.map(r1)}`).join('') + (closed ? 'Z' : '');
}
// Points along the same curve, for keeping scattered detail off the path.
function sample(p, per = 8, segments = controls(p)) {
  const out = [];
  for (const [b, c1, c2, c] of segments) for (let k = 0; k < per; k++) {
    const t = k / per, u = 1 - t;
    out.push([0, 1].map(i => u * u * u * b[i] + 3 * u * u * t * c1[i] + 3 * u * t * t * c2[i] + t * t * t * c[i]));
  }
  return out;
}
// The route as a walk: each dense point with its unit normal and the distance travelled to it.
function walk(p, segments) {
  const pts = sample(p, 24, segments);
  let d = 0;
  return pts.map((q, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    if (i) d += Math.hypot(q[0] - pts[i - 1][0], q[1] - pts[i - 1][1]);
    return { p: q, n: [-(b[1] - a[1]) / len, (b[0] - a[0]) / len], t: [(b[0] - a[0]) / len, (b[1] - a[1]) / len], d };
  });
}
// Interpolate x along downhill y. Unlike uniform Catmull-Rom, this cannot loop
// back uphill when two nearby waypoints are followed by a long clearing.
function routeControls(points) {
  const dy = points.slice(1).map((p, i) => p[1] - points[i][1]);
  const slopes = dy.map((h, i) => (points[i + 1][0] - points[i][0]) / h);
  const tangents = points.map((p, i) => {
    if (!i) return slopes[0];
    if (i === points.length - 1) return slopes[i - 1];
    const a = slopes[i - 1], b = slopes[i];
    if (a * b <= 0) return 0;
    const wa = 2 * dy[i] + dy[i - 1], wb = dy[i] + 2 * dy[i - 1];
    return (wa + wb) / (wa / a + wb / b);
  });
  return dy.map((h, i) => {
    const a = points[i], b = points[i + 1];
    return [a, [a[0] + tangents[i] * h / 3, a[1] + h / 3], [b[0] - tangents[i + 1] * h / 3, b[1] - h / 3], b];
  });
}
// Contiguous stretches of the walk inside the band y0..y1.
function runsIn(steps, y0, y1) {
  const runs = [];
  let cur = null;
  for (const st of steps) {
    if (st.p[1] < y0 || st.p[1] > y1) { cur = null; continue; }
    if (!cur) runs.push(cur = []);
    cur.push(st);
  }
  return runs.filter(r => r.length > 1);
}
// Broad, quiet changes in width, rather than a repeated scalloped edge.
const wobble = (d, seed) => Math.sin(d / 137 + seed) * .65 + Math.sin(d / 53 + seed * 2.7) * .25 + Math.sin(d / 19 + seed * 5.1) * .1;
// The trail as a filled ribbon whose two edges wander independently, with rounded ends.
function ribbon(run, w, seed, amp) {
  const half = (st, side) => (st.w || w) / 2 * (1 + amp * wobble(st.d, seed + side * 9));
  const at = (st, dx, dy, r) => [st.p[0] + dx * r, st.p[1] + dy * r];
  const L = run.map(st => at(st, st.n[0], st.n[1], half(st, 0)));
  const R = run.map(st => at(st, -st.n[0], -st.n[1], half(st, 1))).reverse();
  const cap = (st, r, sign) => [1, 2, 3].map(k => {
    const a = k / 4 * Math.PI, c = Math.cos(a), sn = Math.sin(a);
    return at(st, sign * (st.n[0] * c + st.t[0] * sn), sign * (st.n[1] * c + st.t[1] * sn), r);
  });
  const first = run[0], last = run[run.length - 1];
  return smooth([...L, ...cap(last, (last.w || w) / 2, 1), ...R, ...cap(first, (first.w || w) / 2, -1)], true);
}
// The earth is painted into the meadow: a translucent dry edge, one pale surface,
// and a shared gouache texture. No enclosing ink line or raised inner stripe.
const EARTH = '#eee3c9', SHOULDER = '#bcba8a';
function earthLayers(shape, reference = false) {
  const geometry = reference ? `use href="#${shape}"` : `path d="${shape}"`;
  return {
    ink: `<${geometry} fill="none" stroke="${SHOULDER}" stroke-width="12" stroke-linejoin="round" opacity=".28"/>`,
    rim: `<${geometry} fill="${EARTH}"/>`,
    centre: `<${geometry} fill="url(#trail-earth)" opacity=".82"/>`,
  };
}
function trailDetail(run, w, rand, clear) {
  const out = { detail: '' };
  if (run[run.length - 1].d - run[0].d < w) return out;
  // Small flat flecks and soft grass tips break up the meeting of earth and meadow.
  const span = Math.max(10, w * .9);
  let next = run[0].d + rand() * span;
  for (const st of run) {
    if (st.d < next) continue;
    next = st.d + span * (.6 + rand() * .9);
    if (!clear(st.p[0], st.p[1], w)) continue;
    const r = rand();
    if (r < .35) {
      const off = (rand() - .5) * w * .55;
      const x = st.p[0] + st.n[0] * off, y = st.p[1] + st.n[1] * off, r = Math.max(1.5, w * (.018 + rand() * .025));
      out.detail += `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(r)}" ry="${r1(r * .45)}" fill="#baa77e" opacity=".5"/>`;
    } else if (r < .75) {
      const side = rand() < .5 ? -1 : 1, off = side * w / 2 * (.86 + rand() * .1);
      out.detail += vergeGrass(st.p[0] + st.n[0] * off, st.p[1] + st.n[1] * off + 3, Math.min(23, Math.max(9, w * .23)) * (.75 + rand() * .45), rand);
    }
  }
  return out;
}
// An irregular rounded clearing around a rectangle — drawn ground, not a cut-out card.
// It traces a rounded rectangle just outside the padded text box and only ever wobbles outward,
// so any aspect ratio (a tall phone FAQ included) keeps every line of text on the ground.
function clearingShape([x0, y0, x1, y1], seed) {
  const e = 14, X0 = x0 - e, Y0 = y0 - e, X1 = x1 + e, Y1 = y1 + e;
  const r = Math.min(120, (X1 - X0) / 3, (Y1 - Y0) / 3), step = 110, pts = [];
  const jitter = k => { const v = Math.sin(k * 12.9898 + seed * 78.233) * 43758.5453; return (v - Math.floor(v)) * 10; };
  const push = (x, y, nx, ny) => { const j = jitter(pts.length); pts.push([x + nx * j, y + ny * j]); };
  // corner centres and the angle each corner's arc starts at, walking clockwise from top-left
  const corners = [[X0 + r, Y0 + r, Math.PI], [X1 - r, Y0 + r, -Math.PI / 2], [X1 - r, Y1 - r, 0], [X0 + r, Y1 - r, Math.PI / 2]];
  corners.forEach(([cx, cy, a], i) => {
    for (const t of [0, .5]) { const ang = a + t * Math.PI / 2; push(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, Math.cos(ang), Math.sin(ang)); }
    const [nx, ny, na] = corners[(i + 1) % 4], end = a + Math.PI / 2;
    const sx = cx + Math.cos(end) * r, sy = cy + Math.sin(end) * r, tx = nx + Math.cos(na) * r, ty = ny + Math.sin(na) * r;
    const n = Math.max(1, Math.round(Math.hypot(tx - sx, ty - sy) / step));
    for (let k = 0; k < n; k++) push(sx + (tx - sx) * k / n, sy + (ty - sy) * k / n, Math.cos(end), Math.sin(end));
  });
  return smooth(pts, true);
}
// A loose organic blob, for beds of soil and trodden grass.
function blob(cx, cy, rx, ry, rand) {
  const pts = [];
  for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2, j = .88 + rand() * .2; pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]); }
  return smooth(pts, true);
}
// Align the painted base to the hill without cropping pixels below it (e.g. the steps).
function heightAboveGround(a, w) {
  const [, iw, ih, baseline = ih] = ART[a];
  return w * baseline / iw;
}
const img = (a, x, y, w, extra = '') => {
  const [src, iw, ih] = ART[a], h = w * ih / iw;
  return `<image href="${src}" x="${r1(x - w / 2)}" y="${r1(y - heightAboveGround(a, w))}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none" ${extra}/>`;
};

// Hand-drawn ground detail, in the artwork's own palette and ink.
const GREENS = ['#6A994E', '#A7C957', '#86ad4f', '#4f7a3f'];
// Unoutlined brush tips at path edges blend with the painted grass underneath.
function vergeGrass(x, y, size, rand) {
  let d = '';
  for (let i = 0; i < 3; i++) {
    const bx = x + (i - 1) * size * .22, h = size * (.45 + rand() * .55), lean = (rand() - .5) * size * .8;
    d += `M${r1(bx - size * .08)},${r1(y)}Q${r1(bx + lean * .2)},${r1(y - h * .6)} ${r1(bx + lean)},${r1(y - h)}Q${r1(bx + lean * .25 + size * .1)},${r1(y - h * .35)} ${r1(bx + size * .09)},${r1(y)}Z`;
  }
  return `<path d="${d}" fill="${['#80994f', '#9aaf65', '#627f47'][Math.floor(rand() * 3)]}" opacity=".85"/>`;
}
function tuft(x, y, size, rand) {
  const n = 4 + Math.floor(rand() * 3), sw = Math.max(1.2, size * .045);
  let d = '';
  for (let i = 0; i < n; i++) {
    const bx = x + (i - (n - 1) / 2) * size * .16, lean = (rand() - .5) * size * .55 + (i - (n - 1) / 2) * size * .08;
    const h = size * (.55 + rand() * .5), half = size * .065;
    d += `M${r1(bx - half)},${r1(y)}Q${r1(bx + lean * .3)},${r1(y - h * .55)} ${r1(bx + lean)},${r1(y - h)}Q${r1(bx + lean * .2)},${r1(y - h * .45)} ${r1(bx + half)},${r1(y)}Z`;
  }
  return `<path d="${d}" fill="${GREENS[Math.floor(rand() * GREENS.length)]}" stroke="var(--ink)" stroke-width="${r1(sw)}" stroke-linejoin="round"/>`;
}
function flower(x, y, r, rand) {
  const color = ['#F8F4EA', '#E5C0AE', '#D7988C', '#F6D86B'][Math.floor(rand() * 4)], sw = Math.max(1, r * .22);
  let petals = '';
  for (let k = 0; k < 5; k++) { const a = k / 5 * Math.PI * 2 + rand(); petals += `<circle cx="${r1(x + Math.cos(a) * r * .85)}" cy="${r1(y - r * 1.6 + Math.sin(a) * r * .85)}" r="${r1(r * .62)}"/>`; }
  return `<path d="M${r1(x)},${r1(y)}q${r1(r * .3)},${r1(-r * .8)} 0,${r1(-r * 1.6)}" fill="none" stroke="var(--ink)" stroke-width="${r1(sw)}"/>`
    + `<g fill="${color}" stroke="var(--ink)" stroke-width="${r1(sw)}">${petals}</g><circle cx="${r1(x)}" cy="${r1(y - r * 1.6)}" r="${r1(r * .42)}" fill="${color === '#F6D86B' ? '#D7988C' : '#F6D86B'}" stroke="var(--ink)" stroke-width="${r1(sw)}"/>`;
}
const stone = (x, y, r, rand) => `<ellipse cx="${r1(x)}" cy="${r1(y - r * .45)}" rx="${r1(r)}" ry="${r1(r * (.5 + rand() * .2))}" fill="${rand() < .5 ? '#cfc6ad' : '#b9b092'}" stroke="var(--ink)" stroke-width="${r1(Math.max(1, r * .18))}"/>`;

// Grass at the feet of each painting, in its own coordinates. Keep doors,
// steps and the space between the gateposts clear.
const grassAtBase = {
  watts: [[38,368,21], [70,368,14], [262,368,15], [352,368,19], [378,368,12], [512,368,17], [608,368,20]],
  barn: [[32,313,30], [77,317,13], [231,320,18], [310,318,28], [340,318,14], [504,318,18], [670,325,28]],
  tower: [[49,997,66], [312,987,43], [520,999,63]],
  gate: [[51,322,39], [100,319,19], [386,319,36]],
  pinwheel: [[178,408,54]],
  sphere: [[25,365,28], [98,375,13], [253,388,18], [397,393,26]],
  tetra: [[9,390,29], [69,388,17], [289,389,21], [410,389,31]],
  solar: [[138,394,45], [287,394,22]],
  crate: [[45,199,39], [375,189,28]],
  pump: [[397,336,35]],
  printer: [[56,318,29], [382,321,32]],
  compost: [[75,270,38], [354,274,29]],
  bench: [[40,270,23], [462,270,20]],
  desk: [[49,230,19], [385,230,22]],
  bit: [[93,573,43], [332,566,25]],
  amp: [[97,603,44], [357,599,30]],
  bite: [[78,544,38], [401,535,26]],
};

function rootIn(a, x, y, w, rand) {
  const scale = w / ART[a][1], top = y - heightAboveGround(a, w);
  return (grassAtBase[a] || []).map(([u, v, size]) =>
    tuft(x - w / 2 + u * scale, top + v * scale, size * scale, rand)
  ).join('');
}

function placeCopy(name, x, y, w) {
  const el = document.querySelector(`[data-copy="${name}"]`);
  // Keep text and carousels centered in their clearings on ultrawide screens.
  const width = w * (name === 'footer' ? s : Math.min(s, 1.25));
  Object.assign(el.style, { left: `${x * s + (w * s - width) / 2}px`, top: `${y * s}px`, width: `${width}px` });
  return el.offsetHeight / s;
}

// Keep HTML inside the recessed face. An empty sponsor board keeps its natural
// painted aspect ratio on a phone instead of stretching its timber into a tall slab.
function placeSign(sign, sh, W, minTop = 0) {
  const pad = 12, post = W > 1000 ? 130 : 110, ground = sign.ground + sh;
  const face = BILLBOARD.inside, fw = face.right - face.left, fh = face.bottom - face.top;
  const iw = Math.min((sign.w + pad * 2) / fw, W - 16);
  const ix = sign.x + sign.w / 2 - iw / 2, contentX = ix + iw * face.left + pad;
  const contentW = iw * fw - pad * 2;
  const el = document.querySelector(`[data-copy="${sign.copy}"]`);
  const empty = !el.children.length && !el.textContent.trim();
  const sponsorBoard = el.classList.contains('sponsor-billboard');
  const naturalHeight = iw * BILLBOARD.panel[2] / BILLBOARD.panel[1];
  const topInset = sponsorBoard ? iw * .10 : naturalHeight * face.top;
  const bottomInset = sponsorBoard ? iw * .08 : naturalHeight * (1 - face.bottom);
  el.style.minHeight = empty || sponsorBoard ? `${Math.max(1, naturalHeight - topInset - bottomInset - pad * 2) * s}px` : '';
  const h = placeCopy(sign.copy, contentX, 0, contentW);
  const ih = Math.max(naturalHeight, sponsorBoard ? h + pad * 2 + topInset + bottomInset : (h + pad * 2) / fh), iy = Math.max(ground - post - ih, minTop);
  const footing = iy + ih + post;
  placeCopy(sign.copy, contentX, iy + (sponsorBoard ? topInset : ih * face.top) + pad, contentW);
  return { ix, iy, iw, ih, ground: footing, box: [ix, iy, ix + iw, footing] };
}

// The phone and desktop paths have different lengths. Keep the same section
// under the header when a rotation changes the width of the illustration.
const stops = [...world.querySelectorAll('main > [id], #schedule, #faq')];
let previousWidth = 0, positions = [];
function render() {
  const vw = document.documentElement.clientWidth;
  if (!vw) return;
  let anchor;
  if (previousWidth && previousWidth !== vw && scrollY > 0) {
    const distances = positions.map(top => top - scrollY);
    const index = distances.reduce((best, d, i) => Math.abs(d) < Math.abs(distances[best]) ? i : best, 0);
    anchor = { index, distance: distances[index] };
  }
  // Match the CSS breakpoint even when a browser's scrollbar reduces clientWidth.
  const L = matchMedia('(min-width: 760px)').matches ? LAYOUTS.wide : LAYOUTS.tall, W = L.W;
  s = vw / W;
  world.classList.add('is-laid-out');
  const hero = document.querySelector('.hero-copy');
  const heroBottom = (hero.offsetTop + hero.offsetHeight) / s;
  const ridge = L.tiers.find(t => t.id === 'ridge');
  const school = ridge.items.find(it => it.a === 'watts');
  const roof = footprintY(school, ridge, W) - heightAboveGround(school.a, school.w);
  const flightBottom = layoutSkyAnnouncements({ width: vw, scale: s, heroBottom, wide: L === LAYOUTS.wide });
  // Fit the roof below the banner and keep the dip in the ridge below both ends of the logo rows.
  let skyExtra = flightBottom - roof;
  if (L === LAYOUTS.wide) {
    const sponsors = hero.querySelector('.hero-sponsors');
    const left = (hero.offsetLeft + sponsors.offsetLeft) / s;
    const right = left + sponsors.offsetWidth / s;
    const horizon = Math.min(crestY(ridge, left, W), crestY(ridge, right, W));
    skyExtra = Math.max(skyExtra, heroBottom + 16 / s - horizon);
  }

  // Walk downhill: place each clearing's real copy, and move everything after it to keep the gap.
  let shift = skyExtra, seed = 0, lastClearingBottom = 0;
  const route = [];
  const tiers = L.tiers.map(t => {
    const T = { ...t, sh: shift, crest: t.crest + shift, boxes: [] };
    for (const [x, y] of t.via || []) route.push([x, y + shift]);
    if (t.clearing) {
      const c = t.clearing, y = c.y + shift, h = placeCopy(c.copy, c.x, y, c.w), pad = W > 1000 ? 44 : 30;
      const [x0, y0, x1, y1] = T.clear = [c.x - pad, y - pad, c.x + c.w + pad, y + h + pad];
      lastClearingBottom = y1;
      T.seed = seed += 3;
      route.push([x0 + (x1 - x0) * c.in, y0 + 30], [x0 + (x1 - x0) * c.out, y1 - 30]);
      shift += h - c.h + (c.gap || 0);
    }
    if (t.sign) {
      T.board = placeSign(t.sign, shift, W, lastClearingBottom + (W > 1000 ? 110 : 100));
      route.push([t.sign.x + t.sign.w / 2, T.board.ground - 6]);
      shift += Math.max(0, T.board.ground - (t.sign.ground + shift));
      lastClearingBottom = T.board.ground;
    }
    if (t.trail) {
      const requestedGround = t.trail.ground + shift;
      T.trailBoard = placeTrailBoard(t.trail, shift, W, lastClearingBottom + 100, s);
      let stopBottom = T.trailBoard.ground;
      if (t.signpost) {
        const el = document.querySelector('[data-track-signpost]');
        const { x, w } = t.signpost;
        const width = Math.min(w, 600 / s);
        el.style.width = `${width * s}px`;
        const height = el.offsetHeight / s;
        const top = W > 1000 ? Math.max(T.trailBoard.iy + 80, stopBottom - height) : stopBottom + 50;
        Object.assign(el.style, { left: `${(x - width / 2) * s}px`, top: `${top * s}px` });
        const bottom = top + height;
        T.boxes.push([x - width / 2 - 12, top, x + width / 2 + 12, bottom + 12]);
        stopBottom = Math.max(stopBottom, bottom);
      }
      // On narrow screens, thread the trail between the legs and past the track sign.
      const exit = L === LAYOUTS.tall ? (t.signpost ? .73 : .34) : .15;
      route.push([W * exit, T.trailBoard.ground + 25]);
      // New stops add actual world space; all later terrain, objects and copy move together.
      shift += T.trailBoard.ih + t.trail.gap + Math.max(0, stopBottom - requestedGround);
      lastClearingBottom = stopBottom;
      T.boxes.push(T.trailBoard.box);
    }
    return T;
  });
  // The world ends a little below the last stop on the route, and never above any tier's painted ground.
  const groundTop = t => { const g = tierGeom(t, W); return g.y + g.th * STRIP.fadeFrom; };
  const H = Math.max(lastClearingBottom + (W > 1000 ? 150 : 110), ...tiers.map(t => groundTop(t) + 40));
  // One shared curve and width profile across hill layers, with no steps at their joins.
  route.sort((a, b) => a[1] - b[1]);
  const downhill = route.filter((p, i) => !i || p[1] > route[i - 1][1]);
  const routeSegments = routeControls(downhill);
  const routePts = sample(downhill, 16, routeSegments), routeWalk = walk(downhill, routeSegments);
  const widths = tiers.filter(t => t.pathW).map(t => [t.crest, t.pathW]);
  for (const st of routeWalk) {
    const i = widths.findIndex(([y]) => y > st.p[1]);
    if (i < 0) st.w = widths[widths.length - 1][1];
    else if (!i) st.w = widths[0][1];
    else {
      const [ya, a] = widths[i - 1], [yb, b] = widths[i], u = (st.p[1] - ya) / (yb - ya);
      st.w = a + (b - a) * u * u * (3 - 2 * u);
    }
  }
  // Trail detail stays off every clearing and sign, where the copy sits.
  const keepClear = tiers.flatMap(T => [T.clear, T.board && T.board.box, ...T.boxes].filter(Boolean));
  const offClearings = (x, y, w) => keepClear.every(([x0, y0, x1, y1]) => x < x0 - w * .6 || x > x1 + w * .6 || y < y0 - w * .6 || y > y1 + w * .6);
  const trailShape = ribbon(routeWalk, widths[0][1], hash('trail' + W) % 97, .065);
  const trailPaint = earthLayers('trail-footprint', true);

  let defs = `<pattern id="trail-earth" patternUnits="userSpaceOnUse" width="480" height="480"><image href="${H_}terrain/trail-earth-gouache.webp" width="480" height="480" preserveAspectRatio="none"/></pattern>`;
  defs += `<path id="trail-footprint" d="${trailShape}"/>`;
  let terrainLayers = '', shoulders = '', foreground = '';
  // Keep the cloud artwork and drift running while the terrain below is redrawn.
  // On narrow screens the cloud bank follows the skyline below the countdown.
  clouds.setAttribute('transform', `translate(0 ${L === LAYOUTS.tall ? skyExtra : 0})`);
  if (clouds.dataset.width !== String(W)) {
    clouds.dataset.width = W;
    clouds.innerHTML = L.clouds.map(([a, x, y, w], i) => {
      const from = (x < W / 2 ? -w / 2 : W + w / 2) - x;
      return `<g class="cloud-entry" style="--from:${from}px;--lag:${i * 115}ms">
        <g class="drift" style="animation-delay:${-i * 5}s">${img(a, x, y + w * ART[a][2] / ART[a][1], w)}</g>
      </g>`;
    }).join('');
    Promise.allSettled([...clouds.querySelectorAll('image')].map(image => image.decode?.()))
      .then(() => clouds.classList.add('has-arrived'));
  }
  // Paint the path once, between the hills and the foreground. Repeating a page-length
  // vector clip and three copies of the path on each hill made new scroll tiles expensive.
  // Each tier's solid ground only needs to reach the first nearer tier's solid ground, which hides
  // everything below it. Stopping there keeps the lower world from being painted many layers deep.
  // (Depth tiers only ever shift down, further under that cover.)
  const solidTop = tiers.map(t => groundTop(t) - 2);
  // Extend the grass behind the next hill so its entrance never exposes a gap.
  const coverAt = tiers.map((t, ti) => Math.min(H, ...tiers.slice(ti + 1).map((u, k) => u.depth ? H : solidTop[ti + 1 + k] + riseDistance(u) + 8)));
  const homes = {};
  tiers.forEach((t, ti) => {
    const g = tierGeom(t, W), next = tiers[ti + 1], rand = rng(hash(t.id + W));
    const flipT = t.flip ? ` transform="translate(${r1(2 * g.left + g.tw)} 0) scale(-1 1)"` : '';
    const edge = `<image href="${STRIP.edge(t.strip)}" x="${r1(g.left)}" y="${r1(g.y)}" width="${r1(g.tw)}" height="${r1(g.th)}" preserveAspectRatio="none"${flipT}/>`;
    const gy = solidTop[ti], bottom = Math.max(gy, coverAt[ti]), tileH = g.tw * STRIP.tileAspect;
    defs += `<pattern id="gp-${t.id}" patternUnits="userSpaceOnUse" x="${r1(g.left)}" y="${r1(gy)}" width="${r1(g.tw)}" height="${r1(tileH)}"${t.flip ? ` patternTransform="translate(${r1(2 * g.left + g.tw)} 0) scale(-1 1)"` : ''}><image href="${STRIP.ground(t.strip)}" width="${r1(g.tw)}" height="${r1(tileH)}" preserveAspectRatio="none"/></pattern>`;
    const ground = `<rect x="${r1(g.left)}" y="${r1(gy)}" width="${r1(g.tw)}" height="${r1(bottom - gy)}" fill="${STRIP.base[t.strip]}"/><rect x="${r1(g.left)}" y="${r1(gy)}" width="${r1(g.tw)}" height="${r1(bottom - gy)}" fill="url(#gp-${t.id})"/>`;

    // Reuse the meadow brushwork at a smaller scale across the far ridge.
    // Start just inside the painted outline and move the texture with the ridge.
    const traceCrest = inset => {
      const points = Array.from({ length: 49 }, (_, i) => {
        const x = g.left + g.tw * i / 48;
        return [x, crestY(t, x, W) + inset];
      });
      return `${smooth(points)}V${r1(bottom)}H${r1(g.left)}Z`;
    };
    let wash = '';
    if (t.id === 'ridge') {
      const w = W * 1.04, h = g.tw * .067;
      defs += `<pattern id="ridge-grass" patternUnits="userSpaceOnUse" x="${r1(-W * .02)}" y="${r1(t.crest - 15)}" width="${r1(w)}" height="${r1(h)}"><image href="${STRIP.ground('middle-hill-left')}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none"/></pattern>`;
      wash = `<path d="${traceCrest(g.tw * .003)}" fill="url(#ridge-grass)" opacity=".38"/>` + ridgeHighlights(t, next, W);
    }

    let clearing = '', detail = '';
    if (t.pathW) {
      const trand = rng(hash(t.id + 'trail' + W));
      runsIn(routeWalk, g.y - t.pathW, bottom + t.pathW).forEach(run => {
        detail += trailDetail(run, t.pathW, trand, offClearings).detail;
      });
    }
    if (t.clear) {
      const ground = earthLayers(clearingShape(t.clear, t.seed));
      // All edges go under both surfaces, so no outline crosses a trail junction.
      shoulders += `<g clip-path="url(#c-${t.id})">${ground.ink}</g>`;
      clearing = ground.rim + ground.centre;
      const [x0, y0, x1, y1] = t.clear;
      // Stay outside the padded copy box, leaving readable, quiet ground behind text.
      for (const x of [x0 - 12, x1 + 12]) {
        for (let y = y0 + 110 + rand() * 60; y < y1 - 70; y += 135 + rand() * 160) {
          detail += vergeGrass(x + (rand() - .5) * 10, y, 13 + rand() * 11, rand);
        }
      }
    }

    let items = '';
    for (const it of t.items) items += item(it, t, W, homes, rand);
    // The painted signs stay registered with their HTML text and controls.
    const signs = t.board ? board(t.board, rand) : t.trailBoard ? trailBoard(t.trailBoard, rand) : '';
    // Clip the marks to the tier's crest line, traced from its profile. A vector clip, not an alpha
    // mask: masks make browsers (Safari above all) paint an offscreen bitmap of the whole band.
    let marks = '';
    if (clearing || detail) {
      defs += `<clipPath id="c-${t.id}"><path d="${traceCrest(-3)}"/></clipPath>`;
      marks = `<g data-ground-marks="${t.id}" clip-path="url(#c-${t.id})">${clearing}${detail}</g>`;
    }
    const terrain = `<g data-terrain="${t.id}" data-rise="${t.id}">${ground}${edge}${wash}</g>`;
    const scenery = `<g data-rise="${t.id}">${scatter(t, next, W, H, routePts, rand)}${items}</g>`;
    // Keep the school and clouds behind the gate. Lower props sit on top of the shared path.
    terrainLayers += `<g data-hill="${t.id}" data-depth="${t.depth || 0}">${terrain}${t.depth ? scenery : ''}</g>`;
    if (!t.depth) foreground += marks + scenery + signs;
  });

  svg.setAttribute('viewBox', `0 0 ${W} ${r1(H)}`);
  svg.setAttribute('width', vw);
  svg.setAttribute('height', Math.ceil(H * s));
  const trail = `<g data-continuous-trail>${shoulders}${trailPaint.ink}${trailPaint.rim}${trailPaint.centre}</g>`;
  landscape.innerHTML = `<defs>${defs}</defs>${terrainLayers}${trail}${foreground}`;
  world.style.height = `${Math.ceil(H * s)}px`;
  previousWidth = vw;
  positions = stops.map(el => el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el).scrollMarginTop));
  if (anchor) scrollTo({ top: positions[anchor.index] - anchor.distance, behavior: 'instant' });
  depthGroups = [...svg.querySelectorAll('[data-depth]')].filter(g => +g.dataset.depth);
  // Start when the school enters the viewport, even in landscape on a phone.
  // Spread the available travel across the visible hillside, down to the gate.
  roofTop = (roof + skyExtra) * s;
  gateTop = tiers.find(t => t.id === 'gate').crest * s;
  lastDepth = null;
  prepareEntrances(tiers, W);
  updateDepth();
}

// Grounded painted stops: cast shadow, whole artwork, then tufts over the post feet.
function trailBoard({ kind, art, extra, naturalHeight, ix, iy, iw, ih, ground }, rand) {
  const feet = art.feet.map(u => ix + iw * u);
  const postWidth = iw * (kind === 'theme' ? .12 : .094);
  const shadows = feet.map(x => postShadow(x, ground - iw * .007, postWidth)).join('');
  const grass = feet.map(x => tuft(x - iw * .025, ground + 3, iw * .04, rand) + tuft(x + iw * .025, ground + 4, iw * .035, rand)).join('');
  let painting = `<image href="${art.src}" x="${r1(ix)}" y="${r1(iy)}" width="${r1(iw)}" height="${r1(ih)}"/>`;
  if (extra > 0) {
    const y0 = art.face[1], y1 = art.face[3];
    const source = [0, art.height * y0, art.height * y1, art.height];
    const dest = [0, naturalHeight * y0, naturalHeight * y1 + extra, ih];
    painting = [0, 1, 2].map(i => `<svg x="${r1(ix)}" y="${r1(iy + dest[i])}" width="${r1(iw)}" height="${r1(dest[i + 1] - dest[i] + .1)}" viewBox="0 ${source[i]} ${art.width} ${source[i + 1] - source[i]}" preserveAspectRatio="none" overflow="hidden"><image href="${art.src}" width="${art.width}" height="${art.height}"/></svg>`).join('');
  }
  return `<g data-trail-art="${kind}">${shadows}${painting}${grass}</g>`;
}

// Small groups of sunlit strokes follow the local slope. Keep them inside
// the visible band, using their own seed so a redraw never moves the grass.
function ridgeHighlights(t, next, W) {
  const rand = rng(hash('ridge-light' + W));
  let d = '';
  for (let x = 28; x < W; x += 55 + rand() * 72) {
    const top = crestY(t, x, W), depth = crestY(next, x, W) - top;
    if (depth < 32) continue;
    const y = top + 17 + (depth - 28) * rand();
    const slope = (crestY(t, x + 20, W) - top) / 20;
    const count = 2 + Math.floor(rand() * 3);
    for (let i = 0; i < count; i++) {
      const u = (rand() - .5) * 42, v = u * slope + (rand() - .5) * 12;
      const w = 7 + rand() * 26, h = 2 + rand() * 4, rise = w * slope - 2;
      d += `M${r1(x + u)} ${r1(y + v)}`
        + `q${r1(w * .4)} ${r1(-h + rise * .4)} ${r1(w)} ${r1(rise)}`
        + `q${r1(-w * .6)} ${r1(h - rise * .6)} ${r1(-w)} ${r1(-rise)}Z`;
    }
  }
  return `<path d="${d}" fill="#f8ef91" opacity=".45"/>`;
}

// Wildflowers, tufts and stones across the open ground of a tier, kept off the path, the
// clearings and the objects, and smaller on distant tiers.
function scatter(t, next, W, H, routePts, rand) {
  const wide = W > 1000, far = !!t.depth, k = (wide ? 1 : .78) * (far ? .55 : 1);
  const keepOut = [...(t.clear ? [t.clear] : []), ...(t.board ? [t.board.box] : []), ...t.boxes];
  const offPath = (x, y) => !t.pathW || routePts.every(([px, py]) => Math.hypot(px - x, py - y) > t.pathW / 2 + 16 * k);
  let out = '';
  // Sparse and evenly spread: each mark keeps its distance from the others, so the ground reads as
  // dressed rather than carpeted.
  const tries = Math.round((wide ? 56 : 30) * (far ? .6 : 1)), gap = (wide ? 95 : 70) * k, placed = [];
  for (let n = 0; n < tries; n++) {
    const x = rand() * W, top = crestY(t, x, W) + (far ? 14 : 34);
    const bottom = Math.min(next ? crestY(next, x, W) - 4 : H - 10, top + 820);
    if (bottom - top < 24) continue;
    const y = top + rand() * (bottom - top), m = 22 * k, r = rand();
    if (keepOut.some(([x0, y0, x1, y1]) => x > x0 - m && x < x1 + m && y > y0 - m && y < y1 + m) || !offPath(x, y)) continue;
    if (placed.some(([px, py]) => Math.hypot(px - x, py - y) < gap)) continue;
    placed.push([x, y]);
    if (r < .4) out += tuft(x, y, (18 + rand() * 16) * k, rand);
    else if (r < .84) for (let f = 0, c = rand() < .6 ? 1 : 2; f < c; f++) out += flower(x + f * 14 * k, y + (rand() - .5) * 8 * k, (5 + rand() * 2.5) * k, rand);
    else out += stone(x, y, (6 + rand() * 5) * k, rand);
  }
  return out;
}

// Stand each landmark on the lowest ground across its footprint.
function footprintY(it, tier, W) {
  return Math.max(...[-.46, -.23, 0, .23, .46].map(u => crestY(tier, it.x + u * it.w, W))) + it.sink;
}

function item(it, t, W, homes, rand) {
  if (it.a === 'plant') return plant(it.x, it.top + t.sh, it.h, it.flip);
  let x, y;
  if (it.on) { const h = homes[it.on]; x = h.x + it.dx; y = h.top + h.h * SURFACE[h.a] + (it.sink || 0); }
  else if (it.ground != null) { x = it.x; y = it.ground + t.sh; }
  else { x = it.x; y = footprintY(it, t, W); }
  if (it.a === 'bed') {
    t.boxes.push([x - it.w / 2, y - it.h / 2, x + it.w / 2, y + it.h / 2]);
    if (it.kind === 'trodden') return `<path d="${blob(x, y, it.w / 2, it.h / 2, rand)}" fill="#c9d98f" opacity=".42"/>`;
    const furrows = [-1, 0, 1].map(f => `M${r1(x - it.w * .32)},${r1(y + f * it.h * .2)}Q${r1(x)},${r1(y + f * it.h * .2 - it.h * .1)} ${r1(x + it.w * .32)},${r1(y + f * it.h * .2)}`).join('');
    return `<path d="${blob(x, y, it.w / 2, it.h / 2, rand)}" fill="#b98a5e" stroke="var(--ink)" stroke-width="3"/><path d="${furrows}" fill="none" stroke="#956640" stroke-width="3" stroke-linecap="round"/>`;
  }
  const h = heightAboveGround(it.a, it.w);
  if (it.id) homes[it.id] = { a: it.a, x, y, w: it.w, h, top: y - h };
  if (!it.on) t.boxes.push([x - it.w / 2, y - h, x + it.w / 2, y + 6]);
  // Contact shadow on the owning ground (or tabletop), then grass grown over the base.
  const shadow = itemShadow(it.a, ART[it.a], x, y, it.w, !!it.on);
  const roots = it.on ? '' : rootIn(it.a, x, y, it.w, rand);
  let out = `${shadow}<g${it.cls ? ` class="${it.cls}"` : ''}>${img(it.a, x, y, it.w)}</g>`;
  if (it.id === 'pump') out += seedling(x - it.w / 2 + it.w * .07, y + 2, it.w * .44, h);
  if (it.id === 'breadboard') out += [[.33, .4], [.52, .3], [.7, .48]].map(([u, v], i) => {
    const cx = r1(x - it.w / 2 + u * it.w), cy = r1(y - h + v * h);
    return `<g class="led" style="animation-delay:${i * .3}s"><circle cx="${cx}" cy="${cy}" r="${r1(it.w * .09)}" fill="#F6D86B" opacity=".45"/><circle cx="${cx}" cy="${cy}" r="${r1(it.w * .04)}" fill="#F6D86B" stroke="var(--ink)" stroke-width="2"/></g>`;
  }).join('');
  return out + roots;
}

// A rigid freestanding sign: rear braces, posts, then the thick front frame.
// Every piece shares this terrain tier; grass hides the feet at one ground line.
function board({ ix, iy, iw, ih, ground }, rand) {
  const postX = [.13, .85].map(u => ix + u * iw), pw = Math.max(24, iw * .055);
  const beam = (x, y, w, h, extra = '') => `<image href="${BILLBOARD.post[0]}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" preserveAspectRatio="none" ${extra}/>`;
  const cast = `<path transform="translate(${ix} ${ground}) scale(${iw / 1000} 1)" d="M82 0L165 -12L960 -7L1030 13L881 27L142 18Z" fill="#22331a" opacity=".12"/>`;
  const braces = postX.map(px => {
    const bx = px + pw * 1.65, by = ground - 10, tx = px + pw * .15, ty = iy + ih * .68;
    const len = Math.hypot(tx - bx, by - ty), angle = Math.atan2(tx - bx, by - ty) * 180 / Math.PI;
    return postShadow(bx, by, pw * .72) + `<g data-billboard-brace="" opacity=".9" transform="rotate(${r1(angle)} ${r1(bx)} ${r1(by)})">${beam(bx - pw * .36, by - len, pw * .72, len)}</g>`;
  }).join('');
  const posts = postX.map(px => postShadow(px, ground + 2, pw) + beam(px - pw / 2, iy + ih * .35, pw, ground - iy - ih * .35 + 3, 'data-billboard-post=""')).join('');
  const lipShade = postX.map(px => `<path d="M${r1(px - pw / 2)} ${r1(iy + ih - 2)}h${r1(pw)}v13h${r1(-pw)}Z" fill="#652713" opacity=".2"/>`).join('');
  // Nine-slice the painted frame: grow the logo area without making the top timber
  // comically thick on phones. Corners keep their original proportions.
  const sx = [0, 180, 1420, 1600], sy = [0, 130, 480, 610];
  const bx = iw * 180 / 1600, by = iw * 130 / 1600;
  const dx = [0, bx, iw - bx, iw], dy = [0, by, ih - by, ih];
  let pieces = '';
  for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) {
    pieces += `<svg x="${r1(ix + dx[col])}" y="${r1(iy + dy[row])}" width="${r1(dx[col + 1] - dx[col] + .15)}" height="${r1(dy[row + 1] - dy[row] + .15)}" viewBox="${sx[col]} ${sy[row]} ${sx[col + 1] - sx[col]} ${sy[row + 1] - sy[row]}" preserveAspectRatio="none" overflow="hidden"><image href="${BILLBOARD.panel[0]}" width="1600" height="610"/></svg>`;
  }
  const panel = `<g data-billboard-panel="">${pieces}</g>`;
  const grass = postX.map(px => tuft(px - pw * .45, ground + 5, 34, rand) + tuft(px + pw * .4, ground + 7, 28, rand)).join('');
  return `<g data-billboard="">${cast}${braces}${posts}${lipShade}${panel}${grass}</g>`;
}

// Bit's experiment: a pot under the pump's nozzle. Water falls from the nozzle; the sprout grows.
function seedling(x, groundY, w, pumpH) {
  const k = w / 160, top = groundY - 150 * k, nozzleY = groundY - pumpH * .72;
  return `<g id="seedling" transform="translate(${r1(x - 80 * k)} ${r1(top)}) scale(${r1(k * 100) / 100})">
    <path fill="#5a3a1c" opacity=".28" d="M34 147Q92 135 147 144L152 151Q93 166 37 153Z"/>
    <g class="sprout"><image href="${P}sensor-stem.svg" x="62" y="-90" width="30" height="160"/>
      <image href="${P}sensor-leaf-left.svg" x="-8" y="-118" width="80" height="88"/><image href="${P}sensor-leaf-right.svg" x="76" y="-122" width="80" height="88"/></g>
    <image href="${P}sensor-pot.svg" x="0" y="0" width="160" height="160"/>
  </g>
  <g style="--fall:${r1(top - nozzleY + 40 * k)}px">${[0, 1, 2].map(i => `<ellipse class="drop" style="animation-delay:${i * .25}s" cx="${r1(x + (i - 1) * 4)}" cy="${r1(nozzleY)}" rx="${r1(10 * k)}" ry="${r1(14 * k)}" fill="#7cc4e4" stroke="var(--ink)" stroke-width="2"/>`).join('')}</g>`;
}

// A rooted foreground plant at the edge of the frame, partly off-canvas.
function plant(x, y, h, flip) {
  const k = h / 720, w = 280 * k;
  const leaf = (a, tx, ty, size, rot) => `<g class="sway" style="animation-delay:${-rot / 20}s"><image href="${ART[a][0]}" x="${r1(x + tx * k - size * .5)}" y="${r1(y + ty * k - size * 1.29)}" width="${r1(size)}" height="${r1(size * 1.33)}" transform="rotate(${rot} ${r1(x + tx * k)} ${r1(y + ty * k)})"/></g>`;
  const mirror = flip ? ` transform="translate(${r1(2 * x + w)} 0) scale(-1 1)"` : '';
  return `<g${mirror}>${postShadow(x + 130 * k, y + h, 36 * k)}<g class="sway slow"><image href="${ART.stem[0]}" x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"/>
    ${leaf('leafA', 176, 64, 264 * k, 8)}${leaf('leafB', 244, 245, 220 * k, 62)}${leaf('leafA', 45, 420, 211 * k, -58)}</g></g>`;
}

// Each hill rises once. Keep start times across SVG rebuilds while fonts, photos
// and the FAQ change the layout, so a redraw never restarts the choreography.
const opening = ['ridge', 'meadow', 'gate'];
let preparingLandscape = document.documentElement.classList.contains('arriving') && !reduceMotion.matches;
if (preparingLandscape) {
  // Decode only the skyline, independent of the gallery and the rest of the trail.
  // These detached images survive a redraw while the fonts are settling.
  const skyline = [STRIP.ground('middle-hill-left'), ART.watts[0], ART.tower[0], ART.gate[0], ART.pinwheel[0],
    ...LAYOUTS.wide.tiers.slice(0, 3).map(t => STRIP.edge(t.strip))];
  const decoded = skyline.map(src => {
    const image = new Image();
    image.src = src;
    return image.decode();
  });
  landscape.classList.add('preparing');
  Promise.race([Promise.allSettled(decoded), new Promise(resolve => setTimeout(resolve, 900))]).then(() => {
    preparingLandscape = false;
    landscape.classList.remove('preparing');
    updateDepth();
  });
}
const started = new Map();
const activeEntrances = new Set();
function enterHill(target, frames, options) {
  const animation = target.animate(frames, options);
  activeEntrances.add(animation);
  animation.onfinish = animation.oncancel = () => activeEntrances.delete(animation);
}
let waiting = [];
function riseDistance(tier) {
  const index = opening.indexOf(tier.id);
  return index < 0 ? Math.min(40, 28 / s) : Math.min(560, innerHeight * .7 / s);
}

function prepareEntrances(tiers, W) {
  activeEntrances.clear();
  waiting = [];
  if (motionOff() || !svg.animate) return;
  tiers.forEach(tier => {
    const first = opening.indexOf(tier.id);
    // A building can enter well before the grass it stands on.
    const crest = Array.from({ length: 25 }, (_, n) => crestY(tier, W * n / 24, W));
    const top = Math.min(...crest, ...tier.boxes.map(box => box[1]));
    waiting.push({
      id: tier.id, top: top * s, depth: tier.depth || 0, distance: riseDistance(tier),
      duration: first < 0 ? 320 : 1350, delay: first < 0 ? 0 : 420 + first * 240,
      layers: landscape.querySelectorAll(`[data-rise="${tier.id}"]`),
    });
  });
}

function revealHills(parallax, fastScroll) {
  if (!waiting.length) return;
  const now = document.timeline.currentTime ?? performance.now();
  const bottom = scrollY + innerHeight;
  waiting = waiting.filter(hill => {
    const { id, distance, duration, delay, layers } = hill;
    if (preparingLandscape && opening.includes(id)) return true;
    if (!started.has(id)) {
      const top = hill.top + parallax * hill.depth;
      // Start the skyline together so scrolling never triggers a second entrance.
      if (!opening.includes(id) && top > bottom + 48) return true;
      // Jump links should land on a finished scene, even if they skip several hills.
      const scrolled = scrollY > 0;
      const skip = fastScroll || (scrolled && (opening.includes(id) || top < scrollY + innerHeight * .45));
      started.set(id, skip ? -Infinity : now - (scrolled ? delay : 0));
    }
    const elapsed = now - started.get(id);
    if (elapsed < duration + delay) {
      if (id === 'gate') {
        // Reveal the fixed path as the gate settles over its starting point.
        for (const path of landscape.querySelectorAll('[data-continuous-trail], [data-ground-marks="gate"]')) {
          enterHill(path, [{ opacity: 0 }, { opacity: 1 }], {
            duration: 440, delay: delay + 470 - elapsed, fill: 'backwards',
          });
        }
      }
      for (const layer of layers) {
        enterHill(layer, [
          { transform: `translateY(${distance}px)` },
          { transform: 'translateY(0)' },
        ], { duration, delay: delay - elapsed, easing: 'cubic-bezier(.22,.65,.25,1)', fill: 'backwards' });
      }
    }
    return false;
  });
}

// Limit parallax in artwork units so the foreground cannot swallow the skyline on tall screens.
let lastScroll = 0, lastScrollTime = 0;
function updateDepth() {
  const offset = scrollY;
  const start = Math.max(0, roofTop - innerHeight);
  const progress = motionOff() ? 0 : Math.max(0, Math.min(1, (offset - start) / Math.max(1, gateTop - start)));
  const y = 350 * progress * (2 - progress);
  // Once the gate has passed, ordinary scrolling should leave the SVG untouched.
  if (y !== lastDepth) {
    for (const g of depthGroups) g.setAttribute('transform', `translate(0 ${r1(y * g.dataset.depth)})`);
    lastDepth = y;
  }
  const now = performance.now();
  // Account for different refresh rates. A fast swipe should carry the scene along
  // even if the visitor starts scrolling in the middle of the intro.
  const fastScroll = Math.abs(offset - lastScroll) > 1.5 * Math.max(8, Math.min(32, now - lastScrollTime));
  if (fastScroll && activeEntrances.size) {
    for (const animation of activeEntrances) animation.updatePlaybackRate(12);
    activeEntrances.clear();
  }
  revealHills(y * s, fastScroll);
  if ((offset > 24) !== (lastScroll > 24)) header.classList.toggle('is-scrolled', offset > 24);
  if (offset !== lastScroll) lastScrollTime = now;
  lastScroll = offset;
}
const header = document.querySelector('.site-header');
addEventListener('scroll', updateDepth, { passive: true });

// Ambient loops and depth stop when the OS asks for reduced motion.
const motionOff = () => reduceMotion.matches;
function syncMotion(event) {
  document.documentElement.classList.toggle('motion-paused', motionOff());
  // Rebuilding drops the old animations and respects the new preference immediately.
  if (event) safeRender();
  else updateDepth();
}
reduceMotion.addEventListener('change', syncMotion);

// Re-lay out on resize, and whenever a copy block changes height (an FAQ opens, text zoom, fonts load).
let pending;
// If drawing fails, fall back to the plain stacked copy rather than leaving text positioned over nothing.
function safeRender() {
  try { render(); } catch (error) {
    console.error('Hillside unavailable:', error);
    world.classList.remove('is-laid-out');
    world.style.height = '';
    landscape.replaceChildren();
    document.querySelectorAll('[data-copy]').forEach(el => el.removeAttribute('style'));
  }
}
const relayout = () => { cancelAnimationFrame(pending); pending = requestAnimationFrame(safeRender); };
addEventListener('resize', () => {
  // On phones the browser bars change the viewport height during a swipe.
  // Only the parallax range depends on that height once the narrow scene is laid out.
  if (previousWidth === document.documentElement.clientWidth && matchMedia('(max-width: 759px)').matches) updateDepth();
  else relayout();
});
document.addEventListener('trail-board-content-change', relayout);
const heights = new Map();
const watch = new ResizeObserver(entries => {
  let changed = false;
  for (const e of entries) {
    const h = Math.round(e.contentRect.height);
    if (heights.get(e.target) !== h) { heights.set(e.target, h); changed = true; }
  }
  // Redraw before this frame paints, so a growing block (an FAQ sliding open) never outruns its clearing.
  if (changed) { cancelAnimationFrame(pending); safeRender(); }
});
document.querySelectorAll('[data-copy]').forEach(el => watch.observe(el));
watch.observe(document.querySelector('[data-track-signpost]'));
safeRender();
if (world.classList.contains('is-laid-out')) syncMotion();

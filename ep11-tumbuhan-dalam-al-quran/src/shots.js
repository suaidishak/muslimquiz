//@HEAD-BEGIN
// KUIZ MUSLIM #11: TUMBUHAN DALAM AL-QURAN (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2)
// Answer shots: see ANS block.
//@HEAD-END
// 5 multiple-choice questions. Each: question card + 4 options (each slides in as its letter is read) → silent 5 s countdown
// ring → correct option turns green → answer shot with a 3D prop + source pill. Sound: soft whoosh on answer cuts only.
// No prophets, Companions or angels are shown. Actors: Pak Hamid (atuk) and Adam (cucu), generic modern Malaysians.
import * as THREE from 'three';
import { ctx, clamp, lerp, eio, eo, eob } from './core/lib.js';
import { T, L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Toon } from './core/toon.js';
import * as WD from './core/world.js';
import { CLEAN, V3, mix, blink, fadeIO, LOOK, pill, src, stamp, tag, tick, text, labelTex, desert, setSky, stars, mosque, mataf, mat } from './haji.js';

const Le = (i) => T.lines[i].end;
export async function preload() {}

const ADAM = { body: '#F2C230', hat: 'kopiah', hatCol: '#FFFFFF', kid: true, sleeve: 'long', sleeveCol: '#F2C230', robe: { col: '#F2C230', hem: 975, split: true } };
const GREEN = '#2E8A5A', BLUE = '#3C6FB6', GOLD = '#D9A21A';
//@Q-BEGIN
const Q = [
  { li: 1, q: "Buah apakah yang disebut bersama zaitun dalam ayat pertama Surah At-Tin?", o: ["Delima", "Tin", "Anggur", "Kurma"], a: 1, src: "Surah At-Tin 95:1", tag: "B · TIN" },
  { li: 3, q: "Maryam disuruh menggoncangkan batang pokok apa supaya buahnya gugur?", o: ["Zaitun", "Delima", "Kurma", "Anggur"], a: 2, src: "Surah Maryam 19:25", tag: "C · KURMA" },
  { li: 5, q: "Dalam perumpamaan lampu di Surah An-Nur, minyak daripada pokok apa yang disebut?", o: ["Zaitun", "Kelapa", "Sawit", "Bijan"], a: 0, src: "Surah An-Nur 24:35", tag: "A · ZAITUN" },
  { li: 7, q: "Dalam mimpi raja Mesir di Surah Yusuf, berapa tangkai biji-bijian hijau yang dilihat?", o: ["Lima", "Enam", "Lapan", "Tujuh"], a: 3, src: "Surah Yusuf 12:43", tag: "D · TUJUH" },
  { li: 9, q: "Buah manakah disebut namanya bersama zaitun dan kurma dalam Surah An-Nahl, ayat sebelas?", o: ["Mangga", "Anggur", "Nanas", "Manggis"], a: 1, src: "Surah An-Nahl 16:11", tag: "B · ANGGUR" },
];
const EP = 11, HOOK = "TUMBUHAN DALAM AL-QURAN";
//@Q-END
const LET = ['A', 'B', 'C', 'D'];
const norm = (w) => String(w).toLowerCase().replace(/[^a-z0-9']+/g, '');
const letterT = (li, k) => { const w = T.words.find((w) => w.line === li && norm(w.w) === LET[k].toLowerCase()); return w ? w.s : T.lines[li].start + 1 + k; };

// ---------- 2D overlays ----------
function wrap(s, maxW, size) {
  ctx.font = `900 ${size}px Inter`; const out = []; let cur = '';
  s.split(' ').forEach((w) => { const n = cur ? cur + ' ' + w : w; if (ctx.measureText(n).width > maxW && cur) { out.push(cur); cur = w; } else cur = n; });
  if (cur) out.push(cur); return out;
}
function qBadge() {
  ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = 'rgba(18,22,34,0.7)'; ctx.beginPath(); ctx.roundRect(40, 120, 330, 64, 32); ctx.fill();
  ctx.fillStyle = '#FFD66B'; ctx.font = '900 30px Inter'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('KUIZ MUSLIM · ' + EP, 66, 153); ctx.restore();
}
function qCard(k, a) {
  if (a <= 0) return; const q = Q[k];
  const size = q.q.length > 60 ? 44 : 50, lines = wrap(q.q, 820, size), h = 110 + lines.length * size * 1.22;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - eo(a)) * -30);
  ctx.fillStyle = 'rgba(255,253,246,0.96)'; ctx.beginPath(); ctx.roundRect(70, 215, 940, h, 34); ctx.fill(); ctx.strokeStyle = GREEN; ctx.lineWidth = 6; ctx.stroke();
  ctx.fillStyle = GREEN; ctx.beginPath(); ctx.roundRect(110, 238, 250, 50, 25); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.font = '900 28px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(`SOALAN ${k + 1} / 5`, 235, 264);
  ctx.fillStyle = '#1F1C33'; ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center';
  lines.forEach((l, i) => ctx.fillText(l, 540, 335 + i * size * 1.22)); ctx.restore();
  return 215 + h;
}
/** state: 0 normal, 1 correct, 2 dimmed */
function optBtn(i, s, y, a, state, pop) {
  if (a <= 0) return; const dx = (1 - eo(clamp(a))) * 120;
  ctx.save(); ctx.globalAlpha = clamp(a) * (state === 2 ? 0.45 : 1); ctx.translate(540 + dx, y); const sc = state === 1 ? 1 + 0.06 * Math.sin(Math.PI * clamp(pop)) : 1; ctx.scale(sc, sc);
  ctx.fillStyle = state === 1 ? '#2EA866' : 'rgba(18,22,34,0.86)'; ctx.beginPath(); ctx.roundRect(-450, -50, 900, 100, 50); ctx.fill();
  ctx.strokeStyle = state === 1 ? '#FFFFFF' : 'rgba(255,255,255,0.55)'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = state === 1 ? '#FFFFFF' : '#FFD66B'; ctx.beginPath(); ctx.arc(-392, 0, 34, 0, 7); ctx.fill();
  ctx.fillStyle = state === 1 ? '#2EA866' : '#1F1C33'; ctx.font = '900 38px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(LET[i], -392, 3);
  let size = 42; ctx.font = `800 ${size}px Inter`; while (ctx.measureText(s).width > 700 && size > 28) { size -= 2; ctx.font = `800 ${size}px Inter`; }
  ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'left'; ctx.fillText(s, -330, 3);
  ctx.restore();
  if (state === 1) tick(540 + 380, y, 46, clamp(a) * clamp(pop * 3), '#FFFFFF');
}
function countdown(t, t0, a) {
  if (a <= 0) return; const p = clamp((t - t0) / 5), n = Math.max(1, 5 - Math.floor((t - t0)));
  const x = 960, y = 215, r = 62;
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#1F1C33'; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, r - 6, 0, 7); ctx.stroke();
  ctx.strokeStyle = p > 0.8 ? '#F28A3C' : '#FFD66B'; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(x, y, r - 6, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * (1 - p)); ctx.stroke();
  const fr = (t - t0) % 1, sc = 1 + 0.18 * (1 - eo(clamp(fr / 0.25)));
  ctx.translate(x, y); ctx.scale(sc, sc); ctx.fillStyle = '#FFFFFF'; ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(n), 0, 4); ctx.restore();
}
const OPT_Y = [1170, 1292, 1414, 1536];

function overlays(t) {
  qBadge();
  // hook
  stamp('KUIZ MUSLIM', 360, 0.35, Le(0) + 0.1, t, GREEN, -0.05, 84);
  tag(HOOK, 520, X.lima - 0.1, Le(0) + 0.1, t, BLUE, 44);
  Q.forEach((q, k) => {
    const s = L(q.li) - 0.05, cd = Le(q.li) + 0.05, rev = cd + 5.0, end = L(q.li + 1) + 0.12, nxt = q.li + 2 < T.lines.length ? L(q.li + 2) - 0.05 : T.dur;
    if (t >= s - 0.3 && t < end + 0.3) {
      const a = fadeIO(t, s, end, 0.25); qCard(k, a);
      q.o.forEach((o, i) => { const ap = a * clamp((t - letterT(q.li, i) + 0.12) / 0.3); optBtn(i, o, OPT_Y[i], ap, t < rev ? 0 : i === q.a ? 1 : 2, (t - rev) / 0.5); });
      countdown(t, cd, fadeIO(t, cd - 0.1, rev + 0.2, 0.2));
    }
    // answer
    const aA = fadeIO(t, L(q.li + 1) - 0.02, nxt, 0.2);
    if (aA > 0) { tag(q.tag, 330, L(q.li + 1) - 0.02, nxt, t, '#2EA866', q.tag.length > 18 ? 42 : 48); src(q.src, t, L(q.li + 1), nxt); }
  });
//@COUNTER-BEGIN
  // flat answer label (set by popLab in the 3D draw, drawn here at a fixed size)
  if (X.lab) { const { s, bg, a } = X.lab; X.lab = null; if (a > 0) { const sc = 1 + 0.15 * Math.sin(Math.PI * clamp(a)); ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(540, 1510); ctx.scale(sc, sc);
    let fs = 70; ctx.font = `900 ${fs}px Inter`; while (ctx.measureText(s).width > 900 && fs > 40) { fs -= 4; ctx.font = `900 ${fs}px Inter`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width + 90, h = fs + 54;
    ctx.fillStyle = bg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.fillText(s, 0, 4); ctx.restore(); } }
//@COUNTER-END
  // outro
  const oA = clamp((t - L(11) + 0.05) / 0.35);
  if (oA > 0) { ctx.save(); ctx.globalAlpha = oA; ctx.fillStyle = 'rgba(18,22,34,0.84)'; ctx.beginPath(); ctx.roundRect(140, 230, 800, 230, 36); ctx.fill();
    ctx.fillStyle = '#FFD66B'; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BERAPA MARKAH ANDA?', 540, 300);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 44px Inter'; ctx.fillText('? / 5  ·  tulis di komen', 540, 390); ctx.restore();
    pill('KUIZ MUSLIM #' + (EP + 1) + ' · AKAN DATANG', 1690, clamp((t - L(11) - 0.6) / 0.3), { size: 30 }); }
}

// ---------- 3D sets ----------
function coverTex(title, bg) {
  return WD.canvasTex('cv' + title, 360, 480, (g, w, h) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = '#E2B33C'; g.lineWidth = 10; g.strokeRect(18, 18, w - 36, h - 36);
    g.lineWidth = 3; g.strokeRect(34, 34, w - 68, h - 68); g.fillStyle = '#F4E2A8'; let s = 70; g.font = `900 ${s}px Inter`; while (g.measureText(title).width > w - 80) { s -= 4; g.font = `900 ${s}px Inter`; }
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(title, w / 2, h / 2); });
}
function classroom(E) {
  const C = WD.interior(E, { w: 9, depth: 8, h: 4.2, wall: '#EDE4CF', motif: '#E3D7BD', floor: '#B98A5A', ceiling: '#F1EADB', bulbs: true, signText: 'KELAS AGAMA', picture: false, counterOn: false, litter: false });
  C.scene.background = new THREE.Color('#EDE4CF');
  const carpet = WD.canvasTex('carpet', 512, 512, (g, w, h) => { g.fillStyle = '#2F6B4F'; g.fillRect(0, 0, w, h); g.strokeStyle = '#E2C26A'; g.lineWidth = 6; for (let y = 64; y < h; y += 128) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    g.fillStyle = '#25583F'; for (let x = 0; x < w; x += 128) for (let y = 0; y < h; y += 128) { g.beginPath(); g.moveTo(x + 64, y + 10); g.lineTo(x + 104, y + 60); g.lineTo(x + 24, y + 60); g.fill(); } }, [3, 3]);
  const cp = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 9), mat({ map: carpet, roughness: 0.95 })); cp.rotation.x = -Math.PI / 2; cp.position.set(0, 0.012, -3); cp.receiveShadow = true; C.scene.add(cp);
  const wood = mat({ map: WD.T.planks('#7A4A2A', [1, 0.4]) });
  const table = new THREE.Group(); const top = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.06, 0.7), wood); top.position.y = 0.34; table.add(top);
  [[-0.65, -0.28], [0.65, -0.28], [-0.65, 0.28], [0.65, 0.28]].forEach(([x, z]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.32, 0.06), wood); l.position.set(x, 0.16, z); table.add(l); });
  table.position.set(0, 0, -3.3); table.traverse((o) => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); C.scene.add(table);
  // kitab display shelf at the back-left; Al-Quran alone on the top shelf, on a rehal
  const shelf = new THREE.Group(); shelf.position.set(-2.9, 0, -7.55); C.scene.add(shelf);
  const sideM = mat({ map: WD.T.planks('#6B3E26', [0.4, 1]) });
  [[-1.0], [1.0]].forEach(([x]) => { const s = new THREE.Mesh(new THREE.BoxGeometry(0.08, 2.6, 0.4), sideM); s.position.set(x, 1.3, 0); shelf.add(s); });
  [0.15, 1.15, 2.05, 2.6].forEach((y) => { const b = new THREE.Mesh(new THREE.BoxGeometry(2.08, 0.06, 0.42), sideM); b.position.set(0, y, 0); shelf.add(b); });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(2.0, 2.5), mat({ color: '#5A3420' })); back.position.set(0, 1.3, -0.19); shelf.add(back);
  const books = {};
  [['TAURAT', '#7A2E2E', -0.62, 1.18], ['ZABUR', '#2E4E7A', 0, 1.18], ['INJIL', '#2E6A4A', 0.62, 1.18], ['AL-QURAN', '#1E3B2E', 0, 2.08]].forEach(([n, c, x, y]) => {
    const g = new THREE.Group(); const body = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.58, 0.07), mat({ color: c })); const cov = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), new THREE.MeshStandardMaterial({ map: coverTex(n, c), emissive: '#FFE7A0', emissiveIntensity: 0, emissiveMap: coverTex(n, c) }));
    cov.position.z = 0.04; g.add(body, cov); g.position.set(x, y + 0.3 + (n === 'AL-QURAN' ? 0.1 : 0), 0.02); g.rotation.x = -0.12; shelf.add(g); books[n] = { g, cov };
  });
  const rehal = new THREE.Group(); [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.03, 0.22), wood); p.position.set(0, 2.2, s * 0.06); p.rotation.x = s * 0.5; rehal.add(p); }); shelf.add(rehal);
  const glow = new THREE.PointLight('#FFE7A0', 0, 2.2, 1.5); glow.position.set(0, 1.5, 0.5); shelf.add(glow);
  return { ...C, table, shelf, books, glow };
}
//@SETS-BEGIN
// Answer sets contain plants and objects only; all positions are deterministic.
const popLab = (lab, a) => { X.lab = { ...lab, a }; };
function plantMesh(g, geometry, colour, pos, scale = [1, 1, 1]) {
  const m = new THREE.Mesh(geometry, mat({ color: colour, roughness: 0.6 }));
  m.position.set(...pos); m.scale.set(...scale); m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
function berry(g, colour, pos, scale) {
  return plantMesh(g, new THREE.SphereGeometry(1, 24, 16), colour, pos, scale);
}
function stem(g, points, radius = 0.04, colour = '#557B37') {
  return plantMesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V3(...p))), 18, radius, 7, false), colour, [0, 0, 0]);
}
function leaf(g, pos, length, angle = 0, colour = '#448B46') {
  const m = berry(g, colour, pos, [length * 0.24, length, 0.035]); m.rotation.z = angle; return m;
}
function plantStage(E, label, seed, sandy = false) {
  const S = desert(E, { ground: sandy ? '#DCC193' : '#8BA877', rock: '#778C68', seed });
  setSky(S, 'day'); S.lab = { s: label, bg: '#2E8A5A' };
  S.hero = new THREE.Group(); S.scene.add(S.hero);
  plantMesh(S.scene, new THREE.CylinderGeometry(1.85, 2, 0.45, 48), '#E7D8AD', [0, 0.225, 0]);
  // Distant orchard layers provide parallax without hiding the subject.
  for (let i = 0; i < 8; i++) {
    const x = (i % 2 ? 1 : -1) * (5 + Math.floor(i / 2) * 2), z = -6 - i * 2;
    plantMesh(S.scene, new THREE.CylinderGeometry(0.15, 0.22, 2.3, 9), '#786040', [x, 1.15, z]);
    berry(S.scene, i % 2 ? '#42734C' : '#63925A', [x, 3, z], [1.5, 1.8, 1.4]);
  }
  return S;
}
function figSet(E) {
  const S = plantStage(E, 'BUAH TIN', 211), g = S.hero;
  const profile = [[0, 0], [0.46, 0.08], [0.72, 0.42], [0.7, 0.88], [0.44, 1.25], [0.16, 1.6], [0.11, 1.78], [0, 1.8]];
  const fig = plantMesh(g, new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)), 40), '#773D80', [-0.55, 0.48, 0]);
  stem(g, [[-0.55, 2.22, 0], [-0.5, 2.5, 0], [-0.35, 2.6, 0]], 0.07, '#6A8140');
  leaf(g, [-0.95, 2.45, 0], 0.52, -0.9);
  // A cut fig makes the pink interior and seeds recognisable at phone size.
  berry(g, '#79397E', [0.65, 1.25, 0.45], [0.74, 0.9, 0.32]);
  berry(g, '#E9B583', [0.65, 1.25, 0.72], [0.67, 0.83, 0.025]);
  berry(g, '#C74768', [0.65, 1.25, 0.75], [0.56, 0.72, 0.025]);
  for (let i = 0; i < 42; i++) {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 42);
    berry(g, '#FFDE9B', [0.65 + Math.cos(a) * r * 0.49, 1.25 + Math.sin(a) * r * 0.63, 0.79], [0.022, 0.035, 0.015]);
  }
  return S;
}
function dateSet(E) {
  const S = plantStage(E, 'POKOK KURMA', 212, true), g = S.hero;
  plantMesh(g, new THREE.CylinderGeometry(0.16, 0.28, 2.8, 12), '#9A7044', [0, 1.85, 0]);
  for (let j = 0; j < 11; j++) {
    const ring = plantMesh(g, new THREE.TorusGeometry(0.2 - j * 0.003, 0.035, 6, 12), '#785333', [0, 0.6 + j * 0.23, 0]); ring.rotation.x = Math.PI / 2;
  }
  for (let j = 0; j < 8; j++) {
    const a = j / 8 * Math.PI * 2, frond = new THREE.Group(); frond.rotation.y = a; g.add(frond);
    stem(frond, [[0, 3.2, 0], [0.85, 3.95, 0], [1.65, 3.55, 0]], 0.035);
    for (let i = 1; i < 8; i++) {
      const x = i * 0.19, y = 3.2 + Math.sin(x / 1.65 * Math.PI) * 0.65;
      [-1, 1].forEach(s => { const l = leaf(frond, [x, y - 0.08, s * 0.15], 0.3, -0.7); l.rotation.x = s * 0.8; });
    }
  }
  for (let i = 0; i < 22; i++) {
    const a = i * 2.39996;
    berry(g, i % 3 ? '#A85728' : '#D69A38', [Math.cos(a) * 0.42, 2.9 - i % 5 * 0.12, Math.sin(a) * 0.38], [0.12, 0.2, 0.12]);
  }
  S.falling = Array.from({ length: 4 }, (_, i) => berry(g, '#A85728', [-0.65 + i * 0.42, 2.8, 0.5], [0.12, 0.2, 0.12]));
  return S;
}
function oliveSet(E) {
  const S = plantStage(E, 'POKOK ZAITUN', 213), g = S.hero;
  stem(g, [[-0.7, 0.55, 0], [-0.25, 1.8, 0], [0.25, 2.9, 0], [0.7, 3.55, 0]], 0.075, '#806343');
  for (let i = 0; i < 6; i++) {
    const y = 1.15 + i * 0.38, x = -0.5 + i * 0.18, side = i % 2 ? 1 : -1;
    stem(g, [[x, y, 0], [x + side * 0.45, y + 0.2, 0]], 0.035);
    leaf(g, [x + side * 0.55, y + 0.43, 0], 0.42, -side * 0.65, '#75995E');
    berry(g, i % 3 ? '#648931' : '#3C3246', [x + side * 0.37, y - 0.08, 0.18], [0.22, 0.3, 0.22]);
  }
  // Ordinary oil in a shallow bowl; no depiction of the divine or unseen.
  plantMesh(g, new THREE.CylinderGeometry(0.7, 0.5, 0.25, 36), '#B78442', [0.65, 0.6, 0.6]);
  plantMesh(g, new THREE.CylinderGeometry(0.63, 0.63, 0.025, 36), '#DAB73D', [0.65, 0.74, 0.6]);
  return S;
}
function grainSet(E) {
  const S = plantStage(E, 'TUJUH TANGKAI', 214), g = S.hero; S.stalks = [];
  for (let j = 0; j < 7; j++) {
    const stalk = new THREE.Group(), x = (j - 3) * 0.43, h = 2.35 + (3 - Math.abs(j - 3)) * 0.18;
    stalk.position.x = x; g.add(stalk); S.stalks.push(stalk);
    stem(stalk, [[0, 0.45, 0], [0.03, h * 0.65, 0], [0, h, 0]], 0.025, '#43844A');
    leaf(stalk, [0.13, 1.3, 0], 0.45, -0.65);
    for (let i = 0; i < 5; i++) for (const side of [-1, 1]) {
      const seed = berry(stalk, i % 2 ? '#8EBB49' : '#A6CA62', [side * 0.085, h + i * 0.115, 0], [0.085, 0.14, 0.075]); seed.rotation.z = -side * 0.45;
    }
    stem(stalk, [[0, h + 0.4, 0], [0, h + 0.72, 0]], 0.012, '#96B951');
  }
  return S;
}
function grapeSet(E) {
  const S = plantStage(E, 'BUAH ANGGUR', 215), g = S.hero;
  for (let row = 0; row < 5; row++) {
    const n = 5 - row;
    for (let col = 0; col < n; col++) {
      berry(g, (row + col) % 2 ? '#693F95' : '#8A51AA', [(col - (n - 1) / 2) * 0.43, 2.95 - row * 0.42, 0.3 + (col % 2) * 0.1], [0.29, 0.3, 0.28]);
    }
  }
  stem(g, [[0, 2.95, 0.15], [0, 3.5, 0.1], [0.5, 3.7, 0]], 0.07, '#7F6B3B');
  leaf(g, [-0.5, 3.48, 0.08], 0.65, -0.85);
  leaf(g, [0.55, 3.4, 0.05], 0.5, 0.8);
  return S;
}
//@SETS-END
let X = {};
export function buildShots(E) {
  const S = [], CUES = [], add = (o) => (S.push(o), o), cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.06);
  const cam = camera(50); cam.far = 1200; cam.updateProjectionMatrix();
  const LOOKP = { bloom: 0.18, aperture: 0.0006, maxblur: 0.005, sat: 1.1, vignette: 0.22 };
  const shoot = (scene, people, from, to, at, at2, k, fov = 50) => {
    if (cam.fov !== fov) { cam.fov = fov; cam.updateProjectionMatrix(); }
    const aim = at2 ? mix(at, at2, k) : at;
    cam.position.copy(mix(from, to, k)); cam.lookAt(aim); cam.updateMatrixWorld();
    people.forEach((p) => p.face(cam));
    E.render(scene, cam, { ...LOOKP, focus: cam.position.distanceTo(aim) });
  };
  X = { lima: Wd('lima', 0) };
//@SETSLINE-BEGIN
  const CL = classroom(E), FG = figSet(E), DT = dateSet(E), OL = oliveSet(E), GR = grainSet(E), GP = grapeSet(E);
  const RESET_EXTRA = () => {};
//@SETSLINE-END
  const hm = new Toon(LOOK.hamid), ad = new Toon(ADAM, { height: 1.25 });
  const JM = [];
  const people = [hm, ad, ...JM];
  const put = (scene) => people.forEach((p) => { scene.add(p.group); p.group.visible = false; });
  // the two actors sit on the carpet either side of the low table, facing the camera
  const seat0 = 0; const seat = (t, adMood, adArms, hmMood = 'happy', hmArms = [[10, 10], [10, 10]], adX = {}) => {
    hm.group.visible = ad.group.visible = true; CL.table.visible = true; JM.forEach((p) => (p.group.visible = false));
    hm.at(0.7, 0, -2.3).set({ legs: 'sit', mood: hmMood, armL: hmArms[0], armR: hmArms[1], blink: blink(t) });
    ad.at(-0.6, 0, -2.15).set({ legs: 'sit', mood: adMood, armL: adArms[0], armR: adArms[1], blink: blink(t, 1.3), ...adX });
  };
  const resetBooks = () => { RESET_EXTRA(); Object.values(CL.books).forEach((b) => { b.cov.material.emissiveIntensity = 0; b.g.position.z = 0.02; }); CL.glow.intensity = 0; };

  add({ id: 'S0', at: 0, note: 'classroom wide: atuk and Adam sit at the low table; KUIZ MUSLIM stamp', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'happy', [[12, 10], [12, 10]]);
    shoot(CL.scene, [hm, ad], V3(0.5, 1.9, 4.2), V3(0.2, 1.4, 2.4), V3(0.05, 0.85, -2.3), null, eio(lt / d));
  } });
  const ANG = [[V3(-0.7, 1.3, 2.4), V3(-0.4, 1.15, 1.7)], [V3(0.9, 1.3, 2.4), V3(0.6, 1.15, 1.7)], [V3(0, 1.4, 2.6), V3(0, 1.2, 1.8)], [V3(-0.8, 1.25, 2.3), V3(-0.5, 1.15, 1.6)], [V3(0.7, 1.35, 2.5), V3(0.45, 1.15, 1.75)]];
  Q.forEach((q, k) => {
    const cd = Le(q.li) + 0.05, rev = cd + 5.0;
    add({ id: `Q${k + 1}a`, at: cut(q.li), note: `question ${k + 1}: two-shot, Adam listens`, draw(lt, d, t) {
      put(CL.scene); resetBooks(); seat(t, 'neutral', [[10, 10], [10, 10]], 'happy');
      const [a, b] = ANG[k]; shoot(CL.scene, [hm, ad], a, b, V3(0.05, 0.62, -2.25), null, eio(lt / d));
    } });
    add({ id: `Q${k + 1}b`, at: cd - 0.05, note: `countdown ${k + 1}: Adam thinks, cheers on the reveal`, draw(lt, d, t) {
      put(CL.scene); resetBooks(); const won = t >= rev;
      seat(t, won ? 'laugh' : (Math.floor(t * 0.8) % 2 ? 'worried' : 'neutral'), won ? [[150, 20], [150, 20]] : [[10, 10], [35, 125]], won ? 'happy' : 'neutral', undefined,
        { look: won ? [0, 0] : [0.5, -0.6], bob: won ? -Math.abs(Math.sin((t - rev) * 9)) * 30 : 0 });
      shoot(CL.scene, [hm, ad], V3(-0.4, 1.0, 0.6), V3(-0.5, 0.95, 0.1), V3(-0.45, 0.4, -2.15), null, eio(lt / d), 46);
    } });
    cue(cut(q.li + 1), 'whoosh', { gain: 0.5 });
  });
  // answer shots
  const ans = (k, o) => add({ id: `A${k + 1}`, at: cut(Q[k].li + 1), ...o });
//@ANS-BEGIN
  ans(0, { note: 'whole and cut figs on a stone plinth; slow forward dolly; BUAH TIN', draw(lt, d, t) {
    popLab(FG.lab, clamp((lt - 0.35) / 0.4));
    shoot(FG.scene, [], V3(0.3, 3.2, 8.4), V3(0.1, 3, 7.4), V3(0, 1.9, 0), null, eio(clamp(lt / d)), 44);
  } });
  ans(1, { note: 'date palm only, ripe dates fall gently; static full tree; no historical people', draw(lt, d, t) {
    DT.falling.forEach((m, i) => { const a = clamp((lt - 0.4 - i * 0.2) / 1.25); m.position.y = 2.8 - 2.2 * a * a; m.rotation.z = a * 0.7; });
    popLab(DT.lab, clamp((lt - 0.4) / 0.4));
    shoot(DT.scene, [], V3(0, 3.2, 11), V3(0, 3.2, 11), V3(0, 2.45, 0), null, 0, 44);
  } });
  ans(2, { note: 'olive branch, green and dark olives, ordinary oil bowl; slow forward dolly', draw(lt, d, t) {
    popLab(OL.lab, clamp((lt - 0.35) / 0.4));
    shoot(OL.scene, [], V3(0.5, 3.3, 9.6), V3(0.2, 3.1, 8.5), V3(0, 2.2, 0), null, eio(clamp(lt / d)), 44);
  } });
  ans(3, { note: 'seven distinct green grain ears, static camera for counting; TUJUH TANGKAI', draw(lt, d, t) {
    popLab(GR.lab, clamp((lt - 0.35) / 0.4));
    shoot(GR.scene, [], V3(0, 3.2, 10), V3(0, 3.2, 10), V3(0, 2.3, 0), null, 0, 44);
  } });
  ans(4, { note: 'purple grape bunch with green vine leaves; slow forward dolly; BUAH ANGGUR', draw(lt, d, t) {
    popLab(GP.lab, clamp((lt - 0.35) / 0.4));
    shoot(GP.scene, [], V3(-0.3, 3.3, 9.5), V3(-0.1, 3.1, 8.5), V3(0, 2.3, 0), null, eio(clamp(lt / d)), 44);
  } });
//@ANS-END
  add({ id: 'S11', at: cut(11), note: 'outro: atuk and Adam cheer; score card', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'laugh', [[150, 20], [150, 20]], 'happy', [[10, 10], [60, 120]], { bob: -Math.abs(Math.sin(t * 7)) * 20 });
    shoot(CL.scene, [hm, ad], V3(0, 1.15, 1.6), V3(0, 1.4, 2.6), V3(0.05, 0.62, -2.25), null, eio(clamp(lt / d)));
  } });
  cue(cut(11), 'whoosh', { gain: 0.5 });

  S.forEach((s) => { const f = s.draw; s.draw = function (lt, d, t, blit) { f.call(this, lt, d, t); blit(); if (!CLEAN) overlays(t); }; });
  return { shots: S, cues: CUES };
}

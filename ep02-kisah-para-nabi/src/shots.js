// KUIZ MUSLIM #2: KISAH PARA NABI (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2, ~96.5 s)
// Answer shots use objects only (whale, ark, Kaabah foundation stones, ants, Zabur book). NO prophet is shown in any form.
// 5 multiple-choice questions. Each: question card + 4 options (each slides in as its letter is read) → silent 5 s countdown
// ring → correct option turns green → answer shot with a 3D prop + source pill. Sound: soft whoosh on answer cuts only.
// No prophets, Companions or angels are shown. Actors: Pak Hamid (atuk) and Adam (cucu), generic modern Malaysians.
import * as THREE from 'three';
import { ctx, clamp, lerp, eio, eo, eob } from './core/lib.js';
import { T, L, Wd } from './core/timing.js';
import { camera } from './core/engine.js';
import { Toon } from './core/toon.js';
import * as WD from './core/world.js';
import { CLEAN, V3, mix, blink, fadeIO, LOOK, pill, src, stamp, tag, tick, text, labelTex, desert, setSky, stars, mat } from './haji.js';

const Le = (i) => T.lines[i].end;
export async function preload() {}

const ADAM = { body: '#F2C230', hat: 'kopiah', hatCol: '#FFFFFF', kid: true, sleeve: 'long', sleeveCol: '#F2C230', robe: { col: '#F2C230', hem: 975, split: true } };
const GREEN = '#2E8A5A', BLUE = '#3C6FB6', GOLD = '#D9A21A';
const Q = [
  { li: 1, q: 'Nabi manakah yang ditelan oleh ikan besar?', o: ['Nabi Musa', 'Nabi Nuh', 'Nabi Yunus', 'Nabi Isa'], a: 2, src: 'Surah As-Saffat 37:139-142', tag: 'C · NABI YUNUS (AS)' },
  { li: 3, q: 'Nabi manakah yang Allah perintahkan membina bahtera?', o: ['Nabi Nuh', 'Nabi Ibrahim', 'Nabi Daud', 'Nabi Yusuf'], a: 0, src: 'Surah Hud 11:36-37', tag: 'A · NABI NUH (AS)' },
  { li: 5, q: 'Siapakah yang meninggikan asas Kaabah bersama Nabi Ismail (AS)?', o: ['Nabi Ishak', 'Nabi Musa', 'Nabi Yaakub', 'Nabi Ibrahim'], a: 3, src: 'Surah Al-Baqarah 2:127', tag: 'D · NABI IBRAHIM (AS)' },
  { li: 7, q: 'Nabi manakah yang tersenyum mendengar kata-kata seekor semut?', o: ['Nabi Daud', 'Nabi Sulaiman', 'Nabi Yunus', 'Nabi Hud'], a: 1, src: 'Surah An-Naml 27:18-19', tag: 'B · NABI SULAIMAN (AS)' },
  { li: 9, q: 'Kitab Zabur diberikan kepada nabi yang mana?', o: ['Nabi Musa', 'Nabi Isa', 'Nabi Daud', 'Nabi Ibrahim'], a: 2, src: "Surah Al-Isra' 17:55", tag: 'C · NABI DAUD (AS)' },
];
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
  ctx.fillStyle = '#FFD66B'; ctx.font = '900 30px Inter'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('KUIZ MUSLIM · 2', 66, 153); ctx.restore();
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
  tag('KISAH PARA NABI', 520, X.lima - 0.1, Le(0) + 0.1, t, BLUE, 44);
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
  // outro
  const oA = clamp((t - L(11) + 0.05) / 0.35);
  if (oA > 0) { ctx.save(); ctx.globalAlpha = oA; ctx.fillStyle = 'rgba(18,22,34,0.84)'; ctx.beginPath(); ctx.roundRect(140, 230, 800, 230, 36); ctx.fill();
    ctx.fillStyle = '#FFD66B'; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BERAPA MARKAH ANDA?', 540, 300);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 44px Inter'; ctx.fillText('? / 5  ·  tulis di komen', 540, 390); ctx.restore();
    pill('KUIZ MUSLIM #3 · AKAN DATANG', 1690, clamp((t - L(11) - 0.6) / 0.3), { size: 30 }); }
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
const rr = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const shadowAll = (g) => g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
/** open sky scene with a custom floor (no hills) */
function openScene(E, { box = 30 } = {}) {
  const scene = new THREE.Scene();
  const sky = WD.sky(scene, { r: 500 });
  const sun = WD.sunlight(scene, E, { pos: [10, 16, 12], target: [0, 0, 0], box, hemi: 1.2 });
  return { scene, sky, sun };
}
// 1) night sea: a great whale breaches under the moon (no people)
function seaSet(E) {
  const S = openScene(E); stars(S); setSky(S, 'night');
  S.sun.key.position.set(-30, 40, -60); S.sun.key.intensity = 0.9; S.sun.key.color.set('#C9D6FF');
  const geo = new THREE.PlaneGeometry(400, 400, 120, 120); geo.rotateX(-Math.PI / 2);
  const water = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#12305A', roughness: 0.25, metalness: 0.35, flatShading: true }));
  water.receiveShadow = true; S.scene.add(water); S.water = water; S.base = Float32Array.from(geo.attributes.position.array);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(14, 32, 16), new THREE.MeshBasicMaterial({ color: '#FFF4D2', toneMapped: false, fog: false }));
  moon.position.set(-60, 95, -330); S.scene.add(moon);
  const path = new THREE.Mesh(new THREE.PlaneGeometry(26, 300), new THREE.MeshBasicMaterial({ color: '#FFE9B0', transparent: true, opacity: 0.16, depthWrite: false }));
  path.rotation.x = -Math.PI / 2; path.position.set(-28, 0.15, -170); path.rotation.z = -0.1; S.scene.add(path);
  const moonL = new THREE.PointLight('#DCE6FF', 260, 140, 1.1); moonL.position.set(-8, 18, 14); S.scene.add(moonL);
  // whale: body + belly + flukes + flippers + eye
  const W = new THREE.Group(), top = mat({ color: '#4C6F92', roughness: 0.45 }), belly = mat({ color: '#E3EAF0', roughness: 0.6 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), top); body.scale.set(2.2, 1.9, 7.5); W.add(body);
  const bel = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), belly); bel.scale.set(1.9, 1.5, 6.6); bel.position.set(0, -0.55, 0.5); W.add(bel);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(1.2, 5, 20), top); tail.rotation.x = Math.PI / 2; tail.position.z = -8.6; W.add(tail);
  [-1, 1].forEach((s) => { const f = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), top); f.scale.set(2.2, 0.18, 1.1); f.position.set(s * 1.8, 0, -11); f.rotation.y = s * 0.35; W.add(f);
    const p = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10), top); p.scale.set(2.0, 0.15, 0.7); p.position.set(s * 2.2, -0.9, 2.4); p.rotation.set(0, s * -0.6, s * -0.5); W.add(p);
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), mat({ color: '#0B0E14' })); e.position.set(s * 1.55, -0.2, 4.8); W.add(e); });
  for (let i = 0; i < 9; i++) { const g = new THREE.Mesh(new THREE.BoxGeometry(1.6 - i * 0.05, 0.06, 0.08), mat({ color: '#9FB0BE' })); g.position.set(0, -1.55, 5.2 - i * 0.55); W.add(g); }
  shadowAll(W); S.scene.add(W); S.whale = W;
  // spray droplets
  const N = 160, pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(N * 3), 3));
  S.spray = new THREE.Points(pg, new THREE.PointsMaterial({ color: '#E6F2FF', size: 0.22, transparent: true, opacity: 0.9, depthWrite: false })); S.scene.add(S.spray);
  return S;
}
function seaTick(S, t, k) {
  const p = S.water.geometry.attributes.position, b = S.base;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3], z = b[i * 3 + 2]; p.array[i * 3 + 1] = Math.sin(x * 0.18 + t * 1.3) * 0.35 + Math.cos(z * 0.22 + t * 1.1) * 0.3; }
  p.needsUpdate = true; S.water.geometry.computeVertexNormals();
  // breach arc: rises out of the sea, arcs, dives back
  const u = clamp(k), y = -10 + Math.sin(u * Math.PI) * 15, pitch = lerp(-1.0, 1.0, u);
  S.whale.position.set(lerp(-3, 3, u), y, lerp(-4, 0, u)); S.whale.rotation.set(pitch, 0.9, 0);
  const sp = S.spray.geometry.attributes.position, burst = clamp((u - 0.12) / 0.6);
  for (let i = 0; i < sp.count; i++) { const a = rr(i) * Math.PI * 2, r = 2 + rr(i + 9) * 5, h = Math.sin(clamp(burst + rr(i + 3) * 0.3) * Math.PI) * (3 + rr(i + 5) * 6);
    sp.array[i * 3] = S.whale.position.x * 0.6 + Math.cos(a) * r * (0.4 + burst); sp.array[i * 3 + 1] = h - 0.2; sp.array[i * 3 + 2] = -2 + Math.sin(a) * r * (0.4 + burst); }
  sp.needsUpdate = true; S.spray.material.opacity = 0.9 * Math.sin(burst * Math.PI);
}
// 2) the ark under construction on a grassy plain, storm clouds gathering (no people)
function arkSet(E) {
  const S = desert(E, { ground: '#8DA35E', rock: '#6E7A5A', seed: 11 }); setSky(S, 'dusk');
  S.sun.key.intensity = 1.1;
  WD.clouds(S.scene, [[-40, 45, -120, 40], [30, 55, -140, 50], [80, 40, -110, 36], [-90, 50, -150, 46], [0, 70, -180, 60]], '#5E6478');
  const A = new THREE.Group(), wood = mat({ map: WD.T.planks('#8A5A34', [1, 3]) }), rib = mat({ color: '#6E4526' });
  // hull: a ship side-profile extruded across the beam; it is 'built' upward (scale.y) while ribs show above
  const sh = new THREE.Shape(); sh.moveTo(-11.5, 5.2); sh.quadraticCurveTo(-10.5, 0.4, -7.5, 0.3); sh.lineTo(7.5, 0.3); sh.quadraticCurveTo(11, 0.4, 12.2, 5.8); sh.lineTo(-11.5, 5.2);
  const hg = new THREE.ExtrudeGeometry(sh, { depth: 6.4, bevelEnabled: false }); hg.translate(0, 0, -3.2);
  const hm2 = new THREE.MeshStandardMaterial({ map: WD.T.planks('#8A5A34', [0.25, 1.2]), roughness: 0.85 });
  const hull = new THREE.Mesh(hg, hm2); hull.rotation.y = Math.PI / 2; A.add(hull);
  const ribs = [], planks = [];
  for (let i = 0; i < 11; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(6.6, 0.25, 0.3), rib); r.position.set(0, 5.6, -9 + i * 1.8); A.add(r); ribs.push(r);
    [-1, 1].forEach((sd) => { const u = new THREE.Mesh(new THREE.BoxGeometry(0.25, 2.6, 0.3), rib); u.position.set(sd * 3.2, 4.4, -9 + i * 1.8); A.add(u); ribs.push(u); }); }
  const cabin = new THREE.Mesh(new THREE.BoxGeometry(4.6, 2.2, 9), mat({ map: WD.T.planks('#7A4E2E', [1, 1]) })); cabin.position.set(0, 6.6, -1); A.add(cabin); planks.push(cabin);
  A.userData.hull = hull;
  // scaffolds, timber stacks, a ladder, crates
  for (let i = 0; i < 6; i++) { const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 6.5, 8), rib); pole.position.set((i % 2 ? 1 : -1) * 5.3, 3.25, -8 + Math.floor(i / 2) * 8); A.add(pole); }
  for (let i = 0; i < 5; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 6), wood); l.position.set(8.5 + (i % 3) * 0.45, 0.2 + Math.floor(i / 3) * 0.42, 6); A.add(l); }
  [[7.6, 2.5], [-7.8, -3], [-8.2, 4]].forEach(([x, z], i) => { const c = WD.crate ? WD.crate() : new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), wood); c.position.set(x, 0, z); c.rotation.y = i; A.add(c); });
  shadowAll(A); A.rotation.y = 0.35; S.scene.add(A); S.ribs = ribs; S.planks = planks; S.ark = A;
  return S;
}
// 3) the foundations of the Kaabah rising, stone by stone, in a rocky valley (no people, no text, no cloth)
function kaabahSet(E) {
  const S = desert(E, { ground: '#CDB48A', rock: '#7A5E48', hillR: 60, seed: 23 }); setSky(S, 'dawn');
  const blocks = [], sm = [mat({ color: '#6E6258', roughness: 0.95 }), mat({ color: '#5E544C', roughness: 0.95 }), mat({ color: '#7C6E62', roughness: 0.95 })];
  const W = 10, D = 8, LAY = 6, bh = 0.55;
  for (let l = 0; l < LAY; l++) {
    const off = l % 2 ? 0.5 : 0;
    for (let x = -W / 2 + off; x < W / 2 - 0.2; x += 1) [-D / 2, D / 2].forEach((z) => blocks.push({ l, x: x + 0.5, z, sx: 0.96, sz: 0.9 }));
    for (let z = -D / 2 + 1 + off; z < D / 2 - 0.4; z += 1) [-W / 2 + 0.45, W / 2 - 0.45].forEach((x) => blocks.push({ l, x, z, sx: 0.9, sz: 0.96 }));
  }
  const G = new THREE.Group();
  blocks.forEach((b, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(b.sx, bh * 0.96, b.sz), sm[i % 3]); m.position.set(b.x, b.l * bh + bh / 2, b.z); m.rotation.y = (rr(i) - 0.5) * 0.04; m.castShadow = m.receiveShadow = true; G.add(m); b.m = m; b.y = m.position.y; });
  // loose stones waiting on the ground
  for (let i = 0; i < 18; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.8), sm[i % 3]); const a = rr(i) * 6.28, r = 8 + rr(i + 4) * 5; m.position.set(Math.cos(a) * r, 0.25 + (i % 3 === 0 ? 0.5 : 0), Math.sin(a) * r); m.rotation.y = rr(i + 7) * 3; m.castShadow = m.receiveShadow = true; G.add(m); }
  S.scene.add(G); S.blocks = blocks; S.LAY = LAY;
  return S;
}
function kaabahTick(S, k) { S.blocks.forEach((b) => { const s = clamp((k * (S.LAY + 0.5) - b.l - rr(b.x * 3 + b.z) * 0.5) / 0.6); b.m.visible = s > 0.001; b.m.position.y = b.y + (1 - eob(s)) * 1.6; }); }
// 4) the valley of the ants: a line of ants marching into their nest (macro scale, no people)
function antSet(E) {
  const S = desert(E, { ground: '#B49464', rock: '#8C6A48', seed: 31 }); setSky(S, 'day');
  S.sun.key.position.set(6, 10, 8);
  const mound = new THREE.Mesh(new THREE.SphereGeometry(1.6, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat({ map: WD.T.dirt('#9A7448', [2, 2], false), roughness: 1 }));
  mound.scale.y = 0.55; mound.position.set(0, 0, -1.5); S.scene.add(mound);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20), mat({ color: '#1B120A' })); hole.position.set(0, 0.86, -1.18); hole.rotation.x = -1.1; S.scene.add(hole);
  for (let i = 0; i < 40; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08 + rr(i) * 0.22, 0), mat({ color: rr(i + 2) > 0.5 ? '#9C8C74' : '#7E6E58', flatShading: true })); r.position.set((rr(i + 5) - 0.5) * 9, 0.05, (rr(i + 8) - 0.5) * 9 - 1); S.scene.add(r); }
  for (let i = 0; i < 70; i++) { const b = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.5 + rr(i) * 0.7, 4), mat({ color: rr(i + 1) > 0.5 ? '#6E9A3E' : '#8DB04E' })); const a = rr(i + 3) * 6.28, r = 1.9 + rr(i + 6) * 3.5;
    b.position.set(Math.cos(a) * r, 0.3, Math.sin(a) * r - 1.5); b.rotation.set((rr(i + 9) - 0.5) * 0.5, 0, (rr(i + 4) - 0.5) * 0.5); S.scene.add(b); }
  const am = mat({ color: '#1C1410', roughness: 0.35, metalness: 0.1 }), ants = [];
  for (let i = 0; i < 22; i++) { const g = new THREE.Group();
    [[0, 0.1, 0.13, 0.09], [0, 0.11, -0.02, 0.06], [0, 0.12, -0.17, 0.11]].forEach(([x, y, z, r], j) => { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 8), am); s.position.set(x, y, z); s.scale.z = j === 2 ? 1.35 : 1; g.add(s); });
    const legs = []; [-1, 1].forEach((sd) => [-0.06, 0, 0.06].forEach((z) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 4), am); l.position.set(sd * 0.09, 0.06, z - 0.02); l.rotation.z = sd * 1.0; g.add(l); legs.push(l); }));
    [-1, 1].forEach((sd) => { const an = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.16, 4), am); an.position.set(sd * 0.04, 0.2, 0.25); an.rotation.set(0.9, 0, sd * 0.4); g.add(an); });
    g.castShadow = true; g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); S.scene.add(g); ants.push({ g, legs });
  }
  S.ants = ants; return S;
}
function antTick(S, t) {
  // a winding trail from the front-right toward the nest hole
  const P = (u) => V3(lerp(3.2, 0, u) + Math.sin(u * 7) * 0.45, 0, lerp(3.6, -1.15, u) + Math.cos(u * 5) * 0.2);
  S.ants.forEach((a, i) => { const u = ((t * 0.07 + i / S.ants.length) % 1); const p = P(u), q = P(Math.min(1, u + 0.01));
    const yy = u > 0.82 ? Math.sin(clamp((u - 0.82) / 0.18) * Math.PI / 2) * 0.86 : 0; a.g.position.set(p.x, yy, p.z);
    a.g.lookAt(q.x, yy, q.z); a.g.visible = u < 0.985; a.g.scale.setScalar(0.9);
    a.legs.forEach((l, j) => (l.rotation.x = Math.sin(t * 22 + j * 2 + i) * 0.5)); });
}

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
  const CL = classroom(E), SEA = seaSet(E), ARK = arkSet(E), KB = kaabahSet(E), ANT = antSet(E);
  const hm = new Toon(LOOK.hamid), ad = new Toon(ADAM, { height: 1.25 });
  const people = [hm, ad];
  const put = (scene) => people.forEach((p) => { scene.add(p.group); p.group.visible = false; });
  // the two actors sit on the carpet either side of the low table, facing the camera
  const seat = (t, adMood, adArms, hmMood = 'happy', hmArms = [[10, 10], [10, 10]], adX = {}) => {
    hm.group.visible = ad.group.visible = true;
    hm.at(0.7, 0, -2.3).set({ legs: 'sit', mood: hmMood, armL: hmArms[0], armR: hmArms[1], blink: blink(t) });
    ad.at(-0.6, 0, -2.15).set({ legs: 'sit', mood: adMood, armL: adArms[0], armR: adArms[1], blink: blink(t, 1.3), ...adX });
  };
  const resetBooks = () => { Object.values(CL.books).forEach((b) => { b.cov.material.emissiveIntensity = 0; b.g.position.z = 0.02; }); CL.glow.intensity = 0; };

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
  ans(0, { note: 'night sea: a great whale breaches under the moon and dives (no people)', draw(lt, d, t) {
    seaTick(SEA, t, lerp(0.1, 0.9, clamp(lt / d))); const wx = SEA.whale.position.x * 0.8;
    shoot(SEA.scene, [], V3(-6, 2.0, 21), V3(-3, 1.4, 17), V3(wx, 3.0, -2), V3(wx, 2.2, -2), eio(clamp(lt / d)), 55);
  } });
  ans(1, { note: 'the ark: ribs and planks appear on the half-built hull; storm clouds (no people)', draw(lt, d, t) {
    const k = clamp(lt / (d * 0.8));
    ARK.ark.userData.hull.scale.set(1, lerp(0.35, 1, eo(clamp(k * 1.3))), 1);
    ARK.ribs.forEach((r, i) => { const s = eob(clamp(k * 2.4 - 0.5 - i * 0.03)); r.scale.setScalar(Math.max(0.001, s)); r.visible = s > 0.01; });
    ARK.planks.forEach((p) => { const s = eob(clamp(k * 2 - 1.1)); p.visible = s > 0.01; p.scale.set(1, Math.max(0.001, s), 1); });
    shoot(ARK.scene, [], V3(-18, 12, 44), V3(-13, 8, 36), V3(0, 3.6, 0), V3(0, 4.4, 0), eio(clamp(lt / d)), 50);
  } });
  ans(2, { note: 'Kaabah foundations: stone courses rise one by one in a rocky valley (no people, no text)', draw(lt, d, t) {
    kaabahTick(KB, clamp(lt / (d * 0.85)));
    shoot(KB.scene, [], V3(-14, 3.2, 17), V3(-8, 8.0, 19), V3(0, 1.2, 0), V3(0, 1.6, 0), eio(clamp(lt / d)), 50);
  } });
  ans(3, { note: 'valley of the ants: a line of ants marches into the nest (macro, no people)', draw(lt, d, t) {
    antTick(ANT, t);
    shoot(ANT.scene, [], V3(2.6, 0.55, 5.4), V3(1.2, 0.9, 4.2), V3(1.4, 0.15, 1.2), V3(0.4, 0.45, -0.9), eio(clamp(lt / d)), 50);
  } });
  ans(4, { note: 'kitab shelf: ZABUR glows and slides forward; Al-Quran alone on the top shelf', draw(lt, d, t) {
    put(CL.scene); resetBooks(); const g = clamp((t - Wd('daud', Q[4].li + 1) + 0.1) / 0.4);
    CL.books.ZABUR.cov.material.emissiveIntensity = 0.35 * g; CL.books.ZABUR.g.position.z = 0.02 + 0.12 * eo(g); CL.glow.intensity = 1.6 * g; CL.glow.position.x = 0;
    shoot(CL.scene, [], V3(-2.6, 1.9, -4.2), V3(-2.85, 1.75, -5.4), V3(-2.9, 1.75, -7.55), V3(-2.9, 1.6, -7.55), eio(clamp(lt / d)));
  } });
  add({ id: 'S11', at: cut(11), note: 'outro: atuk and Adam cheer; score card', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'laugh', [[150, 20], [150, 20]], 'happy', [[10, 10], [60, 120]], { bob: -Math.abs(Math.sin(t * 7)) * 20 });
    shoot(CL.scene, [hm, ad], V3(0, 1.15, 1.6), V3(0, 1.4, 2.6), V3(0.05, 0.62, -2.25), null, eio(clamp(lt / d)));
  } });
  cue(cut(11), 'whoosh', { gain: 0.5 });

  S.forEach((s) => { const f = s.draw; s.draw = function (lt, d, t, blit) { f.call(this, lt, d, t); blit(); if (!CLEAN) overlays(t); }; });
  return { shots: S, cues: CUES };
}

// KUIZ MUSLIM #3: SOLAT (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2, ~99.7 s)
// Answer shots: prayer-time orbs, a column of light (no beings), kiblat compass + Kaabah, a saf of ordinary jemaah, night to dawn.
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
const Q = [
  { li: 1, q: 'Berapakah solat fardu sehari semalam?', o: ['3', '4', '6', '5'], a: 3, src: 'Sahih al-Bukhari 349', tag: 'D · 5 WAKTU' },
  { li: 3, q: 'Pada peristiwa apakah solat lima waktu difardukan?', o: ['Hijrah', "Isra' Mi'raj", 'Perang Badar', 'Pembukaan Makkah'], a: 1, src: 'Sahih al-Bukhari 349', tag: "B · ISRA' MI'RAJ" },
  { li: 5, q: 'Ke arah manakah umat Islam menghadap ketika solat?', o: ['Masjidil Haram (Kaabah)', 'Masjid Nabawi', 'Masjidil Aqsa', 'Masjid Quba'], a: 0, src: 'Surah Al-Baqarah 2:144', tag: 'A · MASJIDIL HARAM' },
  { li: 7, q: 'Solat berjemaah lebih baik daripada solat bersendirian sebanyak berapa darjat?', o: ['7', '10', '27', '70'], a: 2, src: 'Sahih al-Bukhari 645 · Sahih Muslim 650', tag: 'C · 27 DARJAT' },
  { li: 9, q: 'Dua solat manakah yang paling berat bagi orang munafik?', o: ['Zohor & Asar', 'Maghrib & Isyak', 'Asar & Maghrib', 'Isyak & Subuh'], a: 3, src: 'Sahih al-Bukhari 657 · Sahih Muslim 651', tag: 'D · ISYAK & SUBUH' },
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
  ctx.fillStyle = '#FFD66B'; ctx.font = '900 30px Inter'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('KUIZ MUSLIM · 3', 66, 153); ctx.restore();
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
  tag('SOLAT', 520, X.lima - 0.1, Le(0) + 0.1, t, BLUE, 44);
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
  // x27 counter during the jemaah answer
  { const s0 = L(8), s1 = L(9) - 0.05; if (t > s0 && t < s1) { const a = fadeIO(t, s0 + 0.3, s1, 0.25), n = Math.round(lerp(1, 27, eo(clamp((t - s0 - 0.3) / 1.6))));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 190px Inter'; ctx.lineJoin = 'round';
    ctx.lineWidth = 22; ctx.strokeStyle = '#0B0B10'; ctx.strokeText('×' + n, 540, 1560); ctx.fillStyle = '#FFD66B'; ctx.fillText('×' + n, 540, 1560); ctx.restore(); } }
  // outro
  const oA = clamp((t - L(11) + 0.05) / 0.35);
  if (oA > 0) { ctx.save(); ctx.globalAlpha = oA; ctx.fillStyle = 'rgba(18,22,34,0.84)'; ctx.beginPath(); ctx.roundRect(140, 230, 800, 230, 36); ctx.fill();
    ctx.fillStyle = '#FFD66B'; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BERAPA MARKAH ANDA?', 540, 300);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 44px Inter'; ctx.fillText('? / 5  ·  tulis di komen', 540, 390); ctx.restore();
    pill('KUIZ MUSLIM #4 · AKAN DATANG', 1690, clamp((t - L(11) - 0.6) / 0.3), { size: 30 }); }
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
const WAKTU = ['SUBUH', 'ZOHOR', 'ASAR', 'MAGHRIB', 'ISYAK'];
function sprite(key, s, bg, w = 3.2, h = 0.8) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex(key, s, { bg, w: 760, h: 190, size: 84 }), toneMapped: false, depthWrite: false, transparent: true }));
  sp.scale.set(w, h, 1); return sp;
}
// 1) five prayer times: glowing orbs light up along the sun's arc above a masjid
function waktuSet(E) {
  const S = desert(E, { ground: '#D8C7A2', seed: 41 }); setSky(S, 'dusk'); stars(S);
  const M = mosque(0, -75, 0.6); S.scene.add(M);
  const orbs = WAKTU.map((n, i) => { const a = Math.PI * (0.08 + i * 0.21), x = -Math.cos(a) * 17, y = 10 + Math.sin(a) * 17;
    const col = ['#9EC9FF', '#FFE27A', '#FFC25A', '#FF8A4C', '#B9A8FF'][i];
    const o = new THREE.Mesh(new THREE.SphereGeometry(2.2, 24, 16), new THREE.MeshBasicMaterial({ color: col, toneMapped: false, transparent: true }));
    o.position.set(x, y, -55); S.scene.add(o);
    const lab = sprite('wk' + n, n, '#2E8A5A', 10.5, 2.6); o.scale.setScalar(0.75); lab.position.set(x, y - 3.9, -54); S.scene.add(lab);
    return { o, lab }; });
  const arc = new THREE.Mesh(new THREE.TorusGeometry(26, 0.12, 6, 80, Math.PI * 0.9), new THREE.MeshBasicMaterial({ color: '#FFF2C8', transparent: true, opacity: 0.35, toneMapped: false }));
  arc.position.set(0, 10, -55.5); arc.rotation.z = Math.PI * 0.05; arc.scale.set(17 / 26, 17 / 26, 1); S.scene.add(arc);
  S.orbs = orbs; return S;
}
// 2) Isra' Mi'raj night: a column of light rises from the desert into the stars (no beings shown)
function nightSet(E) {
  const S = desert(E, { ground: '#BFA882', rock: '#6E5A48', seed: 47 }); stars(S); setSky(S, 'night');
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2.6, 400, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#FFF1C4', transparent: true, opacity: 0.0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  beam.position.set(0, 200, -40); S.scene.add(beam);
  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.8, 400, 16, 1, true), beam.material.clone()); core.position.copy(beam.position); S.scene.add(core);
  const glow = new THREE.PointLight('#FFE9B0', 0, 60, 1.2); glow.position.set(0, 3, -40); S.scene.add(glow);
  S.beam = beam; S.core = core; S.glow = glow; return S;
}
// 3) kiblat compass in front of the Kaabah: the needle swings, then settles on the Kaabah
function compassTex() {
  return WD.canvasTex('compass', 512, 512, (g, w, h) => { g.fillStyle = '#F7F1E1'; g.beginPath(); g.arc(256, 256, 250, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = '#B8862B'; g.stroke();
    g.strokeStyle = '#6B5A3A'; g.lineWidth = 4; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r0 = i % 9 === 0 ? 190 : 215; g.beginPath(); g.moveTo(256 + Math.cos(a) * r0, 256 + Math.sin(a) * r0); g.lineTo(256 + Math.cos(a) * 235, 256 + Math.sin(a) * 235); g.stroke(); }
    g.fillStyle = '#2E8A5A'; g.beginPath(); g.arc(256, 256, 22, 0, 7); g.fill(); });
}
function kiblatSet(E) {
  const S = mataf(E);
  const C = new THREE.Group(); const disc = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.25, 0.12, 48), [mat({ color: '#B8862B', metalness: 0.6, roughness: 0.35 }), new THREE.MeshStandardMaterial({ map: compassTex(), roughness: 0.6 }), mat({ color: '#8A6420' })]);
  C.add(disc);
  const needle = new THREE.Group(); const nShape = new THREE.Shape(); nShape.moveTo(0, 1.0); nShape.lineTo(0.13, 0); nShape.lineTo(0, -0.35); nShape.lineTo(-0.13, 0); nShape.lineTo(0, 1.0);
  const nm = new THREE.Mesh(new THREE.ExtrudeGeometry(nShape, { depth: 0.04, bevelEnabled: false }), mat({ color: '#2E8A5A', metalness: 0.3, roughness: 0.4 })); nm.rotation.x = -Math.PI / 2; nm.position.y = 0.09; needle.add(nm); C.add(needle);
  C.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  S.scene.add(C); S.compass = C; S.needle = needle; return S;
}
// 4) a saf of jemaah in the surau (ordinary modern Muslims), counter x27 is a 2D overlay
// 5) night turns to dawn over a kampung surau; ISYAK then SUBUH labels light up
function dawnSet(E) {
  const S = desert(E, { ground: '#7E9A5A', rock: '#55704A', seed: 53 }); stars(S);
  const M = mosque(0, -48, 0.7); S.scene.add(M);
  for (let i = 0; i < 14; i++) { const tr = WD.tree(2 + rr(i) * 1.5, '#3E7A3A'); const a = rr(i + 3) * 6.28, r = 22 + rr(i + 1) * 18; tr.position.set(Math.cos(a) * r, 0, Math.sin(a) * r - 30); S.scene.add(tr); }
  const isy = sprite('lbIsyak', 'ISYAK', '#4A3C8C', 11, 2.75), sub = sprite('lbSubuh', 'SUBUH', '#D9792B', 11, 2.75);
  isy.position.set(-8, 22, -40); sub.position.set(8, 22, -40); S.scene.add(isy, sub);
  S.isy = isy; S.sub = sub; return S;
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
  const CL = classroom(E), WK = waktuSet(E), NT = nightSet(E), KB = kiblatSet(E), DW = dawnSet(E);
  const hm = new Toon(LOOK.hamid), ad = new Toon(ADAM, { height: 1.25 });
  const MEN = ['#3C6FB6', '#7A2E4E', '#F2F0EA', '#2E8A5A', '#8A5A34', '#5B4A8C'];
  const JM = MEN.map((c, i) => new Toon({ body: c, hat: i % 2 ? 'songkok' : 'kopiah', hatCol: i % 2 ? '#1E1D24' : '#FFFFFF', sleeve: 'long', sleeveCol: c, robe: { col: c, hem: 975, split: true } }));
  const people = [hm, ad, ...JM];
  const put = (scene) => people.forEach((p) => { scene.add(p.group); p.group.visible = false; });
  // the two actors sit on the carpet either side of the low table, facing the camera
  const seat0 = 0; const seat = (t, adMood, adArms, hmMood = 'happy', hmArms = [[10, 10], [10, 10]], adX = {}) => {
    hm.group.visible = ad.group.visible = true; CL.table.visible = true; JM.forEach((p) => (p.group.visible = false));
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
  ans(0, { note: 'five prayer times light up one by one along the sun arc above a masjid', draw(lt, d, t) {
    const k = clamp(lt / (d * 0.8));
    WK.orbs.forEach(({ o, lab }, i) => { const s = eob(clamp(k * 5.5 - i)); o.scale.setScalar(Math.max(0.001, s * 0.75)); o.visible = lab.visible = s > 0.01; lab.material.opacity = clamp(s); });
    shoot(WK.scene, [], V3(-4, 3, 22), V3(3, 4, 18), V3(-2, 15, -50), V3(2, 15, -50), eio(clamp(lt / d)), 60);
  } });
  ans(1, { note: "Isra' Mi'raj night: a column of light rises into the stars (no beings shown)", draw(lt, d, t) {
    const k = clamp(lt / 1.6); NT.beam.material.opacity = 0.28 * eo(k); NT.core.material.opacity = 0.75 * eo(k); NT.glow.intensity = 30 * eo(k);
    NT.beam.scale.set(1, Math.max(0.001, eo(k)), 1); NT.beam.position.y = 200 * eo(k); NT.core.scale.copy(NT.beam.scale); NT.core.position.y = NT.beam.position.y;
    shoot(NT.scene, [], V3(-10, 2.2, 20), V3(-7, 1.6, 14), V3(0, 8, -40), V3(0, 30, -40), eio(clamp(lt / d)), 58);
  } });
  ans(2, { note: 'kiblat compass in front of the Kaabah: needle swings, settles on the Kaabah', draw(lt, d, t) {
    KB.compass.position.set(0, 0.06, 15); const k = clamp(lt / 2.4), spin = (1 - eo(k)) * Math.PI * 5 * Math.cos(k * 9) * (1 - k);
    KB.needle.rotation.y = spin; // tip points to -z (the Kaabah) at rotation 0
    shoot(KB.scene, [], V3(0.4, 3.2, 19.5), V3(0, 2.6, 18.2), V3(0, 0, 15), V3(0, 3.0, 0), eio(clamp((lt - 1.0) / (d - 1.0))), 52);
  } });
  ans(3, { note: 'saf jemaah: ordinary modern Muslims stand shoulder to shoulder in the surau; x27 counter overlay', draw(lt, d, t) {
    put(CL.scene); resetBooks(); hm.group.visible = ad.group.visible = false; CL.table.visible = false;
    JM.forEach((p, i) => { p.group.visible = true; p.at(-1.75 + i * 0.7, 0, -2.2).set({ mood: 'neutral', armL: [6, 4], armR: [6, 4], blink: blink(t, i * 0.7), look: [0, 0] }); });
    shoot(CL.scene, JM, V3(-1.4, 1.3, 1.3), V3(1.2, 1.25, 1.5), V3(0, 0.85, -2.2), null, eio(clamp(lt / d)), 50);
  } });
  ans(4, { note: 'night turns to dawn over a kampung masjid; ISYAK then SUBUH light up', draw(lt, d, t) {
    const k = clamp(lt / d); setSky(DW, 'night', 'dawn', eio(clamp((k - 0.35) / 0.5)));
    const a1 = clamp((t - Wd('isyak', Q[4].li + 1) + 0.1) / 0.3), a2 = clamp((t - Wd('subuh', Q[4].li + 1) + 0.1) / 0.3);
    DW.isy.material.opacity = a1; DW.isy.visible = a1 > 0; DW.sub.material.opacity = a2; DW.sub.visible = a2 > 0;
    const s1 = 1 + 0.15 * Math.sin(Math.PI * a1), s2 = 1 + 0.15 * Math.sin(Math.PI * a2); DW.isy.scale.set(11 * s1, 2.75 * s1, 1); DW.sub.scale.set(11 * s2, 2.75 * s2, 1);
    shoot(DW.scene, [], V3(-3, 2.5, 14), V3(2, 3.5, 10), V3(0, 14, -40), V3(0, 12, -40), eio(k), 60);
  } });
  add({ id: 'S11', at: cut(11), note: 'outro: atuk and Adam cheer; score card', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'laugh', [[150, 20], [150, 20]], 'happy', [[10, 10], [60, 120]], { bob: -Math.abs(Math.sin(t * 7)) * 20 });
    shoot(CL.scene, [hm, ad], V3(0, 1.15, 1.6), V3(0, 1.4, 2.6), V3(0.05, 0.62, -2.25), null, eio(clamp(lt / d)));
  } });
  cue(cut(11), 'whoosh', { gain: 0.5 });

  S.forEach((s) => { const f = s.draw; s.draw = function (lt, d, t, blit) { f.call(this, lt, d, t); blit(); if (!CLEAN) overlays(t); }; });
  return { shots: S, cues: CUES };
}

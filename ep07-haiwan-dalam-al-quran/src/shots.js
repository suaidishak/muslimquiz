//@HEAD-BEGIN
// KUIZ MUSLIM #7: HAIWAN DALAM AL-QURAN (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2)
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
  { li: 1, q: "Haiwan manakah yang menunjukkan cara menimbus mayat kepada anak Nabi Adam?", o: ["Merpati", "Gagak", "Helang", "Hud-hud"], a: 1, src: "Surah Al-Ma'idah 5:31", tag: "B · GAGAK" },
  { li: 3, q: "Burung manakah yang membawa berita negeri Saba' kepada Nabi Sulaiman AS?", o: ["Hud-hud", "Gagak", "Merpati", "Ababil"], a: 0, src: "Surah An-Naml 27:20-22", tag: "A · HUD-HUD" },
  { li: 5, q: "Tentera bergajah diserang oleh burung apa?", o: ["Hud-hud", "Gagak", "Ababil", "Helang"], a: 2, src: "Surah Al-Fil 105:3", tag: "C · ABABIL" },
  { li: 7, q: "Rumah haiwan manakah yang disebut rumah paling lemah?", o: ["Semut", "Lebah", "Burung", "Labah-labah"], a: 3, src: "Surah Al-'Ankabut 29:41", tag: "D · LABAH-LABAH" },
  { li: 9, q: "Haiwan apakah yang menemani pemuda Ashabul Kahfi di pintu gua?", o: ["Kucing", "Anjing", "Kambing", "Unta"], a: 1, src: "Surah Al-Kahf 18:18", tag: "B · ANJING" },
];
const EP = 7, HOOK = "HAIWAN DALAM AL-QURAN";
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
  if (X.lab) { const { s, bg, a } = X.lab; X.lab = null; if (a > 0) { const sc = 1 + 0.15 * Math.sin(Math.PI * clamp(a)); ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(540, 1150); ctx.scale(sc, sc);
    ctx.font = '900 70px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width + 90, h = 124;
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
const rr = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function sprite(key, s, bg, w = 3.2, h = 0.8) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex(key, s, { bg, w: 760, h: 190, size: s.length > 14 ? 56 : s.length > 10 ? 66 : 84 }), toneMapped: false, depthWrite: false, depthTest: false, transparent: true }));
  sp.renderOrder = 10; sp.scale.set(w, h, 1); sp.userData = { s, bg }; return sp;
}
function skyScene(E, preset = 'dusk', { ground = '#D8C7A2', rock = '#A27E5A', seed = 71 } = {}) { const S = desert(E, { ground, rock, seed }); stars(S); setSky(S, preset); return S; }
const popLab = (lab, a) => { lab.visible = false; X.lab = { s: lab.userData.s, bg: lab.userData.bg, a }; }; // drawn flat by the LABEL block in overlays
// simple low-poly quadruped (camel / dog). opts: hump, colour
function beast({ col = '#C9A26A', hump = true, s = 1, dog = false } = {}) {
  const g = new THREE.Group(), m = mat({ color: col, roughness: 0.9 }), dk = mat({ color: '#2A1E14' });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), m); body.scale.set(1.5, dog ? 0.6 : 0.8, 0.7); body.position.y = dog ? 0.9 : 2.4; g.add(body);
  if (hump) { const h = new THREE.Mesh(new THREE.SphereGeometry(0.7, 16, 10), m); h.scale.set(1, 0.9, 0.8); h.position.set(0, 3.1, 0); g.add(h); }
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(dog ? 0.25 : 0.28, dog ? 0.3 : 0.4, dog ? 0.7 : 2, 10), m);
  neck.position.set(dog ? 1.4 : 1.6, dog ? 1.3 : 3.2, 0); neck.rotation.z = dog ? -0.6 : -0.35; g.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(dog ? 0.42 : 0.4, 14, 10), m); head.scale.set(1.5, 0.9, 0.9); head.position.set(dog ? 1.8 : 2.05, dog ? 1.55 : 4.15, 0); g.add(head);
  [-1, 1].forEach((z) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), dk); e.position.set(dog ? 2.05 : 2.3, dog ? 1.7 : 4.3, z * 0.25); g.add(e);
    if (dog) { const ear = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.4, 6), dk); ear.position.set(1.65, 1.95, z * 0.25); ear.rotation.x = z * 0.4; g.add(ear); } });
  g.legs = [];
  [[-1, -1], [-1, 1], [1, -1], [1, 1]].forEach(([x, z]) => { const L = dog ? 0.8 : 2.2; const l = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.1, L, 8), m); l.geometry.translate(0, -L / 2, 0); l.position.set(x * (dog ? 0.9 : 1.0), dog ? 0.8 : 2.2, z * 0.35); g.add(l); g.legs.push(l); });
  if (dog) { const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 0.8, 6), m); tail.position.set(-1.6, 1.2, 0); tail.rotation.z = 0.9; g.add(tail); g.tail = tail; }
  g.scale.setScalar(s); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g;
}
// low-poly bird: { col, wing, beak, crest }
function bird({ col = '#1A1A1E', wing = col, beak = '#E0A030', crest = null, s = 1 } = {}) {
  const g = new THREE.Group(), m = mat({ color: col, roughness: 0.7 }), wm = mat({ color: wing, roughness: 0.7, side: THREE.DoubleSide });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 10), m); body.scale.set(1.5, 1, 1); g.add(body);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10), m); head.position.set(0.42, 0.22, 0); g.add(head); g.head = head;
  const bk = new THREE.Mesh(new THREE.ConeGeometry(0.06, crest ? 0.4 : 0.26, 8), mat({ color: beak })); bk.rotation.z = -Math.PI / 2; bk.position.set(crest ? 0.78 : 0.7, 0.2, 0); g.add(bk);
  [-1, 1].forEach((z) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat({ color: '#FFFFFF' })); e.position.set(0.55, 0.28, z * 0.13); g.add(e);
    const p = new THREE.Mesh(new THREE.SphereGeometry(0.02, 6, 4), mat({ color: '#000' })); p.position.set(0.58, 0.28, z * 0.14); g.add(p); });
  if (crest) for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.3, 6), mat({ color: crest })); c.position.set(0.32 + i * 0.03, 0.45, 0); c.rotation.z = 0.9 - i * 0.35; g.add(c); }
  g.wings = [-1, 1].map((z) => { const w = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.55), wm); w.geometry.translate(0, 0, z * 0.27); w.position.set(-0.05, 0.12, z * 0.18); g.add(w); return w; });
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.04, 0.22), wm); tail.position.set(-0.55, 0.05, 0); tail.rotation.z = 0.25; g.add(tail);
  [-1, 1].forEach((z) => { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.3, 4), mat({ color: beak })); l.position.set(0, -0.38, z * 0.1); g.add(l); });
  g.scale.setScalar(s); g.traverse((o) => { if (o.isMesh) o.castShadow = true; }); return g;
}
const flap = (b, t, sp = 14, amp = 0.7, base = 0) => b.wings.forEach((w, i) => (w.rotation.x = (i ? 1 : -1) * (base + Math.sin(t * sp) * amp)));
// 1) a crow scratches a hollow in the earth
function crowSet(E) {
  const S = desert(E, { ground: '#A88A62', rock: '#7E6446', seed: 101 }); setSky(S, 'dusk');
  S.crow = bird({ col: '#16161A', beak: '#2A2A2E', s: 1.2 }); S.crow.position.set(0, 0.5, -3); S.crow.rotation.y = -1.5; S.scene.add(S.crow);
  S.pit = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20), new THREE.MeshBasicMaterial({ color: '#4A3A28' })); S.pit.rotation.x = -Math.PI / 2; S.pit.position.set(0.8, 0.02, -2.6); S.scene.add(S.pit);
  S.dirt = Array.from({ length: 10 }, (_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.05, 6, 4), mat({ color: '#7A5E3E' })); S.scene.add(d); return d; });
  S.lab = sprite('lbCrow', 'BURUNG GAGAK', '#2E5E4E', 2.8, 0.7); S.lab.position.set(0.3, 2.3, -3); S.scene.add(S.lab);
  return S;
}
// 2) a hoopoe perched on a branch
function hoopoeSet(E) {
  const S = desert(E, { ground: '#9AB06A', rock: '#6E8A4E', seed: 103 }); setSky(S, 'day');
  const br = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 4, 8), mat({ color: '#6A4A2A' })); br.rotation.z = Math.PI / 2 - 0.15; br.position.set(0, 2, -3); S.scene.add(br);
  S.hud = bird({ col: '#D9905A', wing: '#2A2420', beak: '#1E1A16', crest: '#E8A060', s: 1.1 }); S.hud.position.set(0.2, 2.55, -3); S.hud.rotation.y = -1.4; S.scene.add(S.hud);
  for (let i = 0; i < 5; i++) { const tr = WD.tree(2.4 + rr(i), '#4E9A3C'); tr.position.set(-8 + i * 4, 0, -14 - rr(i + 3) * 6); S.scene.add(tr); }
  S.lab = sprite('lbHud', 'HUD-HUD', '#2E5E4E', 2.4, 0.6); S.lab.position.set(0.2, 3.8, -3); S.scene.add(S.lab);
  return S;
}
// 3) flocks of birds fill the sky over the desert (no army, no elephant shown)
function ababilSet(E) {
  const S = skyScene(E, 'dusk', { ground: '#CFAE80', rock: '#A27E5A', seed: 105 });
  S.birds = Array.from({ length: 80 }, (_, i) => { const b = bird({ col: '#2A2A30', beak: '#3A3A40', s: 1.3 }); b.userData = { x: -36 - rr(i) * 50, y: 6 + rr(i + 1) * 16, z: -14 - rr(i + 2) * 26, v: 7 + rr(i + 3) * 4 }; S.scene.add(b); return b; });
  S.lab = sprite('lbAbabil', 'ABABIL', '#2E5E4E', 6, 1.5); S.lab.position.set(0, 9, -12); S.scene.add(S.lab);
  return S;
}
// 4) a spider web between two branches, glistening; a spider in the middle
function webSet(E) {
  const S = skyScene(E, 'dawn', { ground: '#8A9A62', rock: '#5E6E48', seed: 107 });
  const wd = mat({ color: '#5A3E26' }); [-1.6, 1.6].forEach((x) => { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.1, 4.5, 8), wd); b.position.set(x, 2.2, -3); b.rotation.z = x * 0.06; S.scene.add(b); });
  const pts = [], R = 1.4, C = V3(0, 2.6, -3);
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2; pts.push(C.clone(), C.clone().add(V3(Math.cos(a) * R, Math.sin(a) * R, 0))); }
  for (let r = 0.2; r < R; r += 0.16) for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, b = (k + 1) / 12 * Math.PI * 2; pts.push(C.clone().add(V3(Math.cos(a) * r, Math.sin(a) * r, 0)), C.clone().add(V3(Math.cos(b) * r, Math.sin(b) * r, 0))); }
  const g = new THREE.BufferGeometry().setFromPoints(pts); S.web = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: '#F4F0E8', transparent: true, opacity: 0.9 })); S.scene.add(S.web);
  const sp = new THREE.Group(), sm = mat({ color: '#1E1A1A' }); const b1 = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), sm); sp.add(b1); const b2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), sm); b2.position.y = 0.16; sp.add(b2);
  for (let i = 0; i < 8; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.34, 4), sm); const a = (i < 4 ? 0.5 : Math.PI - 0.5) + (i % 4 - 1.5) * 0.35; l.position.set(Math.cos(a) * 0.15, Math.sin(a) * 0.15 + 0.05, 0); l.rotation.z = a - Math.PI / 2; sp.add(l); }
  sp.position.copy(C).add(V3(0, 0, 0.02)); S.scene.add(sp); S.spider = sp;
  S.lab = sprite('lbWeb', 'RUMAH PALING LEMAH', '#2E5E4E', 3.4, 0.85); S.lab.position.set(0, 4.6, -3); S.scene.add(S.lab);
  return S;
}
// 5) a cave mouth at night; a dog lies at the entrance with forelegs stretched out (no people shown)
function caveSet(E) {
  const S = skyScene(E, 'night', { ground: '#6E6250', rock: '#4E4436', seed: 109 });
  const rm = mat({ color: '#7A6A58', roughness: 1, flatShading: true });
  for (let i = 0; i < 14; i++) { const a = Math.PI * (i / 13); const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.2 + rr(i) * 0.9, 0), rm); r.position.set(Math.cos(a) * 2.6, Math.sin(a) * 2.8, -5 - rr(i + 1) * 0.6); S.scene.add(r); }
  const back = new THREE.Mesh(new THREE.DodecahedronGeometry(7, 1), rm); back.scale.set(1.3, 0.8, 0.6); back.position.set(0, 2, -9); S.scene.add(back);
  const dark = new THREE.Mesh(new THREE.CircleGeometry(2.3, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: '#07060A' })); dark.position.set(0, 0.01, -5.2); S.scene.add(dark);
  S.dog = beast({ col: '#C89A5A', hump: false, dog: true, s: 0.9 }); S.dog.position.set(0.4, -0.35, -3.6); S.dog.rotation.y = -0.2;
  S.dog.legs.forEach((l, i) => { l.rotation.z = i >= 2 ? -1.45 : 1.3; }); S.scene.add(S.dog);
  const glow = new THREE.PointLight('#FFD9A0', 25, 10, 1.4); glow.position.set(2, 2, -2); S.scene.add(glow);
  S.lab = sprite('lbCave', 'ANJING · PINTU GUA', '#2E5E4E', 3.4, 0.85); S.lab.position.set(0, 4.3, -4); S.scene.add(S.lab);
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
  const CL = classroom(E), CR = crowSet(E), HH = hoopoeSet(E), AB = ababilSet(E), WB = webSet(E), CV = caveSet(E);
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
  ans(0, { note: 'a crow scratches a hollow in the earth at dusk', draw(lt, d, t) {
    const pk = Math.max(0, Math.sin(t * 8)); CR.crow.rotation.z = -0.5 * pk; CR.crow.position.y = 0.5 - 0.05 * pk; flap(CR.crow, t, 6, 0.08, 1.35);
    CR.pit.scale.setScalar(0.3 + 0.7 * eo(clamp(lt / d)));
    CR.dirt.forEach((p, i) => { const u = ((t * 1.4 + i / 10) % 1); p.position.set(0.8 + Math.cos(i * 2.4) * (0.4 + u * 0.8), 0.05 + Math.sin(u * Math.PI) * 0.6, -2.6 + Math.sin(i * 2.4) * (0.3 + u * 0.6)); });
    popLab(CR.lab, clamp((lt - 0.5) / 0.4));
    shoot(CR.scene, [], V3(-2.4, 2.0, 2.6), V3(-1.7, 1.7, 1.2), V3(0.2, 0.1, -2.8), null, eio(clamp(lt / d)), 50);
  } });
  ans(1, { note: 'a hoopoe perched on a branch, crest up; HUD-HUD', draw(lt, d, t) {
    HH.hud.head.rotation.y = Math.sin(t * 2) * 0.3; flap(HH.hud, t, 3, 0.06, 1.35);
    popLab(HH.lab, clamp((lt - 0.5) / 0.4));
    shoot(HH.scene, [], V3(-2.2, 3.4, 2.8), V3(-1.5, 3.3, 1.3), V3(0.2, 2.2, -3), null, eio(clamp(lt / d)), 50);
  } });
  ans(2, { note: 'flocks of birds sweep across a dusk sky (no army or elephant shown)', draw(lt, d, t) {
    AB.birds.forEach((b, i) => { const u = b.userData; b.position.set(u.x + u.v * (lt + 2), u.y + Math.sin(t * 2 + i) * 0.4, u.z); b.rotation.y = 0; flap(b, t + i, 16, 0.8); });
    popLab(AB.lab, clamp((lt - 0.7) / 0.4));
    shoot(AB.scene, [], V3(0, 2, 10), V3(0, 3, 6), V3(0, 14, -40), null, eio(clamp(lt / d)), 62);
  } });
  ans(3, { note: 'a spider web glistens between two branches; RUMAH PALING LEMAH', draw(lt, d, t) {
    WB.web.material.opacity = 0.5 + 0.4 * Math.abs(Math.sin(t * 2)); WB.web.position.x = Math.sin(t * 1.3) * 0.03; WB.spider.rotation.z = Math.sin(t * 2) * 0.2;
    popLab(WB.lab, clamp((lt - 0.6) / 0.4));
    shoot(WB.scene, [], V3(-0.8, 2.6, 2.6), V3(0, 2.8, 1.4), V3(0, 2.8, -3), null, eio(clamp(lt / d)), 55);
  } });
  ans(4, { note: 'a cave mouth at night; a dog lies at the entrance, forelegs stretched (no people)', draw(lt, d, t) {
    CV.dog.tail.rotation.z = 0.9 + Math.sin(t * 2) * 0.15;
    popLab(CV.lab, clamp((lt - 0.6) / 0.4));
    shoot(CV.scene, [], V3(4.0, 2.6, 9.0), V3(3.0, 2.2, 6.5), V3(0.4, 0.4, -3.8), null, eio(clamp(lt / d)), 50);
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

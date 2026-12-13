//@HEAD-BEGIN
// KUIZ MUSLIM #5: AL-QURAN (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2, ~93.3 s)
// Answer shots: seven glowing tiles (Al-Fatihah), one third of a circle lit (Al-Ikhlas), night sky + AYAT KURSI card, Jabal Nur with Gua Hira lit (place only), bees and honeycomb.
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
  { li: 1, q: 'Surah manakah yang digelar Ummul Quran (Ibu Al-Quran)?', o: ['Al-Ikhlas', 'Al-Fatihah', 'Yasin', 'Al-Baqarah'], a: 1, src: 'Sahih al-Bukhari 4704 · Surah Al-Hijr 15:87', tag: 'B · AL-FATIHAH' },
  { li: 3, q: 'Surah manakah yang menyamai sepertiga Al-Quran?', o: ['Al-Kafirun', 'An-Nas', 'Al-Ikhlas', 'Al-Falaq'], a: 2, src: 'Sahih al-Bukhari 5013 · Sahih Muslim 811', tag: 'C · AL-IKHLAS' },
  { li: 5, q: 'Apakah ayat yang paling agung dalam Al-Quran?', o: ['Ayat Kursi', 'Ayat Seribu Dinar', 'Ayat terakhir Al-Baqarah', 'Ayat pertama Al-Fatihah'], a: 0, src: 'Sahih Muslim 810', tag: 'A · AYAT KURSI' },
  { li: 7, q: "Wahyu pertama “Iqra'” terdapat dalam surah apa?", o: ['Al-Fatihah', 'Al-Muddaththir', 'Al-Muzzammil', "Al-'Alaq"], a: 3, src: "Sahih al-Bukhari 3 · Surah Al-'Alaq 96:1", tag: "D · AL-'ALAQ" },
  { li: 9, q: 'Surah manakah yang dinamakan sempena lebah?', o: ['An-Naml', 'An-Nahl', "Al-'Ankabut", 'Al-Fil'], a: 1, src: 'Surah An-Nahl 16:68', tag: 'B · AN-NAHL' },
];
const EP = 5, HOOK = 'AL-QURAN';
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
  // (no counter overlay this episode)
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
  sp.renderOrder = 10; sp.scale.set(w, h, 1); return sp;
}
function skyScene(E, preset = 'dusk', { ground = '#D8C7A2', rock = '#A27E5A', seed = 71 } = {}) { const S = desert(E, { ground, rock, seed }); stars(S); setSky(S, preset); return S; }
// 1) seven glowing tiles in an arc + AL-FATIHAH · 7 AYAT
function tilesSet(E) {
  const S = skyScene(E, 'dawn');
  S.tiles = Array.from({ length: 7 }, (_, i) => { const a = Math.PI * (0.15 + i * 0.7 / 6), x = -Math.cos(a) * 6.6, y = 7.5 + Math.sin(a) * 5;
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.7, 0.3), new THREE.MeshBasicMaterial({ color: '#E0A92A', toneMapped: false }));
    m.position.set(x, y, -20); S.scene.add(m);
    const n = new THREE.Sprite(new THREE.SpriteMaterial({ map: WD.canvasTex('num' + (i + 1), 128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#FFFFFF'; g.font = '900 96px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 64, 70); }), toneMapped: false, depthTest: false, transparent: true }));
    n.renderOrder = 11; n.scale.set(1.4, 1.4, 1); n.position.set(x, y, -19.6); S.scene.add(n); return { m, n }; });
  S.lab = sprite('lbFatihah', 'AL-FATIHAH · 7 AYAT', '#C9971F', 12, 3); S.lab.position.set(0, 3.2, -18); S.scene.add(S.lab);
  return S;
}
// 2) a circle in three parts; one third lights gold
function thirdSet(E) {
  const S = skyScene(E, 'dusk');
  S.parts = [0, 1, 2].map((i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(5.2, 48, Math.PI / 2 + i * (Math.PI * 2 / 3) + 0.04, Math.PI * 2 / 3 - 0.08), new THREE.MeshBasicMaterial({ color: '#3A4C6C', toneMapped: false, side: THREE.DoubleSide }));
    m.position.set(0, 12.8, -22); S.scene.add(m); return m; });
  S.lab = sprite('lbThird', '1/3 AL-QURAN', '#C9971F', 11, 2.75); S.lab.position.set(0, 5.6, -18); S.scene.add(S.lab);
  return S;
}
// 3) the heavens and the earth at night; AYAT KURSI · 2:255 card (the Kursi itself is never drawn)
function kursiSet(E) {
  const S = skyScene(E, 'night', { ground: '#5A5068', rock: '#3A3448', seed: 79 });
  S.lab = sprite('lbKursi', 'AYAT KURSI · 2:255', '#C9971F', 13, 3.25); S.lab.position.set(0, 10, -20); S.scene.add(S.lab);
  return S;
}
// 4) Jabal Nur at night, the mouth of Gua Hira softly lit (place only, no people)
function hiraSet(E) {
  const S = skyScene(E, 'night', { ground: '#5E4A3A', rock: '#4A3A2E', seed: 83 });
  const rm = mat({ color: '#6E5644', roughness: 1, flatShading: true });
  const cg = new THREE.ConeGeometry(30, 34, 14, 8); { const p = cg.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.22 * Math.sin(x * 0.4 + y * 0.3) * Math.cos(z * 0.35) * (y < 16 ? 1 : 0.3); p.setX(i, x * n); p.setZ(i, z * n); if (y > 16) p.setY(i, 15 + (y - 15) * 0.6); } cg.computeVertexNormals(); }
  const mtn = new THREE.Mesh(cg, rm); mtn.scale.set(1.25, 1, 1); mtn.position.set(0, 15, -45); S.scene.add(mtn);
  for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.DodecahedronGeometry(3 + rr(i) * 4, 0), rm); const a = rr(i + 2) * 6.28; b.position.set(Math.cos(a) * (10 + rr(i + 4) * 14), 2 + rr(i + 6) * 10, -40 + Math.sin(a) * 6); S.scene.add(b); }
  const cave = new THREE.Mesh(new THREE.CircleGeometry(1.6, 24), new THREE.MeshBasicMaterial({ color: '#FFD98A', toneMapped: false })); cave.scale.set(1, 1.3, 1); cave.position.set(0, 22, -35.9); cave.rotation.x = -0.3; S.scene.add(cave);
  const glow = new THREE.PointLight('#FFD98A', 0, 30, 1.2); glow.position.set(0, 22.5, -33); S.scene.add(glow);
  S.cave = cave; S.glow = glow; return S;
}
// 5) a honeycomb on a branch, flowers, bees flying
function beeSet(E) {
  const S = desert(E, { ground: '#7FA85A', rock: '#5E8A4A', seed: 89 }); setSky(S, 'day');
  { const tr = WD.tree(3.2, '#4E9A3C'); tr.position.set(-2.5, 0, -6); S.scene.add(tr); }
  const hive = new THREE.Group(), hm = mat({ color: '#E0A82E', roughness: 0.5 });
  for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.55 - i * 0.07, 20, 12), hm); s.scale.y = 0.55; s.position.y = -i * 0.32; hive.add(s); }
  hive.position.set(-1.2, 4.0, -5.3); S.scene.add(hive);
  for (let i = 0; i < 40; i++) { const f = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 4), mat({ color: '#4E8A3A' })); st.position.y = 0.25; f.add(st);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), mat({ color: ['#F25C8A', '#FFD23F', '#FFFFFF', '#B86BF2'][i % 4] })); h.position.y = 0.52; f.add(h);
    f.position.set((rr(i) - 0.5) * 9, 0, -2 - rr(i + 3) * 7); S.scene.add(f); }
  const bm = mat({ color: '#F2C230' }), bk = mat({ color: '#1C1410' }), wm = new THREE.MeshBasicMaterial({ color: '#E6F4FF', transparent: true, opacity: 0.6, side: THREE.DoubleSide });
  S.bees = Array.from({ length: 12 }, (_, i) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), bm); b.scale.z = 1.4; g.add(b);
    [-0.04, 0.04].forEach((z) => { const s = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.012, 6, 12), bk); s.position.z = z; g.add(s); });
    const wings = [-1, 1].map((sd) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.08), wm); w.position.set(sd * 0.08, 0.08, 0); g.add(w); return w; });
    S.scene.add(g); return { g, wings }; });
  return S;
}
function beeTick(S, t) { S.bees.forEach(({ g, wings }, i) => { const a = t * (0.8 + rr(i) * 0.6) + i, r = 0.8 + rr(i + 3) * 1.6;
  g.position.set(-1.2 + Math.cos(a) * r, 3.4 + Math.sin(a * 1.7) * 0.6 - rr(i + 5) * 1.5, -5 + Math.sin(a) * r); g.rotation.y = -a; wings.forEach((w, k) => (w.rotation.x = Math.sin(t * 60 + k) * 0.8)); }); }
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
  const CL = classroom(E), TL = tilesSet(E), TH = thirdSet(E), KR = kursiSet(E), HR = hiraSet(E), BE = beeSet(E);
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
  ans(0, { note: 'seven glowing tiles in an arc light up 1..7; AL-FATIHAH · 7 AYAT', draw(lt, d, t) {
    const k = clamp(lt / (d * 0.7)); TL.tiles.forEach(({ m, n }, i) => { const s = eob(clamp(k * 8 - i)); m.material.color.set(s > 0.99 ? '#F2C230' : '#E0A92A'); m.scale.setScalar(Math.max(0.001, s)); m.visible = n.visible = s > 0.01; n.material.opacity = clamp(s); });
    TL.lab.material.opacity = clamp((lt - 0.8) / 0.4);
    shoot(TL.scene, [], V3(0, 5, 10), V3(0, 6, 6), V3(0, 7, -20), null, eio(clamp(lt / d)), 60);
  } });
  ans(1, { note: 'circle in three parts; one third lights gold; 1/3 AL-QURAN', draw(lt, d, t) {
    const g = clamp((lt - 0.6) / 0.5); TH.parts[0].material.color.set('#3A4C6C').lerp(new THREE.Color('#F2C230'), g); TH.parts[0].scale.setScalar(1 + 0.08 * Math.sin(Math.PI * g));
    TH.lab.material.opacity = clamp((lt - 0.9) / 0.4);
    shoot(TH.scene, [], V3(-2, 6, 8), V3(2, 7, 5), V3(0, 9.5, -22), null, eio(clamp(lt / d)), 60);
  } });
  ans(2, { note: 'night sky over the earth; AYAT KURSI · 2:255 card (the Kursi is never drawn)', draw(lt, d, t) {
    KR.lab.material.opacity = clamp((lt - 0.4) / 0.5);
    shoot(KR.scene, [], V3(0, 2, 14), V3(0, 4, 8), V3(0, 12, -40), V3(0, 18, -40), eio(clamp(lt / d)), 62);
  } });
  ans(3, { note: 'Jabal Nur at night, the mouth of Gua Hira softly lit (place only, no people)', draw(lt, d, t) {
    const g = eo(clamp(lt / 1.2)); HR.glow.intensity = 260 * g; HR.cave.material.color.set('#3A2A1E').lerp(new THREE.Color('#FFD98A'), g);
    shoot(HR.scene, [], V3(-14, 7, 42), V3(-6, 12, 24), V3(0, 15, -40), V3(0, 20, -36), eio(clamp(lt / d)), 55);
  } });
  ans(4, { note: 'honeycomb on a branch, flowers, bees flying', draw(lt, d, t) {
    beeTick(BE, t);
    shoot(BE.scene, [], V3(4.2, 2.6, 2.6), V3(2.8, 3.1, 0.6), V3(-1.2, 3.3, -5.3), null, eio(clamp(lt / d)), 50);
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

// KUIZ MUSLIM #4: RAMADAN & PUASA (Stickman 3D, Bahasa Malaysia, Revolab Ahmad x1.2, ~95.7 s)
// Answer shots: closed mushaf on a rehal (no script), crescent over a masjid, 1000 crescents, golden clouds + AR-RAYYAN name card (paradise never drawn), sahur table.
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
  { li: 1, q: 'Ayat yang mewajibkan puasa ke atas orang beriman terdapat dalam surah apa?', o: ["Ali 'Imran", "An-Nisa'", 'Al-Baqarah', "Al-Ma'idah"], a: 2, src: 'Surah Al-Baqarah 2:183', tag: 'C · AL-BAQARAH' },
  { li: 3, q: 'Al-Quran diturunkan pada bulan apa?', o: ['Syaaban', 'Rejab', 'Syawal', 'Ramadan'], a: 3, src: 'Surah Al-Baqarah 2:185', tag: 'D · RAMADAN' },
  { li: 5, q: 'Lailatul Qadar lebih baik daripada berapa bulan?', o: ['100', '1000', '70', '10 000'], a: 1, src: 'Surah Al-Qadr 97:3', tag: 'B · 1000 BULAN' },
  { li: 7, q: 'Apakah nama pintu syurga yang khas untuk orang berpuasa?', o: ['Ar-Rayyan', 'Al-Firdaus', 'As-Salam', 'Al-Kautsar'], a: 0, src: 'Sahih al-Bukhari 1896 · Sahih Muslim 1152', tag: 'A · AR-RAYYAN' },
  { li: 9, q: 'Menurut hadis, apakah yang ada pada makanan sahur?', o: ['Kekuatan', 'Kenyang', 'Keberkatan', 'Kesihatan'], a: 2, src: 'Sahih al-Bukhari 1923 · Sahih Muslim 1095', tag: 'C · KEBERKATAN' },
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
  ctx.fillStyle = '#FFD66B'; ctx.font = '900 30px Inter'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('KUIZ MUSLIM · 4', 66, 153); ctx.restore();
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
  tag('RAMADAN & PUASA', 520, X.lima - 0.1, Le(0) + 0.1, t, BLUE, 44);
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
  // 1000 counter during the Lailatul Qadar answer
  { const s0 = L(6), s1 = L(7) - 0.05; if (t > s0 && t < s1) { const a = fadeIO(t, s0 + 0.3, s1, 0.25), n = Math.round(lerp(1, 1000, eo(clamp((t - s0 - 0.3) / 1.6))));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 190px Inter'; ctx.lineJoin = 'round';
    ctx.lineWidth = 22; ctx.strokeStyle = '#0B0B10'; ctx.strokeText(String(n), 540, 1560); ctx.fillStyle = '#FFD66B'; ctx.fillText(String(n), 540, 1560); ctx.restore(); } }
  // outro
  const oA = clamp((t - L(11) + 0.05) / 0.35);
  if (oA > 0) { ctx.save(); ctx.globalAlpha = oA; ctx.fillStyle = 'rgba(18,22,34,0.84)'; ctx.beginPath(); ctx.roundRect(140, 230, 800, 230, 36); ctx.fill();
    ctx.fillStyle = '#FFD66B'; ctx.font = '900 56px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('BERAPA MARKAH ANDA?', 540, 300);
    ctx.fillStyle = '#FFFFFF'; ctx.font = '900 44px Inter'; ctx.fillText('? / 5  ·  tulis di komen', 540, 390); ctx.restore();
    pill('KUIZ MUSLIM #5 · AKAN DATANG', 1690, clamp((t - L(11) - 0.6) / 0.3), { size: 30 }); }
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
function sprite(key, s, bg, w = 3.2, h = 0.8) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: labelTex(key, s, { bg, w: 760, h: 190, size: s.length > 12 ? 64 : 84 }), toneMapped: false, depthWrite: false, transparent: true }));
  sp.scale.set(w, h, 1); return sp;
}
function crescentTex() {
  return WD.canvasTex('crescent', 256, 256, (g, w, h) => { g.clearRect(0, 0, w, h); g.fillStyle = '#FFE9A8'; g.beginPath(); g.arc(128, 128, 100, 0, 7); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(165, 105, 92, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over'; });
}
// mushaf (closed, plain cover, no script) on a rehal, placed on the classroom low table
function mushafOnTable(CL) {
  const G = new THREE.Group(), wood = mat({ map: WD.T.planks('#7A4A2A', [1, 0.4]) });
  [-1, 1].forEach((s) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.02, 0.2), wood); p.position.set(0, 0.1, s * 0.055); p.rotation.x = s * 0.55; G.add(p); });
  const cov = mat({ color: '#1E5B3E', roughness: 0.5 }), gold = mat({ color: '#D9B25A', metalness: 0.7, roughness: 0.3 }), page = mat({ color: '#F4ECD6', roughness: 0.9 });
  const B = new THREE.Group();
  const pages = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.21), page); B.add(pages);
  [-1, 1].forEach((sd) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.33, 0.012, 0.235), cov); c.position.y = sd * 0.041; B.add(c); });
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.094, 0.235), cov); spine.position.x = -0.165; B.add(spine);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.004, 0.17), gold); frame.position.y = 0.048; B.add(frame);
  const inner = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.006, 0.13), cov); inner.position.y = 0.049; B.add(inner);
  B.rotation.set(0.75, 0, 0); B.position.set(0, 0.22, 0.02); G.add(B);
  G.position.set(0, 0.37, -3.3); G.scale.setScalar(1.6); CL.scene.add(G);
  const glow = new THREE.PointLight('#FFE7A0', 0, 2.5, 1.5); glow.position.set(0, 1.0, -3.0); CL.scene.add(glow);
  // sahur food (hidden unless the sahur shot)
  const F = new THREE.Group(), white = mat({ color: '#F6F3EC', roughness: 0.4 });
  [[-0.4, -3.3], [0.4, -3.3]].forEach(([x, z]) => { const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.14, 0.02, 24), white); pl.position.set(x, 0.38, z); F.add(pl);
    const rice = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat({ color: '#FFFDF5', roughness: 0.9 })); rice.position.set(x, 0.39, z); F.add(rice); });
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat({ color: '#C9A06A' })); bowl.position.set(0, 0.48, -3.25); F.add(bowl);
  for (let i = 0; i < 7; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), mat({ color: '#5A2E18', roughness: 0.35 })); d.scale.set(1, 0.7, 1.6); d.position.set((rr(i) - 0.5) * 0.12, 0.45 + rr(i + 2) * 0.02, -3.25 + (rr(i + 5) - 0.5) * 0.12); d.rotation.y = rr(i + 9) * 3; F.add(d); }
  [-0.15, 0.15].forEach((x) => { const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.04, 0.13, 16), mat({ color: '#CFE8F2', transparent: true, opacity: 0.55, roughness: 0.05 })); gl.position.set(x, 0.44, -3.05); F.add(gl); });
  F.visible = false; CL.scene.add(F);
  return { mushaf: G, glow, food: F };
}
// crescent moon over a masjid at dusk; RAMADAN label
function hilalSet(E) {
  const S = desert(E, { ground: '#7E9A5A', rock: '#55704A', seed: 61 }); setSky(S, 'dusk'); stars(S);
  S.scene.add(mosque(0, -55, 0.7));
  for (let i = 0; i < 12; i++) { const tr = WD.tree(2 + rr(i) * 1.5, '#3E7A3A'); const a = rr(i + 3) * 6.28, r = 24 + rr(i + 1) * 16; tr.position.set(Math.cos(a) * r, 0, Math.sin(a) * r - 35); S.scene.add(tr); }
  const moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: crescentTex(), toneMapped: false, transparent: true, depthWrite: false })); moon.position.set(9, 26, -60); moon.scale.set(9, 9, 1); S.scene.add(moon);
  const lab = sprite('lbRamadan', 'RAMADAN', '#2E8A5A', 12, 3); lab.position.set(-2, 18, -50); S.scene.add(lab);
  S.moon = moon; S.lab = lab; return S;
}
// a night sky filling with 1000 tiny crescents
function seribuSet(E) {
  const S = desert(E, { ground: '#3A3550', rock: '#2A2638', seed: 67 }); setSky(S, 'night'); stars(S);
  const N = 1000, pos = [];
  for (let i = 0; i < N; i++) { const u = rr(i * 1.3), v = rr(i * 2.7 + 1); pos.push((u - 0.5) * 70, 6 + v * 70, -60 - rr(i + 7) * 20); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setDrawRange(0, 0);
  S.moons = new THREE.Points(g, new THREE.PointsMaterial({ map: crescentTex(), size: 22, sizeAttenuation: false, transparent: true, depthWrite: false, toneMapped: false, alphaTest: 0.1 }));
  S.scene.add(S.moons); S.N = N; return S;
}
// golden clouds with a name card only (paradise and its gate are never drawn)
function cloudSet(E) {
  const S = { scene: new THREE.Scene() }; S.sky = WD.sky(S.scene, { r: 500 }); S.sun = WD.sunlight(S.scene, E, { pos: [10, 16, 12] }); setSky(S, 'dawn');
  const list = []; for (let i = 0; i < 40; i++) list.push([(rr(i) - 0.5) * 120, -6 + rr(i + 3) * 30, -20 - rr(i + 6) * 90, 10 + rr(i + 9) * 16]);
  S.clouds = WD.clouds(S.scene, list, '#FFE2B0');
  const lab = sprite('lbRayyan', 'AR-RAYYAN', '#C9971F', 8, 2); lab.position.set(0, 9, 2); lab.material.depthTest = false; lab.renderOrder = 10; S.scene.add(lab); S.lab = lab;
  const rays = new THREE.Mesh(new THREE.ConeGeometry(30, 80, 32, 1, true), new THREE.MeshBasicMaterial({ color: '#FFF1C4', transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }));
  rays.position.set(0, 50, -70); S.scene.add(rays);
  return S;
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
  const CL = classroom(E), MU = mushafOnTable(CL), HL = hilalSet(E), SR = seribuSet(E), CS = cloudSet(E);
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
  const resetBooks = () => { MU.mushaf.visible = MU.food.visible = false; MU.glow.intensity = 0; Object.values(CL.books).forEach((b) => { b.cov.material.emissiveIntensity = 0; b.g.position.z = 0.02; }); CL.glow.intensity = 0; };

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
  ans(0, { note: 'closed mushaf (plain cover, no script) on a rehal on the low table, soft glow; push in', draw(lt, d, t) {
    put(CL.scene); resetBooks(); MU.mushaf.visible = true; MU.food.visible = false; MU.glow.intensity = 1.8 * eo(clamp(lt / 0.8));
    shoot(CL.scene, [], V3(-0.9, 1.5, -1.2), V3(-0.45, 1.2, -2.1), V3(0, 0.62, -3.3), null, eio(clamp(lt / d)), 45);
  } });
  ans(1, { note: 'crescent moon over a masjid at dusk; RAMADAN label pops on the word', draw(lt, d, t) {
    const a = clamp((t - Wd('ramadan', Q[1].li + 1) + 0.1) / 0.3); HL.lab.visible = a > 0; HL.lab.material.opacity = a; const sc = 1 + 0.15 * Math.sin(Math.PI * a); HL.lab.scale.set(12 * sc, 3 * sc, 1);
    HL.moon.material.opacity = eo(clamp(lt / 0.8));
    shoot(HL.scene, [], V3(-3, 2.5, 14), V3(2, 3.5, 10), V3(2, 16, -50), V3(2, 18, -50), eio(clamp(lt / d)), 60);
  } });
  ans(2, { note: 'night sky fills with 1000 tiny crescents; counter overlay to 1000', draw(lt, d, t) {
    SR.moons.geometry.setDrawRange(0, Math.round(SR.N * eo(clamp((lt - 0.3) / 1.6))));
    shoot(SR.scene, [], V3(0, 2, 18), V3(0, 3, 12), V3(0, 25, -60), V3(0, 35, -60), eio(clamp(lt / d)), 65);
  } });
  ans(3, { note: 'golden clouds and light; AR-RAYYAN name card only (no gate, no paradise drawn)', draw(lt, d, t) {
    const a = clamp((t - Wd('arrayyan', Q[3].li + 1) + 0.1) / 0.3); CS.lab.visible = a > 0; CS.lab.material.opacity = a; const sc = 1 + 0.15 * Math.sin(Math.PI * a); CS.lab.scale.set(8 * sc, 2 * sc, 1);
    shoot(CS.scene, [], V3(0, 6, 30), V3(0, 9, 22), V3(0, 9, 2), V3(0, 10, 2), eio(clamp(lt / d)), 55);
  } });
  ans(4, { note: 'sahur: Adam and atuk at the low table with rice, dates and water', draw(lt, d, t) {
    put(CL.scene); resetBooks(); MU.mushaf.visible = false; MU.glow.intensity = 0; MU.food.visible = true;
    seat(t, 'happy', [[40, 95], [10, 10]], 'happy', [[10, 10], [40, 95]]);
    shoot(CL.scene, [hm, ad], V3(-0.5, 1.2, 1.4), V3(0.3, 1.0, 0.9), V3(0.05, 0.55, -2.6), null, eio(clamp(lt / d)), 48);
  } });
  add({ id: 'S11', at: cut(11), note: 'outro: atuk and Adam cheer; score card', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'laugh', [[150, 20], [150, 20]], 'happy', [[10, 10], [60, 120]], { bob: -Math.abs(Math.sin(t * 7)) * 20 });
    shoot(CL.scene, [hm, ad], V3(0, 1.15, 1.6), V3(0, 1.4, 2.6), V3(0.05, 0.62, -2.25), null, eio(clamp(lt / d)));
  } });
  cue(cut(11), 'whoosh', { gain: 0.5 });

  S.forEach((s) => { const f = s.draw; s.draw = function (lt, d, t, blit) { f.call(this, lt, d, t); blit(); if (!CLEAN) overlays(t); }; });
  return { shots: S, cues: CUES };
}

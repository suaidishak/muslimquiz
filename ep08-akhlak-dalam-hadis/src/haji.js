// Shared kit for Panduan Haji episodes 11+: looks, 2D overlay helpers, and sets (Mina tents, desert plain, hotel street, bus).
import * as THREE from 'three';
import { ctx, clamp, lerp, eo, eob, rnd } from './core/lib.js';
import * as WD from './core/world.js';

export const CLEAN = new URLSearchParams(location.search).has('clean');
export const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
export const mix = (a, b, k) => a.clone().lerp(b, k);
export const blink = (t, off = 0) => (((t + off) % 3.1) < 0.12 ? 1 : 0);
export const mat = WD.mat;
export const fadeIO = (t, a, b, f = 0.3) => Math.min(clamp((t - a) / f), clamp((b - t) / f));

export const WH = '#FBFAF6';
export const IHRAM = { body: WH, pattern: 'ihram', hat: 'none', sleeve: 'upper', sleeveCol: WH, sleeveW: 46, robe: { col: WH, hem: 935 } };
export const LOOK = {
  hamidIhram: { ...IHRAM, extra: ['mustache', 'glasses'] },
  hamid: { body: '#2E8A5A', hat: 'songkok', hatCol: '#1E1D24', extra: ['mustache', 'glasses'], sleeve: 'long', sleeveCol: '#2E8A5A', robe: { col: '#2E8A5A', hem: 975, split: true, sampin: '#7A1F2E', sampinTo: 770, sampinLine: '#E2B33C' } },
  jw: { body: WH, hat: 'hijab', hatCol: '#FFFFFF', sleeve: 'long', sleeveCol: WH, robe: { col: WH, hem: 990, flare: 1.25 } },
  jwBlack: { body: '#24232A', hat: 'hijab', hatCol: '#24232A', sleeve: 'long', sleeveCol: '#24232A', robe: { col: '#24232A', hem: 990, flare: 1.25 } },
  som: { body: '#FBFAF6', hat: 'hijab', hatCol: '#7A3A6A', sleeve: 'long', sleeveCol: '#FBFAF6', robe: { col: '#FBFAF6', hem: 990, flare: 1.25 } },
};

// ---------- 2D overlays ----------
export function pill(text, y, a, { bg = 'rgba(18,22,34,0.78)', fg = '#FFE7A8', size = 34 } = {}) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `800 ${size}px Inter`; const w = ctx.measureText(text).width + 56;
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(540 - w / 2, y - size * 0.9, w, size * 1.8, size * 0.9); ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 540, y + 2); ctx.restore();
}
export const src = (text, t, a, b) => pill(text, 1690, fadeIO(t, a, b), { size: 26 });
export function stamp(text, y, at, until, t, col, rot = -0.08, size = 76) {
  const a = Math.min(clamp((t - at) / 0.12), clamp((until - t) / 0.15)); if (a <= 0) return;
  const k = eob(clamp((t - at) / 0.25));
  ctx.save(); ctx.globalAlpha = a; ctx.translate(540, y); ctx.rotate(rot); ctx.scale(1.25 - 0.25 * k, 1.25 - 0.25 * k);
  ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(text).width + 70;
  ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.beginPath(); ctx.roundRect(-w / 2, -66, w, 132, 22); ctx.fill(); ctx.stroke();
  ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 0, 5); ctx.restore();
}
export function tag(text, y, at, until, t, col, size = 46) {
  const a = Math.min(clamp((t - at) / 0.18), clamp((until - t) / 0.2)); if (a <= 0) return;
  const dx = (1 - eo(clamp((t - at) / 0.3))) * -80;
  ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(text).width + 70;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(540 - w / 2 + dx, y - size * 0.92, w, size * 1.84, size * 0.92); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, 540 + dx, y + 3); ctx.restore();
}
export function tick(x, y, s, a, col) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x - s * 0.5, y); ctx.lineTo(x - s * 0.15, y + s * 0.35); ctx.lineTo(x + s * 0.55, y - s * 0.4); ctx.stroke(); ctx.restore();
}
export function card(x, y, w, h, a, col) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = 'rgba(18,22,34,0.86)'; ctx.beginPath(); ctx.roundRect(x, y, w, h, 30); ctx.fill(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
export function pillAt(text, x, y, a, col, size = 38) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${size}px Inter`; const w = ctx.measureText(text).width + 56;
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - w / 2, y - size * 0.95, w, size * 1.9, size * 0.95); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();
  ctx.fillStyle = '#FFFFFF'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(text, x, y + 2); ctx.restore(); }
export function text(s, x, y, a, { size = 44, col = '#FFFFFF', align = 'center', weight = 800 } = {}) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.font = `${weight} ${size}px Inter`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillText(s, x, y); ctx.restore();
}
export function badge(n) {
  ctx.save(); ctx.globalAlpha = 0.92; ctx.fillStyle = 'rgba(18,22,34,0.7)'; ctx.beginPath(); ctx.roundRect(40, 120, 350, 64, 32); ctx.fill();
  ctx.fillStyle = '#FFD66B'; ctx.font = '900 30px Inter'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(`PANDUAN HAJI · ${n}`, 66, 153); ctx.restore();
}
/** 4-step tracker at y 1580: names, colours, act (index of active step), alpha */
export function tracker(names, cols, act, a) {
  if (a <= 0) return;
  names.forEach((n, i) => { const x = 540 + (i - 1.5) * 240, y = 1580, k = i <= act, big = act === i ? 1.1 : 1;
    ctx.save(); ctx.globalAlpha = a * (act === i ? 1 : 0.55); ctx.translate(x, y); ctx.scale(big, big);
    ctx.fillStyle = k ? cols[i] : 'rgba(18,22,34,0.75)'; ctx.beginPath(); ctx.roundRect(-108, -38, 216, 76, 38); ctx.fill(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.font = `900 ${n.length > 9 ? 24 : n.length > 7 ? 28 : 34}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(n, 0, 3); ctx.restore(); });
}
export function endCard(t, at, ep, title) {
  const eA = clamp((t - at) / 0.35); if (eA <= 0) return;
  ctx.save(); ctx.globalAlpha = eA; ctx.fillStyle = 'rgba(18,22,34,0.82)'; ctx.beginPath(); ctx.roundRect(170, 230, 740, 200, 36); ctx.fill();
  ctx.fillStyle = '#FFD66B'; ctx.font = '900 44px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(ep, 540, 290);
  ctx.fillStyle = '#FFFFFF'; ctx.font = `900 ${title.length > 16 ? 46 : 54}px Inter`; ctx.fillText(title, 540, 365); ctx.restore();
}
/** date chip: big day number + month */
export function dateChip(x, y, day, month, a, col = '#B8343F') {
  if (a <= 0) return; const k = eob(clamp(a));
  ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(x, y); ctx.scale(k, k);
  ctx.fillStyle = '#FFFDF6'; ctx.beginPath(); ctx.roundRect(-110, -120, 220, 240, 26); ctx.fill(); ctx.strokeStyle = '#2A2333'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-110, -120, 220, 70, [26, 26, 0, 0]); ctx.fill();
  ctx.fillStyle = '#FFFFFF'; ctx.font = '900 30px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(month, 0, -84);
  ctx.fillStyle = '#2A2333'; ctx.font = '900 120px Inter'; ctx.fillText(String(day), 0, 32); ctx.restore();
}
/** small 2D icons: 'sun','dusk','moon','dawn','drop','bus','tent','stone','clock' */
export function icon(kind, x, y, r, a = 1) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.lineWidth = r * 0.12; ctx.strokeStyle = '#2A2333'; ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (kind === 'sun' || kind === 'dusk' || kind === 'dawn') {
    const c = kind === 'sun' ? '#FFC83D' : kind === 'dusk' ? '#F28A3C' : '#F7B15A';
    if (kind !== 'sun') { ctx.save(); ctx.beginPath(); ctx.rect(-r * 1.3, -r * 1.3, r * 2.6, r * 1.45); ctx.clip(); }
    for (let i = 0; i < 8; i++) { const an = i / 8 * Math.PI * 2; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r * 0.75, Math.sin(an) * r * 0.75); ctx.lineTo(Math.cos(an) * r * 1.05, Math.sin(an) * r * 1.05); ctx.stroke(); }
    ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r * 0.55, 0, 7); ctx.fill();
    if (kind !== 'sun') { ctx.restore(); ctx.strokeStyle = '#2A2333'; ctx.beginPath(); ctx.moveTo(-r * 1.1, r * 0.15); ctx.lineTo(r * 1.1, r * 0.15); ctx.stroke(); }
  } else if (kind === 'moon') {
    ctx.fillStyle = '#F4E7A6'; ctx.beginPath(); ctx.arc(0, 0, r * 0.7, 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'destination-out'; ctx.beginPath(); ctx.arc(r * 0.32, -r * 0.18, r * 0.6, 0, 7); ctx.fill();
  } else if (kind === 'drop') {
    ctx.fillStyle = '#4BA3E3'; ctx.beginPath(); ctx.moveTo(0, -r); ctx.bezierCurveTo(r * 0.8, -r * 0.1, r * 0.75, r * 0.75, 0, r * 0.75); ctx.bezierCurveTo(-r * 0.75, r * 0.75, -r * 0.8, -r * 0.1, 0, -r); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.ellipse(-r * 0.25, r * 0.2, r * 0.12, r * 0.22, 0.4, 0, 7); ctx.fill();
  } else if (kind === 'stone') {
    ctx.fillStyle = '#8D8577'; [[-0.4, 0.2], [0.3, 0.3], [0, -0.25]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.ellipse(dx * r, dy * r, r * 0.32, r * 0.24, dx, 0, 7); ctx.fill(); ctx.stroke(); });
  }
  ctx.restore();
}

// ---------- 3D sets ----------
export function labelTex(key, s, { bg = '#2E5E4E', fg = '#FFFFFF', w = 760, h = 160, size = 72 } = {}) {
  return WD.canvasTex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = fg; g.font = `900 ${size}px Inter`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, w / 2, h / 2 + 4); });
}
export function signPost(text, { w = 2.6, h = 0.6, bg = '#2E5E4E', poleH = 2.6 } = {}) {
  const g = new THREE.Group();
  const p = new THREE.Mesh(new THREE.BoxGeometry(0.1, poleH, 0.1), mat({ color: '#5B5F66' })); p.position.y = poleH / 2; g.add(p);
  const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: labelTex('sp' + text, text, { bg, w: Math.round(760 * w / 2.6), h: 160 }), toneMapped: false, side: THREE.DoubleSide }));
  s.position.y = poleH + h / 2 - 0.05; g.add(s); return g;
}
/** sky presets for the time-of-day shader sky */
export const SKY = {
  day: { top: '#3D8EE0', hor: '#DCEEF8', key: 2.6, keyCol: '#FFF0D6', hemi: 1.2 },
  dusk: { top: '#3A4C8C', hor: '#F2A25C', key: 1.4, keyCol: '#FFB47A', hemi: 0.75 },
  night: { top: '#0E1430', hor: '#2A3566', key: 0.35, keyCol: '#AFC2FF', hemi: 0.4 },
  dawn: { top: '#4E78C2', hor: '#F7C58A', key: 1.6, keyCol: '#FFD7A6', hemi: 0.85 },
};
export function setSky(set, a, b = a, k = 0) {
  const A = SKY[a], B = SKY[b], u = set.sky.material.uniforms;
  u.top.value.set(A.top).lerp(new THREE.Color(B.top), k); u.hor.value.set(A.hor).lerp(new THREE.Color(B.hor), k); u.gnd.value.copy(u.hor.value);
  set.sun.key.intensity = lerp(A.key, B.key, k); set.sun.key.color.set(A.keyCol).lerp(new THREE.Color(B.keyCol), k);
  const hemi = set.sun.group.children.find((o) => o.isHemisphereLight); if (hemi) hemi.intensity = lerp(A.hemi, B.hemi, k);
  set.sun.rim.intensity = lerp(A.key, B.key, k) * 0.15; set.scene.environmentIntensity = lerp(A.key, B.key, k) * 0.1;
  if (set.stars) set.stars.material.opacity = clamp((1.2 - lerp(A.key, B.key, k)) / 0.85);
  if (set.lamps) set.lamps.forEach((m) => (m.emissiveIntensity = lerp(A.key < 1 ? 2.2 : 0.3, B.key < 1 ? 2.2 : 0.3, k)));
}
/** desert plain with rocky hills; returns { scene, sun, sky } */
export function desert(E, { ground = '#D9C6A2', rock = '#A27E5A', hillR = 90, seed = 1 } = {}) {
  const scene = new THREE.Scene();
  const sky = WD.sky(scene, { top: SKY.day.top, horizon: SKY.day.hor, ground: SKY.day.hor, r: 500 });
  const sun = WD.sunlight(scene, E, { pos: [10, 16, 12], target: [0, 0, 0], box: 22, sky: '#D8EAFF', ground: '#E8DCC4', hemi: 1.2 });
  const tex = WD.T.dirt(ground, [40, 40], false);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(300, 64), mat({ map: tex, roughness: 0.95 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const rm = mat({ color: rock, roughness: 1, flatShading: true });
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + rnd(i + seed) * 0.2, r = hillR + rnd(i * 3 + seed) * 50, s = 14 + rnd(i * 7 + seed) * 22;
    const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 1), rm); m.scale.set(s, s * (0.35 + rnd(i * 5) * 0.35), s * 0.8); m.position.set(Math.cos(a) * r, -s * 0.12, Math.sin(a) * r); m.rotation.y = rnd(i) * 3; scene.add(m); }
  return { scene, sun, sky };
}
/** Mina tent city: white peaked tents in blocks along a central road (x = 0, -z). */
export function minaTents(set, { x0 = -40, x1 = 40, z0 = -80, z1 = -3, aisle = 3.2, step = 3.3 } = {}) {
  const pts = [];
  for (let x = x0; x <= x1; x += step) for (let z = z0; z <= z1; z += step) { if (Math.abs(x) < aisle + 1.4) continue; if (Math.abs(((z - z0) % 26)) < 3.3) continue; pts.push([x, z]); }
  const base = new THREE.InstancedMesh(new THREE.BoxGeometry(2.9, 1.5, 2.9), mat({ color: '#F6F4EE', roughness: 0.7 }), pts.length);
  const roof = new THREE.InstancedMesh(new THREE.ConeGeometry(2.08, 1.2, 4, 1), mat({ color: '#FFFFFF', roughness: 0.6 }), pts.length);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.PI / 4), one = new THREE.Vector3(1, 1, 1);
  pts.forEach(([x, z], i) => { base.setMatrixAt(i, m4.compose(V3(x, 0.75, z), new THREE.Quaternion(), one)); roof.setMatrixAt(i, m4.compose(V3(x, 2.1, z), q, one)); });
  base.castShadow = base.receiveShadow = roof.castShadow = true; set.scene.add(base, roof);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(aisle * 2, 200), mat({ color: '#B9B2A6', roughness: 0.9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, -60); road.receiveShadow = true; set.scene.add(road);
  set.lamps = [];
  for (let z = -2; z > -90; z -= 9) [-1, 1].forEach((sd) => { const l = WD.lamp(); l.position.set(sd * (aisle + 0.4), 0, z); l.scale.setScalar(1.4); set.scene.add(l); l.traverse((o) => { if (o.material && o.material.emissive) set.lamps.push(o.material); }); });
  return set;
}
/** a single tent with an open front (for close shots), facing +z */
export function openTent(x, z, w = 6, d = 5) {
  const g = new THREE.Group(), cloth = mat({ color: '#F6F4EE', roughness: 0.7, side: THREE.DoubleSide });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, 2.2), cloth); back.position.set(0, 1.1, -d / 2); g.add(back);
  [-1, 1].forEach((s) => { const sd = new THREE.Mesh(new THREE.PlaneGeometry(d, 2.2), cloth); sd.rotation.y = Math.PI / 2; sd.position.set(s * w / 2, 1.1, 0); g.add(sd); });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) / 2, 1.5, 4, 1, true), cloth); roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, d / w); roof.position.y = 2.95; g.add(roof);
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.3, d - 0.3), mat({ color: '#8E2F3A', map: WD.canvasTex('rug', 256, 256, (q, W, H) => { q.fillStyle = '#8E2F3A'; q.fillRect(0, 0, W, H); q.strokeStyle = '#D9B25A'; q.lineWidth = 6; for (let i = 0; i < 4; i++) q.strokeRect(10 + i * 18, 10 + i * 18, W - 20 - i * 36, H - 20 - i * 36); }, [3, 2]) }));
  rug.rotation.x = -Math.PI / 2; rug.position.y = 0.02; rug.receiveShadow = true; g.add(rug);
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.position.set(x, 0, z); return g;
}
/** coach bus (white with a stripe), facing +z */
export function bus(col = '#2E8A5A') {
  const g = new THREE.Group(), body = mat({ color: '#F4F4F2', roughness: 0.4, metalness: 0.1 }), dark = mat({ color: '#1E2128', roughness: 0.3 });
  const b = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.9, 11), body); b.position.y = 1.85; b.castShadow = true; g.add(b);
  [-1, 1].forEach((s) => { const w = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.0), dark); w.rotation.y = s * Math.PI / 2; w.position.set(s * 1.26, 2.45, 0); g.add(w);
    const st = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 0.3), mat({ color: col })); st.rotation.y = s * Math.PI / 2; st.position.set(s * 1.262, 1.5, 0); g.add(st); });
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 1.5), dark); ws.position.set(0, 2.3, 5.51); g.add(ws);
  [[-1.1, 3.6], [1.1, 3.6], [-1.1, -3.6], [1.1, -3.6]].forEach(([x, z]) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.35, 16), dark); w.rotation.z = Math.PI / 2; w.position.set(x, 0.5, z); g.add(w); });
  return g;
}
/** street of tall hotel blocks (Makkah lodging), road along x; buildings at -z */
export function hotelStreet(E) {
  const scene = new THREE.Scene();
  const sky = WD.sky(scene, { top: SKY.day.top, horizon: SKY.day.hor, ground: SKY.day.hor, r: 500 });
  const sun = WD.sunlight(scene, E, { pos: [8, 16, 12], target: [0, 0, -3], box: 16, sky: '#D8EAFF', ground: '#E0D8C8', hemi: 1.2 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat({ color: '#CFCAC0', roughness: 0.9 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const road = new THREE.Mesh(new THREE.PlaneGeometry(400, 8), mat({ color: '#5E6066', roughness: 0.9 })); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.01, 6); scene.add(road);
  const win = (col) => WD.canvasTex('hw' + col, 256, 512, (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); for (let y = 16; y < h; y += 40) for (let x = 16; x < w; x += 48) { g.fillStyle = '#5D7E96'; g.fillRect(x, y, 30, 24); } }, [2, 4]);
  [['#EDE4D3', -14, 30], ['#E4D9C4', -5, 42], ['#EEE9DF', 5, 36], ['#DDD2BE', 15, 48], ['#E9E1D0', 25, 32], ['#E3DACA', -24, 38]].forEach(([c, x, h]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(9, h, 9), mat({ map: win(c) })); b.position.set(x, h / 2, -6); b.castShadow = b.receiveShadow = true; scene.add(b); });
  const canopy = new THREE.Mesh(new THREE.BoxGeometry(6, 0.25, 2.5), mat({ color: '#D9B25A', metalness: 0.5, roughness: 0.4 })); canopy.position.set(5, 3.4, -0.4); scene.add(canopy);
  const door = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.2), mat({ color: '#3B4A58', roughness: 0.2 })); door.position.set(5, 1.6, -1.48); scene.add(door);
  return { scene, sun, sky };
}

/** Arafah plain: desert + Jabal Rahmah (rocky hill with a white pillar) at -z, neem trees, canopy tents */
export function arafah(E) {
  const set = desert(E, { ground: '#D6C29C', rock: '#9C7A58', seed: 11 });
  const rm = mat({ color: '#8E6E52', roughness: 1, flatShading: true });
  const hill = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 2), rm); hill.scale.set(16, 9, 13); hill.position.set(-6, -2.5, -46); hill.castShadow = true; set.scene.add(hill);
  for (let i = 0; i < 14; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), rm); const s = 1.5 + rnd(i) * 2.5; r.scale.setScalar(s); r.position.set(-6 + (rnd(i * 3) - 0.5) * 26, 1 + rnd(i * 5) * 4, -40 + (rnd(i * 7) - 0.5) * 10); set.scene.add(r); }
  const pil = new THREE.Mesh(new THREE.BoxGeometry(1.0, 7, 1.0), mat({ color: '#F4F2EC' })); pil.position.set(-6, 9.5, -46); pil.castShadow = true; set.scene.add(pil);
  const neem = (x, z, s = 1) => { const t = WD.tree(s, '#4E8A3C'); t.position.set(x, 0, z); t.scale.multiplyScalar(1.5); set.scene.add(t); };
  [[-12, -6], [9, -4], [16, -14], [-20, -16], [5, -22], [-14, 4], [22, 2], [-26, -4], [28, -20], [12, 8]].forEach(([x, z], i) => neem(x, z, 0.9 + rnd(i) * 0.4));
  set.canopies = [];
  const cloth = mat({ color: '#F3EFE6', roughness: 0.8, side: THREE.DoubleSide }), poleM = mat({ color: '#9A9AA0' });
  const canopy = (x, z, w = 8, d = 6) => { const g = new THREE.Group(); const roof = new THREE.Mesh(new THREE.BoxGeometry(w, 0.15, d), cloth); roof.position.y = 3.2; roof.castShadow = true; g.add(roof);
    const ridge = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, d) / 2, 0.9, 4, 1), cloth); ridge.rotation.y = Math.PI / 4; ridge.scale.set(1, 1, d / w); ridge.position.y = 3.7; ridge.castShadow = true; g.add(ridge);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 3.2, 8), poleM); p.position.set(a * (w / 2 - 0.2), 1.6, b * (d / 2 - 0.2)); g.add(p); });
    const rug = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.4, d - 0.4), mat({ color: '#2E6E5A' })); rug.rotation.x = -Math.PI / 2; rug.position.y = 0.02; rug.receiveShadow = true; g.add(rug);
    g.position.set(x, 0, z); set.scene.add(g); set.canopies.push(g); return g; };
  [[-30, -26], [-18, -28], [18, -28], [30, -26], [-34, -12], [34, -12], [26, -34], [-26, -34]].forEach(([x, z]) => canopy(x, z));
  set.mainCanopy = canopy(14, 14, 7, 5);
  return set;
}

/** toon tint for the current light (white by day, cool blue at night) */
export function toonTint(set) { const k = clamp((1.7 - set.sun.key.intensity) / 1.35); return '#' + new THREE.Color('#FFFFFF').lerp(new THREE.Color('#8C97C6'), k * 0.75).getHexString(); }
export function stars(set, n = 900) {
  const pos = []; for (let i = 0; i < n; i++) { const u = rnd(i * 1.7), v = rnd(i * 3.1) * 0.9 + 0.08, a = u * Math.PI * 2, r = 420; pos.push(Math.cos(a) * Math.cos(v * 1.5) * r, Math.sin(v * 1.5) * r, Math.sin(a) * Math.cos(v * 1.5) * r); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  set.stars = new THREE.Points(g, new THREE.PointsMaterial({ color: '#FFFFFF', size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false })); set.scene.add(set.stars); return set;
}
/** simple mosque (box hall + dome + two minarets), facing +z */
export function mosque(x, z, s = 1) {
  const g = new THREE.Group(), w = mat({ color: '#EDE6D8' }), gm = mat({ color: '#9FB7C8', metalness: 0.3, roughness: 0.4 });
  const hall = new THREE.Mesh(new THREE.BoxGeometry(30, 8, 14), w); hall.position.y = 4; g.add(hall);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), gm); dome.position.y = 8; g.add(dome);
  [-17, 17].forEach((mx) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 1.1, 26, 12), w); m.position.set(mx, 13, 4); g.add(m); const c = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3, 12), gm); c.position.set(mx, 27.5, 4); g.add(c); });
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  g.position.set(x, 0, z); g.scale.setScalar(s); return g;
}
/** Muzdalifah: open gravel plain, floodlight towers, mats, pebbles, mosque far at -z, stars */
export function muzdalifah(E) {
  const set = desert(E, { ground: '#BCAE93', rock: '#7F6A55', seed: 21 }); stars(set);
  set.lamps = set.lamps || [];
  const poleM = mat({ color: '#6E7178' });
  [[-14, -10], [12, -6], [-6, -30], [20, -26], [-28, -18], [4, 10], [-20, 6]].forEach(([x, z]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.25, 14, 8), poleM); p.position.set(x, 7, z); set.scene.add(p);
    const hm = new THREE.MeshStandardMaterial({ color: '#FFF6DA', emissive: '#FFE9B0', emissiveIntensity: 0.3 }); set.lamps.push(hm);
    const h = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.8, 0.4), hm); h.position.set(x, 14.2, z); h.lookAt(0, 0, 0); set.scene.add(h); });
  const cols = ['#8E2F3A', '#2E6E5A', '#3C5A8E', '#B07A2E', '#6A3D6E'];
  for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.2), mat({ color: cols[i % 5] })); m.rotation.x = -Math.PI / 2; m.rotation.z = rnd(i) * 3;
    m.position.set((rnd(i * 3.3) - 0.5) * 50, 0.015, -rnd(i * 5.1) * 40 + 6); m.receiveShadow = true; set.scene.add(m); }
  const pb = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.03, 0), mat({ color: '#9A9384', roughness: 1 }), 120); const m4 = new THREE.Matrix4();
  for (let i = 0; i < 120; i++) pb.setMatrixAt(i, m4.makeTranslation((rnd(i * 2.3) - 0.5) * 2.4, 0.02, (rnd(i * 4.7) - 0.5) * 1.4 + 2.9)); set.scene.add(pb);
  set.scene.add(mosque(0, -70, 1));
  return set;
}

// ---- from Episode 10 (mataf) and Episode 8 (jamrah) ----
export const KA = 2.8;                                      // half-width of the Kaabah
export const HA = V3(KA + 0.04, 1.5, KA + 0.04);            // Hajar Aswad corner (+x +z)
export const MQ = V3(1.2, 0, 5.8);                          // Maqam Ibrahim, in front of the door face
export function mataf(E) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#3D8EE0', horizon: '#DCEEF8', ground: '#DCEEF8', r: 500 });
  const sun = WD.sunlight(scene, E, { pos: [10, 18, 12], target: [0, 0, 0], box: 22, sky: '#D8EAFF', ground: '#E8E2D6', hemi: 1.2 });
  const marble = WD.canvasTex('mataf', 512, 512, (g, w, h) => { g.fillStyle = '#ECE8DF'; g.fillRect(0, 0, w, h); g.strokeStyle = '#E0DBD0'; g.lineWidth = 3; for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } }, [70, 70]);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(200, 64), mat({ map: marble, roughness: 0.45 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const black = mat({ color: '#17171B', roughness: 0.75 }), gold = mat({ color: '#D9B25A', metalness: 0.75, roughness: 0.3 }), white = mat({ color: '#F6F3EC', roughness: 0.6 });
  const kb = new THREE.Mesh(new THREE.BoxGeometry(KA * 2, 6.4, KA * 2), black); kb.position.y = 3.2; kb.castShadow = kb.receiveShadow = true; scene.add(kb);
  const band = new THREE.Mesh(new THREE.BoxGeometry(KA * 2 + 0.06, 0.55, KA * 2 + 0.06), gold); band.position.y = 4.9; scene.add(band);
  const base = new THREE.Mesh(new THREE.BoxGeometry(KA * 2 + 0.5, 0.3, KA * 2 + 0.5), mat({ color: '#CFCAC0' })); base.position.y = 0.15; base.receiveShadow = true; scene.add(base);
  const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.0, 0.08), gold); door.position.set(1.2, 3.2, KA + 0.02); scene.add(door);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 10, 24), mat({ color: '#C9CDD3', metalness: 0.9, roughness: 0.25 }));
  ring.position.copy(HA); ring.rotation.y = Math.PI / 4; scene.add(ring);
  const stone = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), mat({ color: '#2B2420', roughness: 0.5 })); stone.position.copy(HA); scene.add(stone);
  // Hijr Ismail: low semicircular wall on the far side
  for (let i = 0; i <= 14; i++) { const a = Math.PI * i / 14, w = new THREE.Mesh(new THREE.BoxGeometry(0.75, 1.3, 0.45), white);
    w.position.set(Math.cos(a) * 3.4, 0.65, -KA - 0.2 - Math.sin(a) * 3.0); w.rotation.y = -a + Math.PI / 2; w.castShadow = true; scene.add(w); }
  // Maqam Ibrahim: pedestal + gold lattice dome
  const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.55, 0.35, 24), white); ped.position.set(MQ.x, 0.175, MQ.z); scene.add(ped);
  const cage = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 1.2, 16, 4, true), mat({ color: '#D9B25A', metalness: 0.8, roughness: 0.3, wireframe: true })); cage.position.set(MQ.x, 0.95, MQ.z); scene.add(cage);
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 1.18, 16), mat({ color: '#CFE3E8', transparent: true, opacity: 0.45, roughness: 0.1 })); glass.position.copy(cage.position); scene.add(glass);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.37, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), gold); cap.position.set(MQ.x, 1.55, MQ.z); scene.add(cap);
  // two-level colonnade ring + minarets
  const sh = new THREE.Shape(); sh.moveTo(-1.9, 0); sh.lineTo(1.9, 0); sh.lineTo(1.9, 4.2); sh.lineTo(-1.9, 4.2); sh.lineTo(-1.9, 0);
  const hole = new THREE.Path(); hole.moveTo(-1.3, 0); hole.lineTo(-1.3, 2.4); hole.quadraticCurveTo(-1.3, 3.5, 0, 3.75); hole.quadraticCurveTo(1.3, 3.5, 1.3, 2.4); hole.lineTo(1.3, 0); hole.lineTo(-1.3, 0); sh.holes.push(hole);
  const archG = new THREE.ExtrudeGeometry(sh, { depth: 0.6, bevelEnabled: false });
  const N = 40, R = 24;
  for (let k = 0; k < 2; k++) for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, m = new THREE.Mesh(archG, white);
    m.position.set(Math.cos(a) * R * (1 + k * 0.06), k * 4.4, Math.sin(a) * R * (1 + k * 0.06)); m.lookAt(0, k * 4.4, 0); m.receiveShadow = true; scene.add(m); }
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(R + 3, R + 3, 9, 48, 1, true), mat({ color: '#CFC6B4', side: THREE.BackSide })); shade.position.y = 4.5; scene.add(shade);
  [0.6, 2.2, 3.8, 5.3].forEach((a) => { const mn = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 1.0, 26, 12), white); mn.position.set(Math.cos(a) * 32, 13, Math.sin(a) * 32); scene.add(mn);
    const tp = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3, 12), gold); tp.position.set(Math.cos(a) * 32, 27.5, Math.sin(a) * 32); scene.add(tp); });
  return { scene, sun };
}
export const orbit = (r, th) => V3(Math.cos(th) * r, 0, Math.sin(th) * r);

export function jamrah(E, { name = 'JAMRAH AQABAH' } = {}) {
  const scene = new THREE.Scene();
  WD.sky(scene, { top: '#3D8EE0', horizon: '#E6EEF2', ground: '#E6EEF2', r: 500 });
  const sun = WD.sunlight(scene, E, { pos: [7, 14, 9], target: [0, 0, -3], box: 14, sky: '#D8EAFF', ground: '#D8CDB8', hemi: 1.2 });
  const floor = new THREE.Mesh(new THREE.CircleGeometry(200, 48), mat({ color: '#DCD6CA', roughness: 0.8 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const stone = mat({ color: '#9A8D78', roughness: 0.9 });
  const rim = new THREE.Mesh(new THREE.BoxGeometry(7.4, 0.5, 2.0), mat({ color: '#9C9384' })); rim.position.set(0, 0.25, -4); rim.castShadow = rim.receiveShadow = true; scene.add(rim);
  const pit = new THREE.Mesh(new THREE.BoxGeometry(7.0, 0.05, 1.6), mat({ color: '#8C8476' })); pit.position.set(0, 0.51, -4); scene.add(pit);
  const wall = new THREE.Mesh(new THREE.BoxGeometry(6.4, 3.0, 0.5), stone); wall.position.set(0, 1.5, -4); wall.castShadow = wall.receiveShadow = true; scene.add(wall);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.55), new THREE.MeshBasicMaterial({ map: labelTex('jq' + name, name, { bg: '#2E5E4E', fg: '#FFFFFF', w: 760, h: 160, size: 72 }), toneMapped: false }));
  sign.position.set(0, 3.55, -3.9); scene.add(sign);
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.8, 0.12), mat({ color: '#5B5F66' })); post.position.set(0, 3.0, -3.95); scene.add(post);
  // multi-level walkway behind
  const deck = mat({ color: '#E8E2D6' });
  for (let k = 0; k < 2; k++) { const d = new THREE.Mesh(new THREE.BoxGeometry(30, 0.5, 5), deck); d.position.set(0, 5.5 + k * 4, -11); d.receiveShadow = true; scene.add(d);
    for (let x = -14; x <= 14; x += 4) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4, 0.6), deck); c.position.set(x, 3.5 + k * 4, -9); c.castShadow = true; scene.add(c); } }
  return { scene, sun };
}


/** Mas'a gallery between Safa (x = -36) and Marwah (x = +36); green-light zone x in [-5, 5] */
export const SAFA_X = -34, MARWAH_X = 34;
export function masa(E) {
  const scene = new THREE.Scene();
  const sky = WD.sky(scene, { top: '#3D8EE0', horizon: '#DCEEF8', ground: '#DCEEF8', r: 500 });
  const sun = WD.sunlight(scene, E, { pos: [6, 18, 8], target: [0, 0, 0], box: 30, sky: '#E8F0FF', ground: '#E8E2D6', hemi: 1.6 });
  const marble = WD.canvasTex('masaF', 512, 512, (g, w, h) => { g.fillStyle = '#EFEBE3'; g.fillRect(0, 0, w, h); g.strokeStyle = '#DDD6CA'; g.lineWidth = 3; for (let x = 0; x <= w; x += 128) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); g.beginPath(); g.moveTo(0, x); g.lineTo(w, x); g.stroke(); } }, [24, 5]);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 16), mat({ map: marble, roughness: 0.35 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);
  const white = mat({ color: '#F3EFE8' }), gold = mat({ color: '#D9B25A', metalness: 0.6, roughness: 0.35 });
  const green = new THREE.MeshStandardMaterial({ color: '#2FD06A', emissive: '#22C25E', emissiveIntensity: 1.4 });
  for (let x = -40; x <= 40; x += 6) [-7, 7].forEach((z) => { const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 7.5, 0.9), white); c.position.set(x, 3.75, z); c.castShadow = true; scene.add(c);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.3, 1.1), gold); cap.position.set(x, 7.2, z); scene.add(cap);
    if (Math.abs(x) <= 6) { const b = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.2, 0.96), green); b.position.set(x, 5.4, z); scene.add(b); } });
  [-7.6, 7.6].forEach((z) => { const w = new THREE.Mesh(new THREE.BoxGeometry(90, 9, 0.4), mat({ color: '#E9E3D8' })); w.position.set(0, 4.5, z); w.receiveShadow = true; scene.add(w); });
  const ceil = new THREE.Mesh(new THREE.BoxGeometry(90, 0.4, 16), mat({ color: '#E6DFD2' })); ceil.position.set(0, 7.6, 0); scene.add(ceil);
  for (let x = -40; x <= 40; x += 6) { const l = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.06, 1.2), new THREE.MeshStandardMaterial({ color: '#FFFFFF', emissive: '#FFF7E8', emissiveIntensity: 0.8 })); l.position.set(x + 3, 7.38, 0); scene.add(l); }
  for (let x = -5; x <= 5; x += 2.5) { const g2 = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.08, 10), green); g2.position.set(x, 7.36, 0); scene.add(g2); }
  const lane = new THREE.Mesh(new THREE.BoxGeometry(80, 0.5, 0.25), mat({ color: '#C9C2B4' })); lane.position.set(0, 0.25, 0); scene.add(lane);
  const rock = mat({ color: '#B9A58A', roughness: 1, flatShading: true });
  [[SAFA_X - 3, 'SAFA'], [MARWAH_X + 3, 'MARWAH']].forEach(([x, name], k) => {
    for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1, 0), rock); const s = 1 + rnd(i + k * 9) * 1.4; r.scale.set(s, s * 0.7, s); r.position.set(x + (rnd(i * 3 + k) - 0.5) * 4 + (k ? 1 : -1), s * 0.3, (rnd(i * 7 + k) - 0.5) * 8); scene.add(r); }
    const glassM = new THREE.MeshStandardMaterial({ color: '#CFE3E8', transparent: true, opacity: 0.25, roughness: 0.05 });
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 12), glassM); gl.position.set(x + (k ? -3.2 : 3.2), 0.6, 0); scene.add(gl);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 0.8), new THREE.MeshBasicMaterial({ map: labelTex('ms' + name, name, { bg: '#2E5E4E', w: 680, h: 160 }), toneMapped: false, side: THREE.DoubleSide }));
    sg.position.set(x + (k ? -4 : 4), 6.2, 0); sg.rotation.y = k ? -Math.PI / 2 : Math.PI / 2; scene.add(sg);
    const wall = new THREE.Mesh(new THREE.BoxGeometry(0.5, 9, 16), mat({ color: '#E2DBCE' })); wall.position.set(x + (k ? 3 : -3), 4.5, 0); scene.add(wall); });
  return { scene, sun, sky };
}

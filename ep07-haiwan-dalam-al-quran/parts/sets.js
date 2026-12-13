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

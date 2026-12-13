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
function domeTint(M, col) { M.traverse((o) => { if (o.isMesh && o.geometry.type === 'SphereGeometry') { o.material = o.material.clone(); o.material.color.set(col); } }); return M; }
function spriteS(key, s, bg, w) { const sp = sprite(key, s, bg, w, w / 4); sp.userData = {}; return sp; } // static 3D name card (fixed camera)
// 1) Makkah: the Kaabah in the mataf
function makkahSet(E) { const S = mataf(E); S.lab = sprite('lbMakkah', 'MAKKAH', '#2E8A5A'); return S; }
// 2) three masjid at dusk, each with a name card
function threeSet(E) {
  const S = skyScene(E, 'dusk', { ground: '#CDB08A', rock: '#9A7A58', seed: 111 });
  const ms = [['MASJIDIL HARAM', '#9FB7C8', -21], ['MASJID NABAWI', '#3E9A5A', 0], ['MASJIDIL AQSA', '#8E949C', 21]];
  S.cards = ms.map(([n, dc, x], i) => { const M = domeTint(mosque(x, -70 - Math.abs(x) * 0.3, 0.36), dc); S.scene.add(M); const sp = spriteS('lb3' + i, n, '#2E5E4E', 15); sp.position.set(x, 17 + (i % 2) * 5, -70); S.scene.add(sp); return sp; });
  S.lab = sprite('lbQuba', 'BUKAN MASJID QUBA', '#C0392B'); return S;
}
// 3) Masjid Nabawi (green dome) at dusk; counter overlay counts to 1000
function nabawiSet(E) {
  const S = skyScene(E, 'dusk', { ground: '#D2BC98', rock: '#A0805C', seed: 113 }); S.scene.add(domeTint(mosque(0, -50, 0.8), '#3E9A5A'));
  for (let i = 0; i < 10; i++) { const tr = WD.tree(2 + rr(i) * 1.4, '#3E7A3A'); tr.position.set((i % 2 ? 1 : -1) * (16 + i * 2.5), 0, -24 - rr(i + 2) * 8); S.scene.add(tr); }
  return S;
}
// 4) a trail of light at night from one horizon to a masjid with a grey dome (Masjidil Aqsa)
function israkSet(E) {
  const S = skyScene(E, 'night', { ground: '#5A5468', rock: '#3A3448', seed: 115 }); S.scene.add(domeTint(mosque(30, -60, 0.6), '#8E949C'));
  const curve = new THREE.QuadraticBezierCurve3(V3(-70, 4, -60), V3(-10, 50, -70), V3(30, 14, -60));
  S.trail = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.6, 8), new THREE.MeshBasicMaterial({ color: '#FFE7A0', toneMapped: false, transparent: true, opacity: 0.9 })); S.scene.add(S.trail);
  S.trailN = S.trail.geometry.index.count; S.lab = sprite('lbAqsa', 'MASJIDIL AQSA', '#2E5E4E'); return S;
}
// 5) a map: Makkah, Madinah, Baitulmaqdis; an arrow from Madinah points to Baitulmaqdis
function qiblaMap(E) {
  const S = desert(E, { ground: '#D8C39A', rock: '#B09068', seed: 117 }); setSky(S, 'day');
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3, 14), mat({ color: '#5DA9D6', roughness: 0.3 })); sea.rotation.x = -Math.PI / 2; sea.rotation.z = 0.35; sea.position.set(-3.6, 0.02, 0.5); S.scene.add(sea);
  const pin = (x, z, col, key, name, ox = 1.6, oz = 0) => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 8), mat({ color: '#333' })); st.position.y = 0.35; g.add(st);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 10), mat({ color: col })); h.position.y = 0.75; g.add(h); g.position.set(x, 0, z); S.scene.add(g);
    const sp = spriteS(key, name, '#2E5E4E', 2.2); sp.position.set(x + ox, 0.9, z + oz); S.scene.add(sp); return g; };
  pin(0.2, 3.6, '#2E8A5A', 'pMk', 'MAKKAH'); pin(0.6, 0.6, '#3A7BD5', 'pMd', 'MADINAH', 1.5, 0); pin(-1.4, -4.6, '#C9971F', 'pBm', 'BAITULMAQDIS', 1.9, 0.7);
  const dir = V3(-1.4 - 0.6, 0, -4.6 - 0.6), len = dir.length(); dir.normalize();
  S.arrow = new THREE.Group(); const sh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.06, 1), mat({ color: '#E8475A', emissive: '#5A1018' })); sh.position.z = -0.5; S.arrow.add(sh);
  const hd = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.5, 12), mat({ color: '#E8475A', emissive: '#5A1018' })); hd.rotation.x = -Math.PI / 2; hd.position.z = -1.2; S.arrow.add(hd);
  S.arrow.position.set(0.6, 0.15, 0.6); S.arrow.rotation.y = Math.atan2(-dir.x, -dir.z); S.scene.add(S.arrow); S.arrowLen = len;
  S.lab = sprite('lbQibla', 'KIBLAT PERTAMA', '#C9971F'); return S;
}

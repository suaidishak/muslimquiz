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
function spriteS(key, s, bg, w) { const sp = sprite(key, s, bg, w, w / 4); sp.userData = {}; return sp; }
const BULAN = ['MUHARRAM', 'SAFAR', "RABIULAWAL", 'RABIULAKHIR', 'JAMADILAWAL', 'JAMADILAKHIR', 'REJAB', "SYAABAN", 'RAMADAN', 'SYAWAL', 'ZULKAEDAH', 'ZULHIJJAH'];
// 1-2) ring of 12 month tiles
function ringSet(E, key) {
  const S = skyScene(E, 'dusk', { ground: '#CDB08A', rock: '#9A7A58', seed: 121 });
  S.tiles = BULAN.map((b, i) => { const a = Math.PI / 2 - i / 12 * Math.PI * 2, x = Math.cos(a) * 6.2, y = 11 + Math.sin(a) * 6.2;
    const m = new THREE.Mesh(new THREE.BoxGeometry(2.0, 2.0, 0.3), new THREE.MeshBasicMaterial({ color: '#E0A92A', toneMapped: false })); m.position.set(x, y, -20); S.scene.add(m);
    const n = new THREE.Sprite(new THREE.SpriteMaterial({ map: WD.canvasTex(key + 'n' + i, 128, 128, (g) => { g.clearRect(0, 0, 128, 128); g.fillStyle = '#FFFFFF'; g.font = '900 84px Inter'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(String(i + 1), 64, 70); }), toneMapped: false, depthTest: false, transparent: true }));
    n.renderOrder = 11; n.scale.set(1.5, 1.5, 1); n.position.set(x, y, -19.6); S.scene.add(n); return { m, n }; });
  S.lab = sprite(key + 'lab', '', '#C9971F'); return S;
}
// 3) dawn: the sun rises over the desert
function dawnSun(E) {
  const S = skyScene(E, 'night', { ground: '#C8AA82', rock: '#9A7A58', seed: 123 });
  S.sunD = new THREE.Mesh(new THREE.CircleGeometry(6, 40), new THREE.MeshBasicMaterial({ color: '#FFD36A', toneMapped: false })); S.sunD.position.set(0, -4, -120); S.scene.add(S.sunD);
  S.lab = sprite('lbAsy', '', '#C9971F'); return S;
}
// 4) map: Makkah to Madinah, a dotted route of lantern lights (no people)
function hijrahMap(E) {
  const S = desert(E, { ground: '#D8C39A', rock: '#B09068', seed: 125 }); setSky(S, 'dusk');
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3, 14), mat({ color: '#5DA9D6', roughness: 0.3 })); sea.rotation.x = -Math.PI / 2; sea.rotation.z = 0.35; sea.position.set(-3.6, 0.02, 0.5); S.scene.add(sea);
  const pin = (x, z, col, key, name) => { const g = new THREE.Group(); const st = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.7, 8), mat({ color: '#333' })); st.position.y = 0.35; g.add(st);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), mat({ color: col })); h.position.y = 0.75; g.add(h); g.position.set(x, 0, z); S.scene.add(g);
    const sp = spriteS(key, name, '#2E5E4E', 2.2); sp.position.set(x + 1.6, 0.9, z); S.scene.add(sp); };
  pin(0.2, 3.0, '#2E8A5A', 'hMk', 'MAKKAH'); pin(0.6, -2.4, '#3A7BD5', 'hMd', 'MADINAH');
  const curve = new THREE.QuadraticBezierCurve3(V3(0.2, 0.1, 3.0), V3(-1.4, 0.1, 0.3), V3(0.6, 0.1, -2.4));
  S.dots = Array.from({ length: 22 }, (_, i) => { const d = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: '#FFD36A', toneMapped: false })); d.position.copy(curve.getPoint(i / 21)); S.scene.add(d); return d; });
  S.lab = sprite('lbHij', 'TAHUN 1 HIJRAH', '#C9971F'); return S;
}
// 5) phases of the moon across the night sky
function moonTex(key, p) { return WD.canvasTex(key, 256, 256, (g) => { g.clearRect(0, 0, 256, 256); const r = 110; g.fillStyle = '#2C3456'; g.beginPath(); g.arc(128, 128, r, 0, Math.PI * 2); g.fill();
  g.save(); g.beginPath(); g.arc(128, 128, r, 0, Math.PI * 2); g.clip(); g.fillStyle = '#FFF4C8'; g.beginPath(); g.arc(128, 128, r, 0, Math.PI * 2); g.fill();
  if (p !== 0.5) { g.fillStyle = '#2C3456'; g.beginPath(); g.arc(128 + (p < 0.5 ? -1 : 1) * (r * 2) * (p < 0.5 ? p * 2 : (1 - p) * 2) * -1 + (p < 0.5 ? r * 2 : -r * 2) * 0, 128, r, 0, Math.PI * 2); g.fill(); }
  g.restore(); }); }
function phaseSet(E) {
  const S = skyScene(E, 'night', { ground: '#5A5468', rock: '#3A3448', seed: 127 });
  const ps = [0.08, 0.18, 0.3, 0.42, 0.5, 0.62, 0.78, 0.9];
  S.moons = ps.map((p, i) => { const a = Math.PI * (0.92 - i / 7 * 0.84), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: moonTex('mph' + i, p), toneMapped: false, transparent: true, depthTest: false }));
    sp.position.set(Math.cos(a) * 14, 10 + Math.sin(a) * 9, -40); sp.scale.setScalar(4.2); S.scene.add(sp); return sp; });
  S.lab = sprite('lbPh', 'PEREDARAN BULAN', '#4A3C8C'); return S;
}

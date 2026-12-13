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
// hearts and gifts on the classroom table (ep 8 answer props)
function heartGeo() { const s = new THREE.Shape(); s.moveTo(0, -0.5); s.bezierCurveTo(-0.15, -0.3, -0.6, -0.1, -0.6, 0.2); s.bezierCurveTo(-0.6, 0.55, -0.15, 0.6, 0, 0.3); s.bezierCurveTo(0.15, 0.6, 0.6, 0.55, 0.6, 0.2); s.bezierCurveTo(0.6, -0.1, 0.15, -0.3, 0, -0.5);
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.18, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 3 }); g.center(); return g; }
function akhlakProps(CL) {
  const P = {}, hg = heartGeo();
  P.gold = Array.from({ length: 10 }, (_, i) => { const m = new THREE.Mesh(hg, mat({ color: '#F2C230', emissive: '#8A6A10', metalness: 0.4, roughness: 0.3 })); m.scale.setScalar(0.22); CL.scene.add(m); m.visible = false; return m; });
  P.red = Array.from({ length: 3 }, (_, i) => { const m = new THREE.Mesh(hg, mat({ color: '#E8475A', emissive: '#5A1018', roughness: 0.35 })); m.scale.setScalar(0.001); m.position.set(-0.5 + i * 0.5, 1.95, -2.4); CL.scene.add(m); m.visible = false; return m; });
  P.gifts = [-0.05, 0.3].map((x) => { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.26, 0.32), mat({ color: '#3A7BD5' })); g.add(b);
    const r1 = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.27, 0.06), mat({ color: '#F2C230' })); g.add(r1); const r2 = r1.clone(); r2.rotation.y = Math.PI / 2; g.add(r2);
    const bow = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.025, 6, 12), mat({ color: '#F2C230' })); bow.position.y = 0.16; g.add(bow);
    g.position.set(x, 0.5, -1.9); CL.scene.add(g); g.visible = false; return g; });
  P.mood = new THREE.PointLight('#FF4A3A', 0, 8, 1.5); P.mood.position.set(-0.6, 1.6, -1.2); CL.scene.add(P.mood);
  P.lab = { userData: { s: '', bg: '#2E5E4E' }, visible: false };
  P.hide = () => { P.gold.forEach((m) => (m.visible = false)); P.red.forEach((m) => (m.visible = false)); P.gifts.forEach((g) => (g.visible = false)); P.mood.intensity = 0; };
  return P;
}
const say = (P, s, bg, a) => { P.lab.userData = { s, bg }; popLab(P.lab, a); };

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
// 1) an iron bar on an anvil glows, bends softly like a ribbon, and chain-mail rings appear (no person shown)
function forgeSet(E) {
  const S = skyScene(E, 'dusk', { ground: '#9A8468', rock: '#6E5A46', seed: 91 });
  const dk = mat({ color: '#3A3C42', metalness: 0.6, roughness: 0.45 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.9, 10), mat({ color: '#6A4A2A' })); base.position.set(0, 0.45, -3); S.scene.add(base);
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.4, 0.5), dk); body.position.set(0, 1.1, -3); S.scene.add(body);
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.7, 10), dk); horn.rotation.z = Math.PI / 2; horn.position.set(-1.05, 1.18, -3); S.scene.add(horn);
  S.barCurve = new THREE.CatmullRomCurve3(Array.from({ length: 24 }, (_, i) => V3(i * 0.07 - 0.8, 0, 0)));
  S.barMat = new THREE.MeshStandardMaterial({ color: '#5A5C62', emissive: '#FF6A1A', emissiveIntensity: 0, metalness: 0.5, roughness: 0.4 });
  S.bar = new THREE.Mesh(new THREE.TubeGeometry(S.barCurve, 40, 0.07, 10), S.barMat); S.bar.position.set(0, 1.38, -3); S.scene.add(S.bar);
  S.glow = new THREE.PointLight('#FF8A3A', 0, 6, 1.5); S.glow.position.set(0, 1.9, -2.4); S.scene.add(S.glow);
  const rm = mat({ color: '#B8BCC4', metalness: 0.8, roughness: 0.3 });
  S.rings = Array.from({ length: 9 }, (_, i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.025, 8, 20), rm); const c = i % 3, w = Math.floor(i / 3);
    r.position.set(-0.2 + c * 0.2, 0.62 + w * 0.17, -2.68); r.rotation.y = (c + w) % 2 ? 0.9 : -0.9; S.scene.add(r); r.visible = false; return r; });
  S.lab = sprite('lbBesi', 'BESI MENJADI LEMBUT', '#2E5E4E');
  return S;
}
function bendBar(S, k) { S.barCurve.points.forEach((v, i) => { const u = i / 23, e = 2 * u - 1; v.set(u * 1.8 - 0.9, -0.55 * k * Math.max(0, Math.abs(e) - 0.35) ** 1.3, Math.sin(u * Math.PI * 3) * 0.28 * k); });
  S.bar.geometry.dispose(); S.bar.geometry = new THREE.TubeGeometry(S.barCurve, 60, 0.07, 10); }
// 2) a bonfire that turns cool: flames to blue-green light, flowers sprout around
function fireSet(E) {
  const S = skyScene(E, 'night', { ground: '#6A5A48', rock: '#4A3E32', seed: 93 });
  const logs = new THREE.Group(), wm = mat({ color: '#5A3A22' }); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 2.4, 8), wm); l.rotation.z = Math.PI / 2; l.rotation.y = i * Math.PI / 6; l.position.y = 0.2 + (i % 2) * 0.2; logs.add(l); } S.scene.add(logs);
  S.flames = Array.from({ length: 9 }, (_, i) => { const f = new THREE.Mesh(new THREE.ConeGeometry(0.45 - (i % 3) * 0.08, 1.8 + (i % 3) * 0.6, 8), new THREE.MeshBasicMaterial({ color: '#FF8A2A', transparent: true, opacity: 0.85, toneMapped: false }));
    const a = i * 2.4; f.position.set(Math.cos(a) * 0.4 * (i % 3), 1.1, Math.sin(a) * 0.4 * (i % 3)); S.scene.add(f); return f; });
  S.light = new THREE.PointLight('#FF8A2A', 120, 20, 1.5); S.light.position.set(0, 2, 0); S.scene.add(S.light);
  S.flowers = Array.from({ length: 40 }, (_, i) => { const a = rr(i) * 6.28, r = 1.6 + rr(i + 1) * 3; const f = new THREE.Group();
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 4), mat({ color: '#4E9A3C' })); st.position.y = 0.25; f.add(st);
    const h = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), mat({ color: ['#F25C8A', '#FFD23F', '#FFFFFF', '#7FD6FF'][i % 4], emissive: '#222' })); h.position.y = 0.52; f.add(h);
    f.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); f.scale.setScalar(0.001); S.scene.add(f); return f; });
  S.lab = sprite('lbFire', 'SEJUK & SELAMAT', '#2E7FA8', 3.6, 0.9); S.lab.position.set(0, 3.25, 0); S.scene.add(S.lab);
  return S;
}
// 3) a wooden staff on the sand; a flash; a snake slithers in its place
function staffSet(E) {
  const S = desert(E, { ground: '#D9C29A', rock: '#B08A5E', seed: 95 }); setSky(S, 'day');
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 3.2, 10), mat({ color: '#7A5230' })); st.rotation.z = Math.PI / 2; st.rotation.y = 0.3; st.position.set(0, 0.1, -2); S.scene.add(st); S.staff = st;
  const N = 40, pts = Array.from({ length: N }, (_, i) => V3(i * 0.09 - 1.8, 0, 0));
  S.snakeCurve = new THREE.CatmullRomCurve3(pts); S.snakeMat = mat({ color: '#5E7A2E', roughness: 0.5 });
  S.snake = new THREE.Mesh(new THREE.TubeGeometry(S.snakeCurve, 60, 0.12, 10), S.snakeMat); S.SG = new THREE.Group(); S.SG.position.set(0, 0, -2); S.SG.rotation.y = 1.1; S.scene.add(S.SG); S.snake.position.set(0, 0.12, 0); S.SG.add(S.snake);
  S.head = new THREE.Group(); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10), S.snakeMat); hd.scale.set(1.5, 0.8, 1.1); S.head.add(hd);
  [-1, 1].forEach((z) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), mat({ color: '#111' })); e.position.set(0.15, 0.09, z * 0.12); S.head.add(e); });
  S.head.position.y = 0.14; S.SG.add(S.head);
  S.flash = new THREE.PointLight('#FFF2C0', 0, 12, 1.5); S.flash.position.set(0, 1.5, -1.5); S.scene.add(S.flash);
  return S;
}
function snakeTick(S, t) { const p = S.snakeCurve.points; p.forEach((v, i) => { v.x = i * 0.09 - 1.8 + t * 0.12; v.z = Math.sin(i * 0.35 - t * 6) * 0.25 * (0.4 + i / p.length); v.y = 0; });
  const g = new THREE.TubeGeometry(S.snakeCurve, 60, 0.12, 10); const pos = g.attributes.position; // taper the tail
  S.snake.geometry.dispose(); S.snake.geometry = g; const e = p[p.length - 1], e2 = p[p.length - 2]; S.head.position.set(e.x + 0.12, 0.14, e.z); S.head.rotation.y = -Math.atan2(e.z - e2.z, e.x - e2.x); }
// 4) a she-camel beside carved rock cliffs (Thamud)
function camelSet(E) {
  const S = skyScene(E, 'dusk', { ground: '#D2A774', rock: '#A86E44', seed: 97 });
  const rm = mat({ color: '#B4784A', roughness: 1, flatShading: true });
  for (let i = 0; i < 5; i++) { const c = new THREE.Mesh(new THREE.DodecahedronGeometry(6 + rr(i) * 3, 1), rm); c.scale.y = 1.4; c.position.set(-16 + i * 8, 5, -26 - rr(i + 2) * 6); S.scene.add(c);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), new THREE.MeshBasicMaterial({ color: '#3A2418' })); door.position.set(-16 + i * 8, 2, c.position.z + 6.5); S.scene.add(door); }
  S.camel = beast({ col: '#D8B07A', s: 0.9 }); S.camel.position.set(0, 0, -4); S.camel.rotation.y = 0.5; S.scene.add(S.camel);
  S.lab = sprite('lbCamel', 'UNTA BETINA', '#C9971F', 4.4, 1.1); S.lab.position.set(0.5, 5.6, -4); S.scene.add(S.lab);
  return S;
}
// 5) a stone well in the desert at night
function wellSet(E) {
  const S = skyScene(E, 'night', { ground: '#8A7A64', rock: '#5A4C3E', seed: 99 });
  const ring = new THREE.Group(), sm = mat({ color: '#9A8A74', roughness: 1, flatShading: true });
  for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; const b = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.45, 0.4), sm); b.position.set(Math.cos(a) * 1.2, 0.25 + (i % 2) * 0.02, Math.sin(a) * 1.2); b.rotation.y = -a; ring.add(b);
    const b2 = b.clone(); b2.position.y = 0.7; b2.rotation.y = -a + 0.2; ring.add(b2); }
  const hole = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24), new THREE.MeshBasicMaterial({ color: '#05070C' })); hole.rotation.x = -Math.PI / 2; hole.position.y = 0.9; ring.add(hole);
  const wood = mat({ color: '#6A4A2A' }); [-1, 1].forEach((x) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.15, 2.4, 0.15), wood); p.position.set(x * 1.3, 1.2, 0); ring.add(p); });
  const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.8, 8), wood); bar.rotation.z = Math.PI / 2; bar.position.y = 2.3; ring.add(bar);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.2, 4), mat({ color: '#C8B48A' })); rope.position.y = 1.7; ring.add(rope);
  const bk = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.15, 0.3, 10), wood); bk.position.y = 1.05; ring.add(bk);
  ring.position.set(0, 0, -4); S.scene.add(ring);
  const moonL = new THREE.PointLight('#AFC2FF', 40, 18, 1.2); moonL.position.set(2, 5, -2); S.scene.add(moonL);
  S.lab = sprite('lbWell', 'PERIGI', '#2E5E4E', 2.4, 0.6); S.lab.position.set(0, 3.2, -4); S.scene.add(S.lab);
  return S;
}

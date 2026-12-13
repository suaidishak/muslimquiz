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

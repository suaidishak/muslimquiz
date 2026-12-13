// Answer sets contain plants and objects only; all positions are deterministic.
const popLab = (lab, a) => { X.lab = { ...lab, a }; };
function plantMesh(g, geometry, colour, pos, scale = [1, 1, 1]) {
  const m = new THREE.Mesh(geometry, mat({ color: colour, roughness: 0.6 }));
  m.position.set(...pos); m.scale.set(...scale); m.castShadow = m.receiveShadow = true; g.add(m); return m;
}
function berry(g, colour, pos, scale) {
  return plantMesh(g, new THREE.SphereGeometry(1, 24, 16), colour, pos, scale);
}
function stem(g, points, radius = 0.04, colour = '#557B37') {
  return plantMesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => V3(...p))), 18, radius, 7, false), colour, [0, 0, 0]);
}
function leaf(g, pos, length, angle = 0, colour = '#448B46') {
  const m = berry(g, colour, pos, [length * 0.24, length, 0.035]); m.rotation.z = angle; return m;
}
function plantStage(E, label, seed, sandy = false) {
  const S = desert(E, { ground: sandy ? '#DCC193' : '#8BA877', rock: '#778C68', seed });
  setSky(S, 'day'); S.lab = { s: label, bg: '#2E8A5A' };
  S.hero = new THREE.Group(); S.scene.add(S.hero);
  plantMesh(S.scene, new THREE.CylinderGeometry(1.85, 2, 0.45, 48), '#E7D8AD', [0, 0.225, 0]);
  // Distant orchard layers provide parallax without hiding the subject.
  for (let i = 0; i < 8; i++) {
    const x = (i % 2 ? 1 : -1) * (5 + Math.floor(i / 2) * 2), z = -6 - i * 2;
    plantMesh(S.scene, new THREE.CylinderGeometry(0.15, 0.22, 2.3, 9), '#786040', [x, 1.15, z]);
    berry(S.scene, i % 2 ? '#42734C' : '#63925A', [x, 3, z], [1.5, 1.8, 1.4]);
  }
  return S;
}
function figSet(E) {
  const S = plantStage(E, 'BUAH TIN', 211), g = S.hero;
  const profile = [[0, 0], [0.46, 0.08], [0.72, 0.42], [0.7, 0.88], [0.44, 1.25], [0.16, 1.6], [0.11, 1.78], [0, 1.8]];
  const fig = plantMesh(g, new THREE.LatheGeometry(profile.map(p => new THREE.Vector2(...p)), 40), '#773D80', [-0.55, 0.48, 0]);
  stem(g, [[-0.55, 2.22, 0], [-0.5, 2.5, 0], [-0.35, 2.6, 0]], 0.07, '#6A8140');
  leaf(g, [-0.95, 2.45, 0], 0.52, -0.9);
  // A cut fig makes the pink interior and seeds recognisable at phone size.
  berry(g, '#79397E', [0.65, 1.25, 0.45], [0.74, 0.9, 0.32]);
  berry(g, '#E9B583', [0.65, 1.25, 0.72], [0.67, 0.83, 0.025]);
  berry(g, '#C74768', [0.65, 1.25, 0.75], [0.56, 0.72, 0.025]);
  for (let i = 0; i < 42; i++) {
    const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 42);
    berry(g, '#FFDE9B', [0.65 + Math.cos(a) * r * 0.49, 1.25 + Math.sin(a) * r * 0.63, 0.79], [0.022, 0.035, 0.015]);
  }
  return S;
}
function dateSet(E) {
  const S = plantStage(E, 'POKOK KURMA', 212, true), g = S.hero;
  plantMesh(g, new THREE.CylinderGeometry(0.16, 0.28, 2.8, 12), '#9A7044', [0, 1.85, 0]);
  for (let j = 0; j < 11; j++) {
    const ring = plantMesh(g, new THREE.TorusGeometry(0.2 - j * 0.003, 0.035, 6, 12), '#785333', [0, 0.6 + j * 0.23, 0]); ring.rotation.x = Math.PI / 2;
  }
  for (let j = 0; j < 8; j++) {
    const a = j / 8 * Math.PI * 2, frond = new THREE.Group(); frond.rotation.y = a; g.add(frond);
    stem(frond, [[0, 3.2, 0], [0.85, 3.95, 0], [1.65, 3.55, 0]], 0.035);
    for (let i = 1; i < 8; i++) {
      const x = i * 0.19, y = 3.2 + Math.sin(x / 1.65 * Math.PI) * 0.65;
      [-1, 1].forEach(s => { const l = leaf(frond, [x, y - 0.08, s * 0.15], 0.3, -0.7); l.rotation.x = s * 0.8; });
    }
  }
  for (let i = 0; i < 22; i++) {
    const a = i * 2.39996;
    berry(g, i % 3 ? '#A85728' : '#D69A38', [Math.cos(a) * 0.42, 2.9 - i % 5 * 0.12, Math.sin(a) * 0.38], [0.12, 0.2, 0.12]);
  }
  S.falling = Array.from({ length: 4 }, (_, i) => berry(g, '#A85728', [-0.65 + i * 0.42, 2.8, 0.5], [0.12, 0.2, 0.12]));
  return S;
}
function oliveSet(E) {
  const S = plantStage(E, 'POKOK ZAITUN', 213), g = S.hero;
  stem(g, [[-0.7, 0.55, 0], [-0.25, 1.8, 0], [0.25, 2.9, 0], [0.7, 3.55, 0]], 0.075, '#806343');
  for (let i = 0; i < 6; i++) {
    const y = 1.15 + i * 0.38, x = -0.5 + i * 0.18, side = i % 2 ? 1 : -1;
    stem(g, [[x, y, 0], [x + side * 0.45, y + 0.2, 0]], 0.035);
    leaf(g, [x + side * 0.55, y + 0.43, 0], 0.42, -side * 0.65, '#75995E');
    berry(g, i % 3 ? '#648931' : '#3C3246', [x + side * 0.37, y - 0.08, 0.18], [0.22, 0.3, 0.22]);
  }
  // Ordinary oil in a shallow bowl; no depiction of the divine or unseen.
  plantMesh(g, new THREE.CylinderGeometry(0.7, 0.5, 0.25, 36), '#B78442', [0.65, 0.6, 0.6]);
  plantMesh(g, new THREE.CylinderGeometry(0.63, 0.63, 0.025, 36), '#DAB73D', [0.65, 0.74, 0.6]);
  return S;
}
function grainSet(E) {
  const S = plantStage(E, 'TUJUH TANGKAI', 214), g = S.hero; S.stalks = [];
  for (let j = 0; j < 7; j++) {
    const stalk = new THREE.Group(), x = (j - 3) * 0.43, h = 2.35 + (3 - Math.abs(j - 3)) * 0.18;
    stalk.position.x = x; g.add(stalk); S.stalks.push(stalk);
    stem(stalk, [[0, 0.45, 0], [0.03, h * 0.65, 0], [0, h, 0]], 0.025, '#43844A');
    leaf(stalk, [0.13, 1.3, 0], 0.45, -0.65);
    for (let i = 0; i < 5; i++) for (const side of [-1, 1]) {
      const seed = berry(stalk, i % 2 ? '#8EBB49' : '#A6CA62', [side * 0.085, h + i * 0.115, 0], [0.085, 0.14, 0.075]); seed.rotation.z = -side * 0.45;
    }
    stem(stalk, [[0, h + 0.4, 0], [0, h + 0.72, 0]], 0.012, '#96B951');
  }
  return S;
}
function grapeSet(E) {
  const S = plantStage(E, 'BUAH ANGGUR', 215), g = S.hero;
  for (let row = 0; row < 5; row++) {
    const n = 5 - row;
    for (let col = 0; col < n; col++) {
      berry(g, (row + col) % 2 ? '#693F95' : '#8A51AA', [(col - (n - 1) / 2) * 0.43, 2.95 - row * 0.42, 0.3 + (col % 2) * 0.1], [0.29, 0.3, 0.28]);
    }
  }
  stem(g, [[0, 2.95, 0.15], [0, 3.5, 0.1], [0.5, 3.7, 0]], 0.07, '#7F6B3B');
  leaf(g, [-0.5, 3.48, 0.08], 0.65, -0.85);
  leaf(g, [0.55, 3.4, 0.05], 0.5, 0.8);
  return S;
}

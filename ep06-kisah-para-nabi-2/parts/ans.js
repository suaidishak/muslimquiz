  ans(0, { note: 'ants march into their nest in a valley; SEMUT · AN-NAML', draw(lt, d, t) {
    antTick(AV, t); popLab(AV.lab, clamp((lt - 0.5) / 0.4));
    shoot(AV.scene, [], V3(-2.0, 1.3, 1.2), V3(-0.8, 1.2, 0.6), V3(-0.6, 0.2, -2.2), V3(0.6, 0.5, -2.8), eio(clamp(lt / d)), 50);
  } });
  ans(1, { note: 'bonfire turns cool: flames to blue-green light, flowers sprout (no person shown)', draw(lt, d, t) {
    const k = eio(clamp((lt - 0.5) / 1.2)), fire = new THREE.Color('#FF8A2A'), cool = new THREE.Color('#7FE0D0');
    FR.flames.forEach((f, i) => { f.material.color.copy(fire).lerp(cool, k); f.scale.set(1, (1 + 0.15 * Math.sin(t * 14 + i)) * (1 - 0.65 * k), 1); f.material.opacity = 0.85 - 0.45 * k; });
    FR.light.color.copy(fire).lerp(cool, k); FR.flowers.forEach((f, i) => f.scale.setScalar(Math.max(0.001, eob(clamp(k * 1.6 - rr(i) * 0.6)))));
    popLab(FR.lab, clamp((lt - 1.4) / 0.4));
    shoot(FR.scene, [], V3(0, 2.2, 8), V3(0, 2.6, 6), V3(0, 1.4, 0), V3(0, 2.2, 0), eio(clamp(lt / d)), 55);
  } });
  ans(2, { note: 'wooden staff on the sand, a flash, a snake slithers in its place', draw(lt, d, t) {
    const sw = 0.9; SF.staff.visible = lt < sw; SF.snake.visible = SF.head.visible = lt >= sw; SF.flash.intensity = 80 * Math.max(0, 1 - Math.abs(lt - sw) / 0.3);
    if (lt >= sw) snakeTick(SF, lt - sw);
    shoot(SF.scene, [], V3(1.6, 3.6, 2.2), V3(1.2, 3.0, 1.0), V3(0, 0, -2.3), null, eio(clamp(lt / d)), 50);
  } });
  ans(3, { note: 'a she-camel beside carved Thamud rock cliffs at dusk', draw(lt, d, t) {
    CM.camel.legs.forEach((l, i) => (l.rotation.z = Math.sin(t * 3 + i * 1.6) * 0.12)); popLab(CM.lab, clamp((lt - 0.6) / 0.4));
    shoot(CM.scene, [], V3(6, 2.5, 6), V3(4, 3, 3.5), V3(0, 3, -4), null, eio(clamp(lt / d)), 50);
  } });
  ans(4, { note: 'a stone well in the desert at night; PERIGI', draw(lt, d, t) {
    popLab(WL.lab, clamp((lt - 0.5) / 0.4));
    shoot(WL.scene, [], V3(-4.2, 3.4, 4.2), V3(-3.0, 3.0, 2.4), V3(0, 1.4, -4), null, eio(clamp(lt / d)), 50);
  } });

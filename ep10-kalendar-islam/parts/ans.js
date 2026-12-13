  ans(0, { note: 'a ring of 12 month tiles lights up one by one; 12 BULAN', draw(lt, d, t) {
    const k = clamp(lt / 1.4); R1.tiles.forEach(({ m, n }, i) => { const s = eob(clamp(k * 13 - i)); m.scale.setScalar(Math.max(0.001, s)); m.visible = n.visible = s > 0.01; });
    sayL(R1, '12 BULAN', '#C9971F', clamp((lt - 1.2) / 0.4));
    shoot(R1.scene, [], V3(0, 6, 12), V3(0, 7, 8), V3(0, 9.5, -20), null, eio(clamp(lt / d)), 62);
  } });
  ans(1, { note: 'the same ring; months 1, 7, 11 and 12 turn green; 4 BULAN HARAM', draw(lt, d, t) {
    const H = [0, 6, 10, 11]; R2.tiles.forEach(({ m }, i) => { const h = H.includes(i), k = h ? eob(clamp((lt - 0.4 - H.indexOf(i) * 0.3) / 0.35)) : 0;
      m.material.color.set(h && k > 0.05 ? '#2E8A5A' : '#9A8A70'); m.scale.setScalar(1 + 0.25 * k); });
    sayL(R2, '4 BULAN HARAM', '#2E8A5A', clamp((lt - 1.5) / 0.4));
    shoot(R2.scene, [], V3(0, 7, 8), V3(0, 7, 6.5), V3(0, 9.5, -20), null, eio(clamp(lt / d)), 62);
  } });
  ans(2, { note: 'the sun rises over the desert at dawn; 10 MUHARRAM then SETAHUN YANG LALU', draw(lt, d, t) {
    const k = eo(clamp(lt / d)); setSky(DS, 'night', 'dawn', clamp(lt / 1.5)); DS.sunD.position.y = -6 + 16 * k;
    sayL(DS, lt < 1.6 ? '10 MUHARRAM' : 'SETAHUN YANG LALU', '#C9971F', clamp((lt - 0.4) / 0.4));
    shoot(DS.scene, [], V3(0, 3, 14), V3(0, 3.5, 9), V3(0, 6, -120), null, eio(clamp(lt / d)), 50);
  } });
  ans(3, { note: 'map: a dotted lantern route from Makkah to Madinah; TAHUN 1 HIJRAH (no people)', draw(lt, d, t) {
    HM.dots.forEach((p, i) => (p.visible = i / HM.dots.length < eo(clamp((lt - 0.2) / 1.4))));
    popLab(HM.lab, clamp((lt - 1.3) / 0.4));
    shoot(HM.scene, [], V3(0.6, 12, 7.0), V3(0.5, 11, 5.6), V3(-0.1, 0, -0.2), null, eio(clamp(lt / d)), 55);
  } });
  ans(4, { note: 'phases of the moon appear across the night sky; PEREDARAN BULAN', draw(lt, d, t) {
    PH.moons.forEach((m, i) => { const s = eob(clamp((lt - 0.1 - i * 0.18) / 0.3)); m.visible = s > 0.01; m.scale.setScalar(4.2 * Math.max(0.001, s)); });
    popLab(PH.lab, clamp((lt - 1.4) / 0.4));
    shoot(PH.scene, [], V3(0, 3, 14), V3(0, 4, 10), V3(0, 13, -40), null, eio(clamp(lt / d)), 60);
  } });

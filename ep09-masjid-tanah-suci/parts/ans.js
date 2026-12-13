  ans(0, { note: 'the Kaabah in the mataf; MAKKAH', draw(lt, d, t) {
    popLab(MK.lab, clamp((lt - 0.5) / 0.4));
    shoot(MK.scene, [], V3(26, 14, 32), V3(20, 11, 25), V3(0, 4, 0), null, eio(clamp(lt / d)), 50);
  } });
  ans(1, { note: 'three masjid with name cards; BUKAN MASJID QUBA', draw(lt, d, t) {
    TS.cards.forEach((c, i) => (c.material.opacity = clamp((lt - 0.2 - i * 0.35) / 0.3)));
    popLab(TS.lab, clamp((lt - 1.4) / 0.4));
    shoot(TS.scene, [], V3(0, 4, 40), V3(0, 6, 30), V3(0, 8, -70), null, eio(clamp(lt / d)), 60);
  } });
  ans(2, { note: 'Masjid Nabawi with a green dome at dusk; counter to 1000', draw(lt, d, t) {
    shoot(NB.scene, [], V3(-8, 3, 14), V3(-3, 4, 4), V3(0, 9, -50), null, eio(clamp(lt / d)), 55);
  } });
  ans(3, { note: 'a trail of light crosses the night sky to a grey-domed masjid; MASJIDIL AQSA (no figure shown)', draw(lt, d, t) {
    IS.trail.geometry.setDrawRange(0, Math.floor(IS.trailN * eo(clamp(lt / 1.6)) / 3) * 3);
    popLab(IS.lab, clamp((lt - 1.2) / 0.4));
    shoot(IS.scene, [], V3(-6, 3, 20), V3(4, 4, 14), V3(-10, 20, -60), V3(28, 7, -60), eio(clamp(lt / d)), 62);
  } });
  ans(4, { note: 'map: Makkah, Madinah, Baitulmaqdis; arrow from Madinah grows toward Baitulmaqdis', draw(lt, d, t) {
    QM.arrow.scale.set(1, 1, Math.max(0.01, eo(clamp((lt - 0.3) / 1.0)) * 3.6));
    popLab(QM.lab, clamp((lt - 1.2) / 0.4));
    shoot(QM.scene, [], V3(0.6, 14, 7.4), V3(0.5, 13, 5.8), V3(-0.1, 0, 0.0), null, eio(clamp(lt / d)), 55);
  } });

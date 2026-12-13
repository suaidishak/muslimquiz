  ans(0, { note: 'seven glowing tiles in an arc light up 1..7; AL-FATIHAH · 7 AYAT', draw(lt, d, t) {
    const k = clamp(lt / (d * 0.7)); TL.tiles.forEach(({ m, n }, i) => { const s = eob(clamp(k * 8 - i)); m.material.color.set(s > 0.99 ? '#F2C230' : '#E0A92A'); m.scale.setScalar(Math.max(0.001, s)); m.visible = n.visible = s > 0.01; n.material.opacity = clamp(s); });
    TL.lab.material.opacity = clamp((lt - 0.8) / 0.4);
    shoot(TL.scene, [], V3(0, 5, 10), V3(0, 6, 6), V3(0, 7, -20), null, eio(clamp(lt / d)), 60);
  } });
  ans(1, { note: 'circle in three parts; one third lights gold; 1/3 AL-QURAN', draw(lt, d, t) {
    const g = clamp((lt - 0.6) / 0.5); TH.parts[0].material.color.set('#3A4C6C').lerp(new THREE.Color('#F2C230'), g); TH.parts[0].scale.setScalar(1 + 0.08 * Math.sin(Math.PI * g));
    TH.lab.material.opacity = clamp((lt - 0.9) / 0.4);
    shoot(TH.scene, [], V3(-2, 6, 8), V3(2, 7, 5), V3(0, 9.5, -22), null, eio(clamp(lt / d)), 60);
  } });
  ans(2, { note: 'night sky over the earth; AYAT KURSI · 2:255 card (the Kursi is never drawn)', draw(lt, d, t) {
    KR.lab.material.opacity = clamp((lt - 0.4) / 0.5);
    shoot(KR.scene, [], V3(0, 2, 14), V3(0, 4, 8), V3(0, 12, -40), V3(0, 18, -40), eio(clamp(lt / d)), 62);
  } });
  ans(3, { note: 'Jabal Nur at night, the mouth of Gua Hira softly lit (place only, no people)', draw(lt, d, t) {
    const g = eo(clamp(lt / 1.2)); HR.glow.intensity = 260 * g; HR.cave.material.color.set('#3A2A1E').lerp(new THREE.Color('#FFD98A'), g);
    shoot(HR.scene, [], V3(-14, 7, 42), V3(-6, 12, 24), V3(0, 15, -40), V3(0, 20, -36), eio(clamp(lt / d)), 55);
  } });
  ans(4, { note: 'honeycomb on a branch, flowers, bees flying', draw(lt, d, t) {
    beeTick(BE, t);
    shoot(BE.scene, [], V3(4.2, 2.6, 2.6), V3(2.8, 3.1, 0.6), V3(-1.2, 3.3, -5.3), null, eio(clamp(lt / d)), 50);
  } });

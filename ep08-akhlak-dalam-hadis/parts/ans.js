  const shotA = (lt, d, k = 0) => shoot(CL.scene, [hm, ad], [V3(-0.6, 1.55, 2.9), V3(0.5, 1.6, 3.0)][k], [V3(-0.2, 1.4, 2.2), V3(0.2, 1.45, 2.3)][k], V3(0.05, 0.85, -2.3), null, eio(clamp(lt / d)), 48);
  ans(0, { note: 'golden hearts rise over the table while Adam smiles; SEDEKAH', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'happy', [[40, 95], [40, 95]], 'happy');
    AK.gold.forEach((m, i) => { const u = ((lt * 0.45 + i / AK.gold.length) % 1); m.visible = lt > i * 0.12; m.position.set(Math.sin(i * 2.1) * 0.8, 0.6 + u * 1.8, -2.4 + Math.cos(i * 1.7) * 0.3); m.rotation.y = t * 2 + i; });
    say(AK, 'SEDEKAH', '#C9971F', clamp((lt - 0.4) / 0.4)); shotA(lt, d);
  } });
  ans(1, { note: 'Adam starts angry (red light) then calms down and smiles; KAWAL MARAH', draw(lt, d, t) {
    put(CL.scene); resetBooks(); const calm = lt > 1.3;
    seat(t, calm ? 'happy' : 'angry', calm ? [[10, 10], [10, 10]] : [[60, 120], [60, 120]], calm ? 'happy' : 'worried', undefined, { bob: calm ? 0 : Math.sin(t * 30) * 4 });
    AK.mood.color.set(calm ? '#7FB8FF' : '#FF4A3A'); AK.mood.intensity = calm ? 6 : 14;
    say(AK, 'KAWAL MARAH', '#2E7FA8', clamp((lt - 1.3) / 0.4)); shotA(lt, d, 1);
  } });
  ans(2, { note: 'Adam thinks before speaking, hand to chin; BERKATA BAIK ATAU DIAM', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'neutral', [[10, 10], [35, 125]], 'happy', undefined, { look: [0.4, -0.3] });
    say(AK, 'BERKATA BAIK ATAU DIAM', '#2E5E4E', clamp((lt - 0.4) / 0.4)); shotA(lt, d);
  } });
  ans(3, { note: 'two identical gifts on the table, one for each; SEPERTI UNTUK DIRI SENDIRI', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'happy', [[40, 95], [10, 10]], 'happy', [[10, 10], [40, 95]]);
    AK.gifts.forEach((g, i) => { const s = eob(clamp((lt - 0.2 - i * 0.35) / 0.4)); g.visible = s > 0.01; g.scale.setScalar(Math.max(0.001, s)); g.rotation.y = 0.3 + Math.sin(t * 2 + i) * 0.1; });
    say(AK, 'SEPERTI UNTUK DIRI SENDIRI', '#3A7BD5', clamp((lt - 0.9) / 0.4)); shotA(lt, d, 1);
  } });
  ans(4, { note: 'three red hearts pop one by one: IBU, IBU, IBU', draw(lt, d, t) {
    put(CL.scene); resetBooks(); seat(t, 'happy', [[150, 20], [150, 20]], 'happy');
    const ws = ['ibu', 'tiga', 'kali'].map(() => 0); const n = lt < 0.9 ? 1 : lt < 1.7 ? 2 : 3;
    AK.red.forEach((m, i) => { const s = eob(clamp((lt - 0.2 - i * 0.75) / 0.35)); m.visible = s > 0.01; m.scale.setScalar(Math.max(0.001, s * 0.32)); m.rotation.y = Math.sin(t * 2 + i) * 0.3; });
    say(AK, Array(n).fill('IBU').join(' · '), '#E8475A', clamp((lt - 0.2) / 0.3)); shotA(lt, d);
  } });

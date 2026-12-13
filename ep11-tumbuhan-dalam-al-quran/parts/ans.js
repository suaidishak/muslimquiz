  ans(0, { note: 'whole and cut figs on a stone plinth; slow forward dolly; BUAH TIN', draw(lt, d, t) {
    popLab(FG.lab, clamp((lt - 0.35) / 0.4));
    shoot(FG.scene, [], V3(0.3, 3.2, 8.4), V3(0.1, 3, 7.4), V3(0, 1.9, 0), null, eio(clamp(lt / d)), 44);
  } });
  ans(1, { note: 'date palm only, ripe dates fall gently; static full tree; no historical people', draw(lt, d, t) {
    DT.falling.forEach((m, i) => { const a = clamp((lt - 0.4 - i * 0.2) / 1.25); m.position.y = 2.8 - 2.2 * a * a; m.rotation.z = a * 0.7; });
    popLab(DT.lab, clamp((lt - 0.4) / 0.4));
    shoot(DT.scene, [], V3(0, 3.2, 11), V3(0, 3.2, 11), V3(0, 2.45, 0), null, 0, 44);
  } });
  ans(2, { note: 'olive branch, green and dark olives, ordinary oil bowl; slow forward dolly', draw(lt, d, t) {
    popLab(OL.lab, clamp((lt - 0.35) / 0.4));
    shoot(OL.scene, [], V3(0.5, 3.3, 9.6), V3(0.2, 3.1, 8.5), V3(0, 2.2, 0), null, eio(clamp(lt / d)), 44);
  } });
  ans(3, { note: 'seven distinct green grain ears, static camera for counting; TUJUH TANGKAI', draw(lt, d, t) {
    popLab(GR.lab, clamp((lt - 0.35) / 0.4));
    shoot(GR.scene, [], V3(0, 3.2, 10), V3(0, 3.2, 10), V3(0, 2.3, 0), null, 0, 44);
  } });
  ans(4, { note: 'purple grape bunch with green vine leaves; slow forward dolly; BUAH ANGGUR', draw(lt, d, t) {
    popLab(GP.lab, clamp((lt - 0.35) / 0.4));
    shoot(GP.scene, [], V3(-0.3, 3.3, 9.5), V3(-0.1, 3.1, 8.5), V3(0, 2.3, 0), null, eio(clamp(lt / d)), 44);
  } });

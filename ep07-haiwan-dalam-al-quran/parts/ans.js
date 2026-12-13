  ans(0, { note: 'a crow scratches a hollow in the earth at dusk', draw(lt, d, t) {
    const pk = Math.max(0, Math.sin(t * 8)); CR.crow.rotation.z = -0.5 * pk; CR.crow.position.y = 0.5 - 0.05 * pk; flap(CR.crow, t, 6, 0.08, 1.35);
    CR.pit.scale.setScalar(0.3 + 0.7 * eo(clamp(lt / d)));
    CR.dirt.forEach((p, i) => { const u = ((t * 1.4 + i / 10) % 1); p.position.set(0.8 + Math.cos(i * 2.4) * (0.4 + u * 0.8), 0.05 + Math.sin(u * Math.PI) * 0.6, -2.6 + Math.sin(i * 2.4) * (0.3 + u * 0.6)); });
    popLab(CR.lab, clamp((lt - 0.5) / 0.4));
    shoot(CR.scene, [], V3(-2.4, 2.0, 2.6), V3(-1.7, 1.7, 1.2), V3(0.2, 0.1, -2.8), null, eio(clamp(lt / d)), 50);
  } });
  ans(1, { note: 'a hoopoe perched on a branch, crest up; HUD-HUD', draw(lt, d, t) {
    HH.hud.head.rotation.y = Math.sin(t * 2) * 0.3; flap(HH.hud, t, 3, 0.06, 1.35);
    popLab(HH.lab, clamp((lt - 0.5) / 0.4));
    shoot(HH.scene, [], V3(-2.2, 3.4, 2.8), V3(-1.5, 3.3, 1.3), V3(0.2, 2.2, -3), null, eio(clamp(lt / d)), 50);
  } });
  ans(2, { note: 'flocks of birds sweep across a dusk sky (no army or elephant shown)', draw(lt, d, t) {
    AB.birds.forEach((b, i) => { const u = b.userData; b.position.set(u.x + u.v * (lt + 2), u.y + Math.sin(t * 2 + i) * 0.4, u.z); b.rotation.y = 0; flap(b, t + i, 16, 0.8); });
    popLab(AB.lab, clamp((lt - 0.7) / 0.4));
    shoot(AB.scene, [], V3(0, 2, 10), V3(0, 3, 6), V3(0, 14, -40), null, eio(clamp(lt / d)), 62);
  } });
  ans(3, { note: 'a spider web glistens between two branches; RUMAH PALING LEMAH', draw(lt, d, t) {
    WB.web.material.opacity = 0.5 + 0.4 * Math.abs(Math.sin(t * 2)); WB.web.position.x = Math.sin(t * 1.3) * 0.03; WB.spider.rotation.z = Math.sin(t * 2) * 0.2;
    popLab(WB.lab, clamp((lt - 0.6) / 0.4));
    shoot(WB.scene, [], V3(-0.8, 2.6, 2.6), V3(0, 2.8, 1.4), V3(0, 2.8, -3), null, eio(clamp(lt / d)), 55);
  } });
  ans(4, { note: 'a cave mouth at night; a dog lies at the entrance, forelegs stretched (no people)', draw(lt, d, t) {
    CV.dog.tail.rotation.z = 0.9 + Math.sin(t * 2) * 0.15;
    popLab(CV.lab, clamp((lt - 0.6) / 0.4));
    shoot(CV.scene, [], V3(4.0, 2.6, 9.0), V3(3.0, 2.2, 6.5), V3(0.4, 0.4, -3.8), null, eio(clamp(lt / d)), 50);
  } });

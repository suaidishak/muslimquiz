  // flat answer label (set by popLab in the 3D draw, drawn here at a fixed size)
  if (X.lab) { const { s, bg, a } = X.lab; X.lab = null; if (a > 0) { const sc = 1 + 0.15 * Math.sin(Math.PI * clamp(a)); ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(540, 1150); ctx.scale(sc, sc);
    let fs = 70; ctx.font = `900 ${fs}px Inter`; while (ctx.measureText(s).width > 900 && fs > 40) { fs -= 4; ctx.font = `900 ${fs}px Inter`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width + 90, h = fs + 54;
    ctx.fillStyle = bg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.fillText(s, 0, 4); ctx.restore(); } }
  // 1000 counter during the Masjid Nabawi answer
  { const s0 = L(6), s1 = L(7) - 0.05; if (t > s0 && t < s1) { const a = fadeIO(t, s0 + 0.3, s1, 0.25), n = Math.round(lerp(1, 1000, eo(clamp((t - s0 - 0.3) / 1.6))));
    ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '900 190px Inter'; ctx.lineJoin = 'round';
    ctx.lineWidth = 22; ctx.strokeStyle = '#0B0B10'; ctx.strokeText(String(n), 540, 1100); ctx.fillStyle = '#FFD66B'; ctx.fillText(String(n), 540, 1100); ctx.restore(); } }

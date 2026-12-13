  // flat answer label (set by popLab in the 3D draw, drawn here at a fixed size)
  if (X.lab) { const { s, bg, a } = X.lab; X.lab = null; if (a > 0) { const sc = 1 + 0.15 * Math.sin(Math.PI * clamp(a)); ctx.save(); ctx.globalAlpha = clamp(a); ctx.translate(540, 1150); ctx.scale(sc, sc);
    let fs = 70; ctx.font = `900 ${fs}px Inter`; while (ctx.measureText(s).width > 900 && fs > 40) { fs -= 4; ctx.font = `900 ${fs}px Inter`; } ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; const w = ctx.measureText(s).width + 90, h = fs + 54;
    ctx.fillStyle = bg; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 18); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FFFFFF'; ctx.fillText(s, 0, 4); ctx.restore(); } }

  const CL = classroom(E), R1 = ringSet(E, 'r1'), R2 = ringSet(E, 'r2'), DS = dawnSun(E), HM = hijrahMap(E), PH = phaseSet(E);
  const RESET_EXTRA = () => {};
  const sayL = (S, s, bg, a) => { S.lab.userData = { s, bg }; popLab(S.lab, a); };

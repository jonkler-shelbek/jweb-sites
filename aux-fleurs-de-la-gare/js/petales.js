// Les pétales qui tombent : le vent suit la souris ou le doigt. Arrêtés hors de vue et en mouvement réduit.
const Petales = (() => {
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const c = document.getElementById('petales'), x = c.getContext('2d'), planche = new Image();
  const N = innerWidth < 700 ? 14 : 28, liste = [];
  let L, H, vent = 0, marche = false, force = 1, avant = 0, px = null;
  const taille = () => { const d = Math.min(devicePixelRatio || 1, 2); L = innerWidth; H = innerHeight; c.width = L * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); };
  const ne = (haut = true) => ({ x: Math.random() * L * 1.2 - L * .1, y: haut ? -40 : Math.random() * H, t: (16 + Math.random() * 26) * (L < 700 ? .62 : 1), v: 22 + Math.random() * 30, dx: 0, dy: 0, a: Math.random() * 6.3, va: (Math.random() - .5) * 1.1, p: Math.random() * 6.3, vp: .7 + Math.random() * .9, s: Math.random() * 4 | 0 });
  function image(ms) {
    if (!marche) return;
    const s = Math.min((ms - avant) / 1000, .05); avant = ms; vent *= 1 - s * .8;
    x.clearRect(0, 0, L, H); x.globalAlpha = force;
    for (let i = liste.length - 1; i >= 0; i--) {
      const q = liste[i];
      q.p += q.vp * s; q.a += (q.va + vent * .004) * s; q.dx *= 1 - s * 1.2; q.dy *= 1 - s * 1.2;
      q.x += (Math.sin(q.p) * 26 + vent + q.dx) * s; q.y += (q.v + Math.cos(q.p * 2) * 8 + q.dy) * s;
      if (q.y > H + 50 || q.x < -L * .2 || q.x > L * 1.2) { if (liste.length > N) { liste.splice(i, 1); continue; } liste[i] = ne(); }
      x.save(); x.translate(q.x, q.y); x.rotate(q.a); x.scale(1, .35 + .65 * Math.abs(Math.cos(q.p)));
      x.drawImage(planche, q.s * 96, 0, 96, 96, -q.t, -q.t, q.t * 2, q.t * 2); x.restore();
    }
    requestAnimationFrame(image);
  }
  const regle = () => { const m = !calme && !document.hidden && force > .01 && planche.complete; if (m && !marche) { marche = true; avant = performance.now(); requestAnimationFrame(image); } else if (!m) { marche = false; x.clearRect(0, 0, L, H); } };
  if (!calme) {
    taille(); addEventListener('resize', taille);
    planche.onload = () => { while (liste.length < N) liste.push(ne(false)); regle(); };
    planche.src = 'fleurs/petales.webp';
    addEventListener('pointermove', e => { if (px !== null) vent = Math.max(-260, Math.min(260, vent + (e.clientX - px) * .9)); px = e.clientX; }, { passive: true });
    document.addEventListener('visibilitychange', regle);
  }
  return {
    calme,
    force(f) { force = f; regle(); },
    // une bouffée : n pétales partent d'un point
    bouffee(cx, cy, n) { if (calme) return; for (let i = 0; i < n && liste.length < 120; i++) { const a = Math.random() * 6.3, v = 120 + Math.random() * 320; liste.push({ ...ne(), x: cx, y: cy, dx: Math.cos(a) * v, dy: Math.sin(a) * v - 90 }); } },
  };
})();

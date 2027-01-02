/* The New Man : la tondeuse dessine le logo dans les cheveux, puis la coupe repousse au défilement.
   Trois images calculées avec la même caméra (intact, tondu, ordre de pousse de chaque brin) sont mêlées par le GPU.
   Rien ne se redessine quand rien ne change. */
(() => {
  const racine = document.documentElement, plateau = document.querySelector('.plateau');
  if (!racine.classList.contains('anime')) return;
  const statique = () => racine.classList.remove('anime');
  if (!window.gsap || !window.ScrollTrigger) return statique();

  // Mesures en centimètres depuis le coin haut gauche des images (SITE/outils/blender/cheveux.py).
  const CADRES = {
    large: { L: 14.4, H: 9, logo: 14.4, zoom: 1, passes: [
      { g: .3, d: 4.24, bas: 3.72, a: -2.2 }, { g: 4.1, d: 8.27, bas: 3.72, a: 1.4 },
      { g: 8.13, d: 12.27, bas: 3.72, a: -1.2 }, { g: 12.13, d: 14, bas: 4.35, a: 2.4 }] },
    haut: { L: 8.4, H: 9.6, logo: 4.5, zoom: 1.09, passes: [{ g: 2, d: 6.4, bas: 5.6, a: 0 }] }
  };
  const TON = { L: 9, H: 10.2, lame: 8.5 }; // image de la tondeuse : fil de la lame à 8,5 cm du haut
  const canvas = plateau.querySelector('.cheveux'), tondeuse = plateau.querySelector('.tondeuse'), nid = plateau.querySelector('.meches');
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return statique();

  const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}';
  const FRAG = `precision highp float;varying vec2 v;uniform sampler2D A,B,G;uniform vec2 ecran,img;uniform float e,pousse;uniform vec4 passe[4];uniform vec4 main_;
  void main(){
    vec2 c=v*ecran/e;                       // position dans l'écran, en cm
    vec2 d=c-main_.xy;float f=exp(-dot(d,d)/1.6);
    vec2 q=c-main_.zw*f;                    // la main couche les cheveux
    vec2 u=vec2(q.x+(img.x-ecran.x/e)*.5,q.y);
    vec2 t=u/img;t.y=1.-abs(1.-t.y);
    vec3 a=texture2D(A,t).rgb,b=texture2D(B,t).rgb;float g=texture2D(G,t).r,r=0.;
    for(int i=0;i<4;i++){vec4 k=passe[i];float w=k.z+(u.x-(k.x+k.y)*.5)*k.w;r=max(r,smoothstep(k.x,k.x+.13,u.x)*(1.-smoothstep(k.y-.13,k.y,u.x))*(1.-smoothstep(w-.12,w,u.y)));}
    r*=1.-smoothstep(g-.02,g+.05,pousse*1.08-.05);
    vec3 o=mix(a,b,r);
    o*=1.+f*length(main_.zw)*1.5;
    gl_FragColor=vec4(o,1.);}`;
  const compiler = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, compiler(gl.VERTEX_SHADER, VERT)); gl.attachShader(prog, compiler(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return statique();
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, 'p'); gl.linkProgram(prog); gl.useProgram(prog);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = Object.fromEntries(['A', 'B', 'G', 'ecran', 'img', 'e', 'pousse', 'passe', 'main_'].map((n) => [n, gl.getUniformLocation(prog, n)]));
  ['A', 'B', 'G'].forEach((n, i) => gl.uniform1i(U[n], i));

  let nom, cadre, e = 1, lg = 0, ht = 0, charge = 0, jouee = false, tl, recit;
  const etat = { pousse: 0 }, coupe = new Float32Array(16), main = { x: 0, y: 0, dx: 0, dy: 0 };

  // Machine qui peine (PC débranché) : moins de points pendant le mouvement, toute la netteté dès l'arrêt.
  let demande = false, retard = 0, avant = 0, peine = false, net = 1, repos;
  function tailler(n) { const d = Math.min(devicePixelRatio || 1, 2) * (net = n), l = Math.round(lg * d), h = Math.round(ht * d); if (canvas.width !== l || canvas.height !== h) { canvas.width = l; canvas.height = h; gl.viewport(0, 0, l, h); } }
  const redessiner = () => { if (!demande) { demande = true; requestAnimationFrame(dessiner); } };
  function dessiner() {
    demande = false;
    const t = performance.now(), dt = t - avant; avant = t;
    if (!peine && dt < 60) { retard = Math.max(0, retard + dt - 21); peine = retard > 130; } // un accroc isolé ne compte pas
    if (peine) { if (net === 1) tailler(.65); clearTimeout(repos); repos = setTimeout(() => { tailler(1); peindre(); }, 160); }
    peindre();
  }
  function peindre() {
    gl.uniform2f(U.ecran, lg, ht); gl.uniform2f(U.img, cadre.L, cadre.H); gl.uniform1f(U.e, e);
    gl.uniform1f(U.pousse, etat.pousse); gl.uniform4fv(U.passe, coupe); gl.uniform4f(U.main_, main.x, main.y, main.dx, main.dy);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  const image = (src) => { const i = new Image(); i.src = src; return i.decode().then(() => i); };
  const texture = (i, img) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array(3).fill(255)); // sans carte de pousse, rien ne repousse
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  };

  function mesurer() {
    lg = plateau.clientWidth; ht = plateau.clientHeight;
    const n = lg <= ht ? 'haut' : 'large';
    tailler(1);
    const change = n !== nom; nom = n; cadre = CADRES[n]; e = Math.min(Math.max(lg / cadre.L, ht / cadre.H), lg / cadre.logo); // le logo reste entier ; sous l'image, la chevelure se reflète
    tondeuse.style.width = TON.L * cadre.zoom * e + 'px';
    return change;
  }
  const tout = () => cadre.passes.forEach((p, i) => regler(i, 99));
  const regler = (i, y) => { const p = cadre.passes[i]; coupe.set([p.g, p.d, y, Math.tan(p.a * Math.PI / 180)], i * 4); };
  const X = (cm) => (cm - (cadre.L - lg / e) / 2) * e; // cm de l'image vers px de l'écran

  /* La tondeuse. pose.y = position du fil de la lame, en cm. */
  const pose = { x: 0, y: -3, a: 0, z: 1, i: -1 };
  function poser() {
    const k = cadre.zoom, coupant = pose.i >= 0, v = coupant ? (Math.random() - .5) * 1.1 : 0; // vibration du moteur
    tondeuse.style.transform = `translate3d(${X(pose.x) - TON.L * k * e / 2 + v}px,${pose.y * e - TON.lame * k * e}px,0) rotate(${pose.a}deg) scale(${pose.z})`;
    if (coupant) { regler(pose.i, pose.y - .12); redessiner(); }
  }
  function tomber(t, passe, duree) {
    const p = cadre.passes[passe], n = nom === 'haut' ? 34 : 13;
    for (let i = 0; i < n; i++) {
      const m = document.createElement('i'), c = i % 8, taille = e * (.75 + Math.random() * .7), f = (i + .5) / n, y0 = (1.2 + (p.bas - 1.2) * f) * e;
      m.className = 'meche'; m.style.cssText = `width:${taille}px;height:${taille}px;background-position:${(c % 4) * 100 / 3}% ${(c >> 2) * 100}%`; nid.append(m);
      const x0 = X(p.g + .2 + Math.random() * (p.d - p.g - .4)) - taille / 2, chute = .75 + Math.random() * .45, q = t + duree * (.22 + f * .66);
      tl.set(m, { opacity: 1, x: x0, y: y0 - taille * .4, rotation: Math.random() * 360 }, q)
        .to(m, { x: x0 + (Math.random() - .5) * 150, rotation: '+=' + (Math.random() - .5) * 420, duration: chute, ease: 'power1.out' }, q)
        .to(m, { y: ht + taille, duration: chute, ease: 'power2.in' }, q);
    }
  }
  function tondre() {
    const P = cadre.passes, seul = P.length === 1;
    Object.assign(pose, { x: (P[0].g + P[0].d) / 2, y: -1.2, a: P[0].a, z: 1.05, i: -1 });
    tl = gsap.timeline({ onUpdate: poser, onComplete: fini });
    tl.set(tondeuse, { visibility: 'visible' }, .25);
    let t = .25;
    P.forEach((p, i) => {
      const descente = seul ? 1.5 : .6, x = (p.g + p.d) / 2;
      if (i) { tl.to(pose, { y: .1, z: 1.05, duration: .34, ease: 'power2.inOut' }, t).to(pose, { x, a: p.a, duration: .34, ease: 'power1.inOut' }, t + .04); t += .36; }
      tl.call(() => { pose.i = i; }, null, t + .02).to(pose, { z: 1, duration: .2, ease: 'power2.out' }, t)
        .to(pose, { y: p.bas, duration: descente, ease: seul ? 'power1.inOut' : 'power2.inOut' }, t);
      tomber(t, i, descente); t += descente;
      tl.call(() => { pose.i = -1; regler(i, 99); redessiner(); }, null, t + .01); t += .05;
    });
    tl.to(pose, { y: -2.6, z: 1.06, duration: .6, ease: 'power2.in' }, t);
    tl.timeScale(1.45); // la main est sûre : toute l'ouverture va plus vite
  }
  function fini() { jouee = true; tl = null; nid.replaceChildren(); tondeuse.style.visibility = 'hidden'; pose.i = -1; tout(); redessiner(); }

  // Image manquante ou carte graphique perdue : la page fixe reprend, logo tondu visible.
  function repli() {
    if (tl) tl.kill(); ScrollTrigger.getAll().forEach((s) => s.kill()); gsap.set('.titre,.ombre,.repousse,.jours,.repousse h2,#coupes .panneau', { clearProps: 'all' });
    document.querySelector('#coupes .tete img').src = 'images/tete-taper.webp'; document.querySelector('#locks .tete img').src = 'images/tete-locks.webp'; statique();
  }

  async function preparer() {
    const c = ++charge, imgs = await Promise.all([`images/intact-${nom}.webp`, `images/tondu-${nom}.webp`].map(image));
    if (c !== charge) return false;
    [...imgs, null].forEach((im, i) => texture(i, im)); repousse(); return true;
  }
  // La carte de pousse ne sert qu'au défilement : elle attend le premier mouvement, l'arrivée reste légère.
  async function repousse() {
    if (!scrollY) return addEventListener('scroll', repousse, { once: true, passive: true });
    const c = charge; try { const r = await fetch(`images/pousse-${nom}.webp`), im = await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }); if (c === charge) { texture(2, im); redessiner(); } } catch { /* le logo reste tondu */ }
  }
  async function ouvrir() {
    try {
      tondeuse.src = tondeuse.dataset.src;
      if (!await preparer()) return;
      await Promise.all([tondeuse.decode(), image('images/meches.webp'), document.fonts.ready]);
    } catch { return repli(); }
    redessiner(); plateau.classList.add('pret');
    if (scrollY > ht * .3) fini(); else tondre(); // ouverte plus bas dans la page, la coupe est déjà faite
  }

  mesurer(); ouvrir();
  let attente;
  addEventListener('resize', () => { clearTimeout(attente); attente = setTimeout(async () => {
    if (lg === plateau.clientWidth && ht === plateau.clientHeight) return;
    const change = mesurer(); if (!plateau.classList.contains('pret')) return change && ouvrir();
    if (tl) { tl.kill(); fini(); }
    if (change) { try { await preparer(); } catch { /* l'ancienne image reste affichée */ } coupe.fill(0); }
    if (jouee) tout(); redessiner();
  }, 120); });

  /* Défilement : le titre s'en va, chaque brin repousse, la fiche arrive. */
  gsap.registerPlugin(ScrollTrigger);
  const mm = document.querySelector('.mm'), j = document.querySelector('.j');
  recit = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.siege', start: 'top top', end: 'bottom bottom', scrub: true,
    onUpdate: (s) => { if (!tl) return; if (s.progress > .14) { tl.kill(); fini(); } else if (s.progress > .01) tl.timeScale(3); } } });
  recit.to('.titre', { autoAlpha: 0, y: -60, duration: .12 }, .26) // le titre reste un bon tiers du passage
    .to('.ombre', { opacity: .45, duration: .12 }, .28)
    .to(etat, { pousse: 1, duration: .5, onUpdate: () => { const jour = Math.round(etat.pousse * 21); if (+j.textContent !== jour) { j.textContent = jour; mm.textContent = Math.round(jour / 3); } redessiner(); } }, .32)
    .fromTo('.jours', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: .1 }, .4)
    .to('.ombre', { opacity: 1, duration: .1 }, .58)
    .fromTo('.repousse h2', { autoAlpha: 0, y: 50 }, { autoAlpha: 1, y: 0, duration: .1 }, .58)
    .to({}, { duration: .1 }, .9);

  /* Passer la main : les brins se couchent dans le sens du geste, puis se relèvent. */
  let px, py;
  plateau.addEventListener('pointermove', (ev) => {
    if (ev.pointerType === 'touch' && !ev.isPrimary) return;
    const r = plateau.getBoundingClientRect(), x = (ev.clientX - r.left) / e, y = (ev.clientY - r.top) / e;
    if (px !== undefined) {
      const b = gsap.utils.clamp(-.14, .14);
      main.x = x; main.y = y;
      gsap.to(main, { dx: b(main.dx + (x - px) * .35), dy: b(main.dy + (y - py) * .35), duration: .12, overwrite: true, onUpdate: redessiner,
        onComplete: () => gsap.to(main, { dx: 0, dy: 0, duration: .7, ease: 'power2.out', onUpdate: redessiner }) });
    }
    px = x; py = y;
  }, { passive: true });
  canvas.addEventListener('webglcontextlost', repli);
})();

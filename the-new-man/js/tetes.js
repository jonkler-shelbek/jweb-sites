/* Les têtes : l'ancienne coupe tombe, la nouvelle apparaît. Deux photos au même cadrage, mêlées par le GPU.
   Sans WebGL ou sans mouvement, la photo change simplement. */
(() => {
  const $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  const bouge = document.documentElement.classList.contains('anime') && window.gsap && window.ScrollTrigger;
  const insec = (t) => t.replace(/ (€|min|h|\d)/g, '\u00a0$1');

  const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x,1.-p.y);gl_Position=vec4(p*2.-1.,0.,1.);}';
  const FRAG = `precision highp float;varying vec2 v;uniform sampler2D A,B;uniform float p,sens;
  float h(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}
  float n(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
  // moment où chaque point change : tondeuse de la barbe vers le haut, ou mains du front vers la nuque
  float quand(vec2 u){
    float t=clamp((.74-u.y)/.74,0.,1.)*.84+.1*(1.-u.x)+n(vec2(u.x*150.,u.y*10.))*.07+n(u*9.)*.06;
    float m=clamp((u.x-.12)/.74,0.,1.)*.84+.1*u.y+n(vec2(u.x*10.,u.y*120.))*.07+n(u*9.)*.06;
    return mix(t,m,min(sens,1.));}
  void main(){
    float k=p*1.3-.06-quand(v);
    vec3 o=mix(texture2D(A,v).rgb,texture2D(B,v).rgb,smoothstep(0.,sens>1.5?.2:.03,k)); // sens 2 : on change d'homme, sans mèches qui tombent
    float f=clamp(k/.11,0.,1.);
    if(k>0.&&f<1.&&sens<1.5){ // mèches coupées qui tombent
      vec2 s=v-vec2((n(vec2(v.x*30.,p*6.))-.5)*.05*f,k*.5);
      vec3 a=texture2D(A,s).rgb;
      float reste=smoothstep(.1,.3,distance(a,texture2D(B,s).rgb))*smoothstep(f*.5+.45,f*.5+.6,n(vec2((v.x+.006*sin(v.y*60.))*560.,(v.y-p*2.2)*22.)));
      o=mix(o,a,reste*(1.-f));
    }
    gl_FragColor=vec4(o,1.);}`;

  // La photo se décode hors du fil principal, puis part vers la carte graphique dans un temps libre : le défilement ne s'arrête pas.
  const BRUT = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  const photo = async (src) => { const r = await fetch(src); if (!r.ok) throw new Error(src); return createImageBitmap(await r.blob(), BRUT); };
  const libre = () => new Promise((ok) => window.requestIdleCallback ? requestIdleCallback(ok, { timeout: 400 }) : setTimeout(ok));

  function creerTete(boite) {
    const img = $('.tete img', boite), toile = $('.tete canvas', boite), textures = {};
    let gl = bouge && toile.getContext('webgl', { alpha: false, antialias: false }), U, derniere, demande;
    if (gl) {
      const prog = gl.createProgram();
      for (const [t, s] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); gl.attachShader(prog, o); }
      gl.bindAttribLocation(prog, 0, 'p'); gl.linkProgram(prog);
      if (gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        gl.useProgram(prog); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        U = Object.fromEntries(['A', 'B', 'p', 'sens'].map((n) => [n, gl.getUniformLocation(prog, n)])); gl.uniform1i(U.B, 1);
      } else gl = null;
    }
    // dessinée à sa taille à l'écran, jamais plus grande que la photo
    if (gl) new ResizeObserver(() => {
      const l = Math.min(1280, Math.round(toile.clientWidth * Math.min(devicePixelRatio || 1, 2))); if (!gl || !l || l === toile.width) return;
      toile.width = l; toile.height = Math.round(l * 1.125); gl.viewport(0, 0, toile.width, toile.height); if (derniere) dessiner();
    }).observe(toile);
    toile.addEventListener('webglcontextlost', () => { gl = null; toile.classList.remove('pret'); if (derniere) montrer(...derniere); });
    const charger = (n) => textures[n] ??= (async () => {
      const i = await photo(`images/tete-${n}.webp`), { width: W, height: H } = i, pas = Math.ceil(H / 6), t = gl?.createTexture();
      // six bandes, chacune dans son temps libre : envoyée d'un coup, la photo arrêtait le défilement d'un PC débranché
      for (let y = 0; y < H; y += pas) {
        const h = Math.min(pas, H - y), bande = await createImageBitmap(i, 0, y, W, h, BRUT); await libre();
        if (!gl) return i.close();
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, t);
        if (!y) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, gl.RGBA, gl.UNSIGNED_BYTE, bande); bande.close();
      }
      i.close(); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      textures[n].t = t; if (derniere?.includes(n)) montrer(...derniere);
    })().catch(() => { delete textures[n]; });
    function dessiner() {
      demande = false; if (!gl) return;
      const [a, b, p, sens] = derniere, tb = textures[b]?.t, ta = textures[a]?.t || tb; if (!tb) return; // clics rapides : la photo de départ peut manquer
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, ta); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, tb);
      gl.uniform1f(U.p, p); gl.uniform1f(U.sens, sens); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); toile.classList.add('pret');
    }
    function montrer(a, b, p, sens = 0) {
      derniere = [a, b, p, sens];
      if (!gl) { const s = `images/tete-${p < .5 ? a : b}.webp`; if (img.getAttribute('src') !== s) img.src = s; return; }
      if (!demande) { demande = true; requestAnimationFrame(dessiner); }
    }
    // une seule tête de cheveux en mémoire : au-delà, 27 photos pèsent trop pour un téléphone
    const vider = (garde) => { for (const n in textures) if (!garde(n) && textures[n].t) { gl?.deleteTexture(textures[n].t); delete textures[n]; } };
    return { charger, montrer, vider };
  }

  // Les mèches entières qui tombent : leur place ne dépend que de l'avancée de la coupe, donc le défilement peut revenir en arrière.
  function meches(boite) {
    const nid = document.createElement('div'); nid.className = 'chute'; nid.setAttribute('aria-hidden', 'true'); nid.hidden = true; $('.tete', boite).append(nid);
    const tas = Array.from({ length: 64 }, (_, i) => {
      const m = document.createElement('i'), y = .62 - .58 * i / 63, c = i % 8, h = Math.abs(Math.sin(i * 78.233) * 43758.5) % 1, l = 4.5 + h * 6;
      m.style.cssText = `width:${l}%;background-position:${(c % 4) * 100 / 3}% ${(c >> 2) * 100}%`; nid.append(m);
      return { m, l, x: y > .45 ? .2 + h * .28 : .22 + h * .55, y, h, t: (.74 - y) / .74 * .72 + .06 };
    });
    // rien ne reste actif quand rien ne tombe : 64 mèches invisibles coûtaient autant que le reste de la page
    return (p) => { nid.hidden = p <= 0 || p >= 1; if (!nid.hidden) for (const b of tas) {
      const { m, l, x, y, h, t } = b, k = (p - t) / .26, vu = k > 0 && k < 1;
      if (vu !== b.vu) { b.vu = vu; m.style.display = vu ? 'block' : 'none'; }
      if (vu) m.style.opacity = Math.min(1, k * 8, (1 - k) * 5);
      if (vu) m.style.transform = `translate(${(x + (h - .5) * .16 * k) * 1e4 / l}%,${(y + k * k * .75) * 1.125e4 / l}%) rotate(${(h - .5) * 200 + (h - .5) * 420 * k}deg)`;
    } };
  }

  /* 1. L'avant-après, puis le choix : type de cheveux, longueur, coupe */
  const coupes = $('#coupes'), tete = creerTete(coupes), choix = $$('.vignettes button', coupes), types = $$('.matieres button'), longueurs = $$('.longueurs button'), dite = $('.dite');
  const tomber = bouge ? meches(coupes) : () => {};
  let affichee = 'taper', voulue = choix.find((c) => c.dataset.coupe === affichee), type = 'b', long = '0', passage;
  const homme = (n) => n[1] === '-' ? n[0] : 'b', sens = (a, b) => homme(a) === homme(b) ? 0 : 2;
  function choisir(b) {
    if (b === voulue) return;
    const de = affichee, vers = b.dataset.coupe; voulue = b;
    choix.forEach((c) => c.setAttribute('aria-pressed', c === b));
    b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: bouge ? 'smooth' : 'auto' });
    $('.nom', dite).textContent = b.dataset.nom; $('.dit', dite).textContent = insec(b.dataset.dit);
    $('.tarif b', dite).textContent = insec(b.dataset.prix); $('.tarif span', dite).textContent = insec(b.dataset.plus);
    passage?.kill(); affichee = vers;
    if (!bouge) return tete.montrer(de, vers, 1);
    gsap.fromTo(dite.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35, stagger: .04, ease: 'power3.out', overwrite: true });
    const e = { p: 0 }, s = sens(de, vers); tomber(0);
    tete.charger(vers).then(() => { if (voulue === b) passage = gsap.to(e, { p: 1, duration: s ? .9 : 1.25, ease: 'power1.inOut', onUpdate: () => { tete.montrer(de, vers, e.p, s); if (!s) tomber(e.p); }, onComplete: () => { passage = null; tete.vider((n) => n === 'avant' || homme(n) === homme(vers)); } }); });
  }
  choix.forEach((b) => b.addEventListener('click', () => choisir(b)));
  const visibles = () => choix.filter((c) => !c.hidden);
  function filtrer() {
    choix.forEach((c) => { c.hidden = c.dataset.type !== type || c.dataset.long !== long; });
    types.forEach((t) => t.setAttribute('aria-pressed', t.dataset.type === type));
    longueurs.forEach((l) => l.setAttribute('aria-pressed', l.dataset.long === long));
    $('.vignettes', coupes).classList.toggle('longs', long === '1');
    choisir(visibles()[0]);
    if (bouge) preparer();
  }
  // les coupes du type choisi, l'une après l'autre ; un autre choix arrête la suite
  async function preparer() { for (const c of visibles()) { if (c.hidden) return; await tete.charger(c.dataset.coupe); } }
  types.forEach((t) => t.addEventListener('click', () => { if (type !== t.dataset.type) { type = t.dataset.type; filtrer(); } }));
  longueurs.forEach((l) => l.addEventListener('click', () => { if (long !== l.dataset.long) { long = l.dataset.long; filtrer(); } }));

  /* 2. Locks : un passage rapide à l'arrivée, puis une coiffure par clic */
  const locks = $('#locks'), plats = $$('.plat', locks), boutons = $$('.vignettes button', locks);
  let ici = -1;

  if (bouge) {
    gsap.registerPlugin(ScrollTrigger);
    $('.tete img', coupes).src = 'images/tete-avant.webp'; $('.tete img', locks).src = 'images/tete-afro.webp';
    const pres = (zone, quoi) => ScrollTrigger.create({ trigger: zone, start: 'top 250%', once: true, onEnter: quoi });
    tete.montrer('avant', 'taper', 0);
    pres(coupes, async () => { await tete.charger('avant'); preparer(); });
    const e = { p: 0 };
    gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: coupes, start: 'top top', end: 'bottom bottom', scrub: true } })
      .to('.avant', { autoAlpha: 0, y: -50, duration: .06 }, .28) // « Avant » est parti quand la barbe est nette, et le panneau le suit aussitôt
      .to(e, { p: 1, duration: .5, onUpdate: () => { if (passage) { if (e.p === 1) return; passage.kill(); passage = null; } const s = sens('avant', affichee); tete.montrer('avant', affichee, e.p, s); if (!s) tomber(e.p); } }, .16)
      .fromTo('#coupes .panneau', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: .1 }, .35)
      .set('#coupes .panneau', { pointerEvents: 'auto' }, .39)
      .to({}, { duration: .2 }, .8);
    // au clavier, le panneau encore transparent se montre dès qu'on y entre
    $('.panneau', coupes).addEventListener('focusin', (ev) => { if (ev.target.matches(':focus-visible') && getComputedStyle(ev.currentTarget).opacity < 1) $('#choix').scrollIntoView({ behavior: 'instant' }); });

    const tresse = creerTete(locks), N = plats.length, e2 = { p: 0 };
    let dessus = 'afro', film;
    $('.vignettes', locks).hidden = false;
    tresse.montrer('afro', plats[0].dataset.coupe, 0);
    function aller(k, duree = 1.1) {
      if (k === ici) return;
      const de = dessus, vers = plats[k].dataset.coupe; ici = k; dessus = vers;
      plats.forEach((p, j) => p.classList.toggle('ici', j === k));
      boutons.forEach((b, j) => b.setAttribute('aria-pressed', j === k));
      const r = $('.vignettes', locks), b = boutons[k]; r.scrollTo({ left: b.offsetLeft - (r.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
      tresse.charger(vers).then(() => { if (ici === k) gsap.fromTo(e2, { p: 0 }, { p: 1, duration: duree, ease: 'power1.inOut', overwrite: true, onUpdate: () => tresse.montrer(de, vers, e2.p, 1) }); });
    }
    // Les photos prêtes, toutes les coiffures défilent une fois, puis la page attend un clic.
    let pretes;
    pres(locks, () => { pretes = (async () => { for (const n of ['afro', ...plats.map((p) => p.dataset.coupe)]) await tresse.charger(n); })(); });
    ScrollTrigger.create({ trigger: locks, start: 'top 45%', once: true, onEnter: async () => {
      await pretes; if (ici >= 0) return;
      film = gsap.timeline();
      for (let k = 0; k <= N; k++) film.call(aller, [k % N, k < N ? .6 : 1], k * .85);
    } });
    boutons.forEach((b, k) => b.addEventListener('click', () => { film?.kill(); aller(k); }));
  }

  // sans animation, la rangée qui dépasse se parcourt au clavier dans tous les navigateurs
  else { const r = $('.plats'); new ResizeObserver(() => { if (r.scrollWidth > r.clientWidth) r.tabIndex = 0; else r.removeAttribute('tabindex'); }).observe(r); }

  /* 3. Ma coupe : gardée sur cet appareil, à montrer au barbier */
  const CLE = 'tnm-coupe', fiche = $('.fauteuil'), miennes = $$('.mienne');
  const connues = Object.fromEntries([...choix, ...plats].map((e) => [e.dataset.coupe, e.dataset]));
  const lire = () => { try { const c = JSON.parse(localStorage.getItem(CLE)); return c && Object.hasOwn(connues, c.coupe) && !isNaN(Date.parse(c.jour)) ? c : null; } catch { return null; } };
  const montrerMienne = (oui) => miennes.forEach((b) => { b.hidden = !oui; });
  function ouvrir(c, gardee = true) {
    const d = connues[c.coupe], jours = Math.floor((Date.now() - Date.parse(c.jour)) / 864e5);
    $('.tete img', fiche).src = `images/tete-${c.coupe}.webp`; $('.fond', fiche).src = $('.fond', plats.some((p) => p.dataset.coupe === c.coupe) ? locks : coupes).src; $('h2', fiche).textContent = d.nom; $('.dit', fiche).textContent = insec(d.dit);
    $('.quand', fiche).textContent = !gardee ? 'Votre navigateur refuse de la garder\u00a0: elle s’effacera quand vous fermerez cet écran.' : jours >= 21 ? `Gardée il y a ${jours} jours\u00a0: c’est le moment de la refaire.` : `Gardée le ${new Date(c.jour).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }).replace(/^1 /, '1er ')} sur cet appareil. À rouvrir avec «\u00a0Ma\u00a0coupe\u00a0», en haut du site.`;
    fiche.showModal();
  }
  function garder(coupe) {
    const c = { coupe, jour: new Date().toISOString() };
    let gardee = true; try { localStorage.setItem(CLE, JSON.stringify(c)); montrerMienne(true); } catch { gardee = false; } // stockage refusé : la fiche s'ouvre et le dit
    ouvrir(c, gardee);
  }
  montrerMienne(lire());
  miennes.forEach((b) => b.addEventListener('click', () => { const c = lire(); if (c) ouvrir(c); }));
  $('.oublier').addEventListener('click', () => { try { localStorage.removeItem(CLE); } catch { /* rien à effacer */ } montrerMienne(false); });
  $('.garder', coupes).addEventListener('click', () => garder(affichee));
  $('.garder', locks).addEventListener('click', () => garder(plats[Math.max(ici, 0)].dataset.coupe));
})();

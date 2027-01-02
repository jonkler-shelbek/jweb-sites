/* Entrées des parties, formules, enseigne de la note, poteau. */
(() => {
  const racine = document.documentElement, $ = (s, p = document) => p.querySelector(s), $$ = (s, p = document) => [...p.querySelectorAll(s)];
  racine.dataset.page = '1';
  const bouge = racine.classList.contains('anime') && window.gsap && window.ScrollTrigger;

  /* Soins : les gestes d'une formule sont les bandes inclinées du poteau. Une seule s'ouvre en grand, les autres restent fermées.
     Tout tient dans deux nombres par bande : sa largeur et son ouverture. */
  const boite = $('.lames'), lames = $$('.lame', boite).map((el) => ({ el, g: el.dataset.geste, img: $('img', el), voile: $('i', el), debout: $('.debout', el), ouvert: $('.ouvert', el), l: 0, o: 0 }));
  const formules = $$('.formule'), FILET = 6;
  let liste = [], geste, coup, suite, mesure;
  function mesurer() {
    const W = boite.clientWidth, H = boite.clientHeight, couche = H > W * .9; // au téléphone, les bandes sont couchées et s'empilent
    const L = couche ? H : W, T = couche ? W : H, d = T * (couche ? .13 : .21);
    const ouvre = (g) => Math.min((L + d) * .66, T * (couche ? .82 : W > 960 && g === 'massage' ? 1 : 1.45) + d, couche ? L - d * .5 - (liste.length - 1) * (lames[0].debout.offsetHeight + 14) : 1e9);
    return { W, H, couche, L, T, d, marge: parseFloat(getComputedStyle($('.formules')).paddingLeft), pied: lames[0].ouvert.offsetHeight, angle: Math.atan(d / T) * 180 / Math.PI, // petit téléphone : la photo cède ce qu'il faut pour que chaque bande fermée garde son nom entier
      ouvre, grande: ouvre(geste) };
  }
  // la pente mange un coin des bandes du bord : elles reçoivent de quoi garder leur nom lisible
  const bord = (g, m) => g === geste ? 0 : g === liste.at(-1) ? m.d * (m.couche ? .95 : .55) : g === liste[0] ? (m.couche ? m.d * .55 : Math.max(m.d * .8, 66)) : 0;
  const cible = ({ g }, m) => !liste.includes(g) ? 0 : g === geste ? m.grande : bord(g, m) + (m.L + m.d - m.grande - bord(liste[0], m) - bord(liste.at(-1), m)) / (liste.length - 1);
  function placer() {
    const { W, H, couche, L, T, d, angle, ouvre, marge, pied } = mesure, demi = d / 2; // pied : l'aplat du nom, sous la photo
    let a = -demi; const somme = lames.reduce((s, x) => s + x.l, 0) || 1, k = (L + d) / somme;
    for (const x of lames) {
      const b = a + x.l * k, vu = x.l > .5; x.el.style.visibility = vu ? 'visible' : 'hidden';
      if (vu) {
        const photo = ouvre(x.g) + d, c = (a + b) / 2, f = b - FILET, e = couche ? demi : -demi * .4, n = (Math.max(0, a + e) + Math.min(L, f + e)) / 2; // n : milieu de ce qui se voit, à l'endroit du nom
        x.el.style.clipPath = couche ? `polygon(0 ${a + demi}px,${W}px ${a - demi}px,${W}px ${f - demi}px,0 ${f + demi}px)` : `polygon(${a + demi}px 0,${f + demi}px 0,${f - demi}px ${H}px,${a - demi}px ${H}px)`;
        x.img.style.width = `${couche ? W : photo}px`; x.img.style.height = `${couche ? photo - pied : H}px`;
        x.img.style.transform = couche ? `translate3d(0,${c - photo / 2}px,0)` : `translate3d(${c - photo / 2}px,0,0)`;
        x.voile.style.opacity = 1 - x.o; x.debout.style.opacity = Math.max(0, 1 - x.o * 2.5); x.ouvert.style.opacity = Math.min(1, Math.max(0, x.o * 2.5 - 1));
        x.debout.style.transform = couche ? `translate(20px,${n - 20 * d / T}px) translateY(-50%) rotate(${-angle}deg)` : `translate(${n - demi * .46}px,${H * .93}px) rotate(${angle - 90}deg) translateY(-50%)`;
        x.ouvert.style.transform = couche ? `translate(20px,${Math.min(f + demi - 20 * d / T, H)}px) rotate(${-angle}deg) translateY(-100%)` : `translate(${Math.max(marge, a - demi + d * .22 + 20)}px,${H - pied}px)`;
      }
      a = b;
    }
  }
  function aller(g, apres) {
    coup?.kill(); coup = null; geste = g; mesure = mesurer();
    const but = lames.map((x) => ({ x, l: cible(x, mesure), o: x.g === g ? 1 : 0, l0: x.l, o0: x.o }));
    lames.forEach((x) => { x.el.setAttribute('aria-pressed', x.g === g); x.el.disabled = !liste.includes(x.g); });
    const poser = (p) => { for (const c of but) { c.x.l = c.l0 + (c.l - c.l0) * p; c.x.o = c.o0 + (c.o - c.o0) * p; } placer(); };
    if (!bouge || !lames.some((x) => x.l)) { poser(1); return apres?.(); }
    const e = { p: 0 };
    coup = gsap.to(e, { p: 1, duration: .55, ease: 'power3.inOut', onUpdate: () => poser(e.p), onComplete: () => { coup = null; apres?.(); } });
  }
  let depart;
  const arreter = () => { suite?.kill(); suite = null; depart?.kill(); };
  // la formule se montre une fois, geste après geste, revient au premier, puis attend un clic
  function derouler(k = 0) { if (k <= liste.length) aller(liste[k % liste.length], () => { suite = gsap.delayedCall(.6, derouler, [k + 1]); }); }
  function choisir(f) {
    liste = f.dataset.gestes.split(' ');
    const v = lames.find((x) => x.g === 'visage'); v.debout.textContent = v.ouvert.textContent = liste.includes('argile') ? 'Black mask' : 'Soin du visage';
    formules.forEach((x) => x.setAttribute('aria-pressed', x === f)); }
  formules.forEach((f) => { f.disabled = false; f.addEventListener('click', () => {
    const encore = f.getAttribute('aria-pressed') === 'true' && geste === liste[0]; // recliquée, la formule se rejoue
    arreter(); choisir(f);
    if (!bouge) return aller(liste[0]);
    gsap.fromTo(f.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .35, stagger: .05, ease: 'power3.out', overwrite: true, clearProps: 'transform' });
    derouler(encore ? 1 : 0);
  }); });
  lames.forEach((x) => x.el.addEventListener('click', () => { arreter(); aller(x.g); }));
  choisir(formules[0]); aller(liste[0]);
  // les huit photos se chargent un écran et demi avant la partie : aucune bande ne s'ouvre vide
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { lames.forEach((x) => { x.img.loading = 'eager'; }); o.disconnect(); } }, { rootMargin: '150% 0px' }).observe(boite);
  new ResizeObserver(() => { coup?.progress(1); mesure = mesurer(); lames.forEach((x) => { x.l = cible(x, mesure); }); placer(); }).observe(boite);

  if (!bouge) return;
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.batch('.vient', { start: 'top 90%', once: true, onEnter: (l) => gsap.to(l, { opacity: 1, y: 0, duration: .5, stagger: .06, ease: 'power3.out', overwrite: true }) });
  const lie = (cible, de, a, zone) => gsap.fromTo(cible, de, { ...a, ease: 'none', scrollTrigger: { trigger: zone, start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: '.rituel', start: 'top 250%', once: true, onEnter: () => lames.forEach((x) => { x.img.loading = 'eager'; }) });
  depart = ScrollTrigger.create({ trigger: '.rituel', start: 'top 35%', once: true, onEnter: () => { suite = gsap.delayedCall(.6, derouler, [1]); } });

  /* Entre deux parties, l'objet fait son geste pendant qu'on passe : le peigne glisse, les locks balancent, le rasoir et les ciseaux avancent. */
  lie('.peigne img', { xPercent: -14 }, { xPercent: 10 }, '.peigne');
  lie('.locks img', { skewX: -5 }, { skewX: 5 }, '.locks');
  lie('.rasoir img', { xPercent: 26 }, { xPercent: 0 }, '.rasoir');
  lie('.ciseaux img', { xPercent: 22 }, { xPercent: -16 }, '.ciseaux');

  /* L'enseigne grésille, s'allume, compte ses étoiles, puis les avis se collent au mur. */
  const neon = (t, c, q) => [1, .12, .85, .3, 1].forEach((o, i) => t.set(c, { opacity: o }, q + [0, .05, .11, .2, .27][i]));
  const mur = gsap.timeline({ scrollTrigger: { trigger: '.avis', start: 'top 45%', once: true } });
  neon(mur, '.n4', .1); neon(mur, '.nv', .38); neon(mur, '.n8', .5);
  mur.set('.ne', { opacity: 1 }, .95).fromTo('.ne', { clipPath: 'inset(0 69.4% 0 0)' }, { clipPath: 'inset(0 30.4% 0 0)', duration: .75, ease: 'steps(5)' }, .95).set('.ne', { clipPath: 'none', maskImage: 'none' });
  const coller = (l) => gsap.fromTo(l, { opacity: 0, scale: 1.5 }, { opacity: 1, scale: 1, duration: .32, stagger: .09, ease: 'power4.in', overwrite: true });
  ScrollTrigger.batch('.colles li', { start: 'top 88%', once: true, onEnter: (l) => gsap.delayedCall(mur.progress() < 1 ? .9 : 0, coller, [l]) });

  /* Le poteau tourne à l'arrivée, puis ralentit et s'arrête : des bandes en hélice qui avancent, c'est un cylindre qui tourne. */
  const tour = gsap.to('.poteau i', { xPercent: -8, duration: 4.6, ease: 'power1.out', paused: true });
  ScrollTrigger.create({ trigger: '.poteau', onToggle: (s) => s.isActive ? tour.restart() : tour.pause() });
  lie('.rue img', { scale: 1.06 }, { scale: 1 }, '.rue');
  // les images différées changent la hauteur des parties
  addEventListener('load', () => ScrollTrigger.refresh());
})();

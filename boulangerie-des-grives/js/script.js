(() => {
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)], racine = document.documentElement;
  const anime = racine.classList.contains('anime') && window.gsap && window.ScrollTrigger;
  if (!anime) racine.classList.remove('anime');

  // Horaires et salutations, à l'heure de Paris, revus chaque minute. Jours fériés, 24 décembre : horaires à confirmer avec la boulangerie
  const particulier = d => {
    const a = d.getUTCFullYear(), c = Math.floor(a / 100), g = a % 19, e = (c - (c >> 2) - Math.floor((8 * c + 13) / 25) + 19 * g + 15) % 30, i = e - (e / 28 | 0) * (1 - (29 / (e + 1) | 0) * ((21 - g) / 11 | 0)), l = i - (a + (a >> 2) + i + 2 - c + (c >> 2)) % 7;
    const paques = Date.UTC(a, 2, 28 + l), ecart = Math.round((d - paques) / 864e5);
    return [1, 39, 50].includes(ecart) || ['1-1', '5-1', '5-8', '7-14', '8-15', '11-1', '11-11', '12-24', '12-25'].includes(`${d.getUTCMonth() + 1}-${d.getUTCDate()}`);
  };
  const dit = (s, t) => { const e = $(s); if (e.textContent !== t) e.textContent = t; };
  const horloge = () => {
    const [mois, date, annee, h, m] = new Date().toLocaleString('en-US', { year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23', timeZone: 'Europe/Paris' }).split(/\D+/).map(Number), heure = h + m / 60;
    const jour = new Date(Date.UTC(annee, mois - 1, date)), demain = new Date(+jour + 864e5), special = particulier(jour), n = String(jour.getUTCDay());
    let ferme; $$('[data-jours]').forEach(e => { const oui = e.dataset.jours.split(' ').includes(n); e.classList.toggle('jour', oui && !special); if (oui) ferme = Number(e.dataset.ferme); });
    dit('#etat', special ? 'Horaires de fête, appelez avant de\u00a0venir' : heure < 7 ? 'Ouvre à 7\u00a0h' : heure < ferme ? `Ouvert jusqu’à ${ferme}\u00a0h` : particulier(demain) ? 'Fermé, horaires de fête\u00a0demain' : 'Fermé, ouvre demain à 7\u00a0h');
    dit('#titre-sortie', heure >= 18 || heure < 4 ? 'Bonne soirée\u00a0!' : 'Bonne journée\u00a0!');
  };
  horloge(); setInterval(horloge, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) horloge(); });

  // Un rayon s'ouvre en plein écran ; le bouton retour du téléphone le referme
  $$('[data-rayon]').forEach(b => b.addEventListener('click', () => { $('#rayon-' + b.dataset.rayon).showModal(); history.pushState({ rayon: 1 }, ''); }));
  $$('dialog').forEach(d => { $('[data-ferme-rayon]', d).addEventListener('click', () => d.close()); d.addEventListener('close', () => { if (history.state?.rayon) history.back(); }); });
  addEventListener('popstate', () => $('dialog[open]')?.close());
  // toute la surface d'une famille ouvre son rayon, pas seulement le bouton
  $$('.lot:has([data-rayon])').forEach(l => l.addEventListener('click', e => { if (!e.target.closest('a,button') && !getSelection().toString()) $('[data-rayon]', l).click(); }));

  if (!anime) return;
  const vitrine = $('#vitrine'), piste = $('.piste'), tactile = racine.classList.contains('tactile'), glisse = racine.classList.contains('glisse');
  if (!glisse) piste.removeAttribute('tabindex'); // seulement utile quand la vitrine se fait défiler à la main
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // Miettes sous le doigt, sur les pains et les gâteaux
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-miettes]') || e.target.closest('a,button')) return;
    for (let i = 0; i < 14; i++) {
      const m = document.createElement('span'), t = 4 + Math.random() * 9, x = e.clientX, y = e.clientY, dx = (Math.random() - .5) * 150, haut = 20 + Math.random() * 50;
      m.className = 'miette'; m.style.cssText = `width:${t}px;height:${t * .8}px;background:${['#c98a45', '#a8642a', '#e0b070', '#8a4d1f'][i % 4]}`; document.body.append(m);
      m.animate([{ transform: `translate(${x}px,${y}px)`, easing: 'cubic-bezier(.2,.7,.5,1)' }, { transform: `translate(${x + dx * .55}px,${y - haut}px) rotate(${dx * 2}deg)`, offset: .32, easing: 'cubic-bezier(.5,0,.9,.6)' }, { transform: `translate(${x + dx}px,${y + 150 + Math.random() * 90}px) rotate(${dx * 6}deg)`, opacity: 0 }], { duration: 480 + Math.random() * 120 }).finished.then(() => m.remove(), () => m.remove());
    }
  });

  // L'entrée et la sortie : la boutique dessinée en direct (js/entree.js). shortcut: le format est choisi au chargement ; recharger après une rotation si un jour cela gêne
  const tel = matchMedia('(max-aspect-ratio: 1/1)').matches, vue = n => `vues/${n}${tel ? '-tel' : ''}.webp`;
  const boutique = (section, moment, depart) => {
    const c = $('canvas', section), etat = { q: depart }; let moteur;
    const dessine = () => { if (!moteur?.pret) return; moteur.dessine(etat.q); section.classList.add('peint'); };
    const taille = () => { const d = Math.min(devicePixelRatio, tel ? 2 : 1.5), l = Math.round(c.parentNode.clientWidth * d), h = Math.round(c.parentNode.clientHeight * d); if (l !== c.width || h !== c.height) { c.width = l; c.height = h; dessine(); } };
    c.addEventListener('webglcontextlost', () => { section.classList.remove('peint'); moteur = null; });
    return { etat, dessine, pret: () => moteur === null || moteur?.pret, prepare() { if (moteur !== undefined) return; taille(); addEventListener('resize', taille); moteur = Entree(c, { facade: vue(moment), poteaux: `vues/${moment}-poteaux.webp`, interieur: vue('interieur') }, dessine, tel); }, charge() { this.prepare(); moteur?.charge(); } };
  };
  const rue = $('#rue'), coupe = $('#coupe'), sortie = $('#sortie'), A = boutique(rue, 'facade', 0), D = boutique(sortie, $('#titre-sortie').textContent.includes('soirée') ? 'facade' : 'jour', 1); // le soir, le ciel bas ; la journée, le plein jour
  const debut = () => { A.charge(); setTimeout(() => D.prepare(), 600); }; // préparée sous le papier d'ouverture : en cours de défilement, elle figeait l'écran
  if (document.readyState === 'complete') debut(); else addEventListener('load', debut);
  ScrollTrigger.create({ trigger: sortie, start: 'top 300%', once: true, onEnter: () => D.charge() });
  // Chaque partie charge et prépare ses photos deux écrans et demi à l'avance : ni photo en retard, ni tout d'un coup pendant qu'on défile
  const avance2 = new IntersectionObserver(L => L.forEach(e => { if (!e.isIntersecting) return; avance2.unobserve(e.target); $$('img', e.target).forEach(i => { i.loading = 'eager'; i.decode().catch(() => {}); }); }), { rootMargin: '250% 0px' });
  $$('#vitrine,.couche,.trompe,.lot,#brunch,#sortie').forEach(e => avance2.observe(e));

  const papier = $('#ouverture'), leve = () => papier.offsetHeight * .9;
  const lien = (section, start = 'top top') => gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: section, start, end: 'bottom bottom', scrub: .35 } });
  // Une étiquette se plante par la pointe ; elle ne ressort plus
  const plante = (liste, st) => { gsap.set(liste, { scale: .85, rotation: -9 }); ScrollTrigger.create({ once: true, ...st, onEnter: () => gsap.to(liste, { opacity: 1, scale: 1, rotation: 0, duration: .55, ease: 'back.out(2.2)', stagger: .07 }) }); };
  const part = (section, q) => ({ trigger: section, start: () => { const d = section === rue ? leve() : 0; return `top+=${Math.round(d + (section.offsetHeight - innerHeight - d) * q)} top`; } });

  // Le papier se soulève ; les produits partent ensemble, celui de devant à peine plus vite
  $$('.tas picture').forEach((p, i) => gsap.to(p, { y: () => -innerHeight * (.06 + .016 * i), ease: 'none', scrollTrigger: { trigger: papier, start: 'top top', end: 'bottom top', scrub: true, invalidateOnRefresh: true } }));
  $('#mot a').addEventListener('focus', () => { if (scrollY < leve() * .6) scrollTo({ top: leve() * .8, behavior: 'instant' }); });  // au clavier, le lien est sous le papier
  lien(rue, () => `top+=${leve()} top`).to('#mot', { autoAlpha: 0, y: 24, duration: .05 }, .02)
    .to(A.etat, { q: 1, duration: .86, ease: p => p - Math.sin(p * 6.2832) * .05, onUpdate: A.dessine }, 0) // départ et arrêt adoucis
    .to('.arrivee', { autoAlpha: 1, duration: .06 }, .8).fromTo('#bonjour', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .07 }, .87).to({}, { duration: .06 }, .94);
  plante($$('.arrivee .pique'), part(rue, .9));
  // Pousser la porte : le même trajet que le défilement, joué d'une traite. Le moindre geste rend la main
  const trajet = { y: 0 }; let marcheSeule;
  const rendLaMain = () => { marcheSeule?.kill(); marcheSeule = null; rue.classList.remove('pousse'); };
  const avance = (y, duree, fin) => {
    rendLaMain(); rue.classList.add('pousse'); trajet.y = scrollY;
    marcheSeule = gsap.to(trajet, { y, duration: duree, ease: t => t < .2 ? t * t * 3.125 : t > .8 ? 1 - (1 - t) ** 2 * 3.125 : (t - .1) * 1.25, /* pas de marche régulier, départ et arrêt adoucis */ onUpdate: () => scrollTo({ top: trajet.y, behavior: 'instant' }), onComplete: () => { rendLaMain(); fin?.(); } });
  };
  const entre = async clavier => {
    const debut = rue.offsetTop + leve(), fin = rue.offsetTop + rue.offsetHeight - innerHeight, reste = (fin - scrollY) / (fin - debut); if (reste < .1 || marcheSeule) return;
    A.charge(); rue.classList.add('pousse');
    for (let i = 0; i < 15 && !A.pret(); i++) await new Promise(ok => setTimeout(ok, 100)); // 1,5 s au plus, le temps que les photos arrivent
    if (rue.classList.contains('pousse')) avance(fin, 1.6 + 5 * Math.min(1, reste), () => clavier && $('#bonjour').focus({ preventScroll: true }));
  };
  $('#rue .ecran').addEventListener('click', e => { e.preventDefault(); entre(!e.detail); });
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(n => addEventListener(n, rendLaMain, { passive: true }));

  // La vitrine : le défilement fait longer le comptoir. Les photos restent en retrait derrière la vitre, les noms sont peints dessus
  const dist = () => piste.offsetWidth - innerWidth, arrive = new IntersectionObserver(L => L.forEach(e => e.isIntersecting && e.target.classList.add('vu')), { threshold: .35 });
  if (tactile) $$('.rayon .photo,.couche').forEach(e => arrive.observe(e));
  if (!glisse) {
    const regle = () => { vitrine.style.height = innerHeight + dist() * (innerWidth > innerHeight ? .55 : .85) + 'px'; };
    regle(); ScrollTrigger.addEventListener('refreshInit', regle);
    // Au clavier, un rayon hors de l'écran s'amène tout seul
    piste.addEventListener('focusin', e => { const r = e.target.getBoundingClientRect(); if (r.left >= 0 && r.right <= innerWidth) return; const x = r.left - piste.getBoundingClientRect().left - (innerWidth - r.width) / 2; scrollTo({ top: vitrine.offsetTop + gsap.utils.clamp(0, 1, x / dist()) * (vitrine.offsetHeight - innerHeight), behavior: 'instant' }); });
  }
  if (!tactile) {
    const reflet = Object.assign(document.createElement('div'), { className: 'reflet' }); $('.scene-vitrine').append(reflet);
    const cours = { trigger: vitrine, start: 'top top', end: 'bottom bottom', scrub: .35, invalidateOnRefresh: true };
    const penche = gsap.quickTo('#vitrine .pique span', 'rotation', { duration: .5, ease: 'power3' });
    const marche = gsap.to(piste, { x: () => -dist(), ease: 'none', scrollTrigger: { ...cours, onUpdate: s => penche(gsap.utils.clamp(-7, 7, s.getVelocity() / -400)) } });
    ScrollTrigger.addEventListener('scrollEnd', () => penche(0));
    gsap.fromTo(reflet, { x: () => innerWidth }, { x: () => -innerWidth * .5, ease: 'none', scrollTrigger: { ...cours } });
    const passe = t => ({ containerAnimation: marche, trigger: t, start: 'left right', end: 'right left', scrub: true });
    $$('.rayon').forEach(r => {
      $$('.photo', r).forEach(p => {
        gsap.fromTo($('.fond', p), { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: passe(p) });
        if ($('.pique', p)) plante($$('.pique', p), { containerAnimation: marche, trigger: p, start: 'left 62%' });
      });
      $$('.colonne', r).forEach(c => gsap.fromTo($('.photo', c), { clipPath: 'inset(0% 0% 34% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { containerAnimation: marche, trigger: c, start: 'left 96%', end: 'left 45%', scrub: true } }));  // la photo se découvre comme un plateau qu'on tire
      gsap.fromTo($('h3', r), { x: () => innerWidth * .1 }, { x: () => -innerWidth * .06, ease: 'none', scrollTrigger: passe(r) });
    });
  }

  // La mangue : le film se joue une fois, puis le fruit entier revient avec « Rejouer ». Lecture refusée : le fruit reste, le bouton aussi
  const [avant, apres] = $$('#titre-coupe span'), film = $('#coupe video'), rejoue = $('#rejouer');
  const mots = gsap.timeline({ paused: true }).to(avant, { opacity: 0, y: -24, duration: .3 }).fromTo(apres, { y: 24 }, { opacity: 1, y: 0, duration: .45, ease: 'power3.out' }, .2);
  const signe = gsap.timeline({ paused: true }).fromTo('#signature>p', { y: 26 }, { opacity: 1, y: 0, duration: .5, ease: 'power3.out' }).fromTo('#signature .losange', { scale: .85, rotation: 4 }, { opacity: 1, scale: 1, rotation: 0, duration: .5, ease: 'back.out(1.6)' }, .3);
  let fini = false, retour;
  const montre = () => { rejoue.hidden = false; signe.play(); };
  const joue = () => film.play().catch(e => { if (e.name !== 'AbortError') { fini = true; montre(); } });
  film.addEventListener('playing', () => coupe.classList.add('joue'));
  film.addEventListener('timeupdate', () => { if (film.paused) return; if (film.currentTime > 2.45) mots.play(); if (film.currentTime > 4.2) signe.play(); });
  film.addEventListener('ended', () => { fini = true; retour = setTimeout(() => { coupe.classList.remove('joue'); mots.reverse(); montre(); }, 1400); });
  rejoue.addEventListener('click', () => { clearTimeout(retour); mots.pause(0); film.currentTime = 0; joue(); });
  ScrollTrigger.create({ trigger: coupe, start: 'top 250%', once: true, onEnter: () => { $$('picture>*', coupe).forEach(e => { e[e.srcset ? 'srcset' : 'src'] = vue('mangue-debut'); }); film.src = `films/mangue${tel ? '-tel' : ''}.mp4`; film.preload = 'auto'; } });
  const entreCoupe = () => { if (!fini) joue(); };
  ScrollTrigger.create({ trigger: coupe, start: 'top 12%', end: 'bottom 40%', onEnter: entreCoupe, onEnterBack: entreCoupe, onLeave: () => film.pause(), onLeaveBack: () => film.pause() });
  // Les lettres se posent comme une étiquette sur la vitre, une seule fois
  $$('.lot h2, .lot h3, #titre-creations, .trompe h3, .flan h4, #venir h2').forEach(h => { gsap.set(h, { opacity: 0, y: 34, rotation: -2.5, transformOrigin: '0 100%' }); ScrollTrigger.create({ trigger: h, start: 'top 90%', once: true, onEnter: () => gsap.to(h, { opacity: 1, y: 0, rotation: 0, duration: .55, ease: 'back.out(1.6)' }) }); });
  // Les créations : le nom se cale contre la photo, qui avance un peu dans son cadre (au doigt, une seule arrivée, en CSS)
  if (!tactile) $$('.couche').forEach((c, i) => { const lit = { trigger: c, start: 'top bottom', end: 'top 35%', scrub: .35 }; gsap.fromTo($('img', c), { scale: 1.07 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: .35 } }); gsap.fromTo($('h3', c), { x: () => innerWidth * (i % 2 ? .1 : -.1) }, { x: 0, ease: 'power1.out', scrollTrigger: lit }); gsap.fromTo($('ul', c), { x: () => innerWidth * (i % 2 ? -.06 : .06), opacity: 0 }, { x: 0, opacity: 1, ease: 'power1.out', scrollTrigger: { ...lit, end: 'top 45%' } }); });
  // Les films de produits : chargés et joués seulement quand on les voit, l'image fixe reste dessous
  const cine = new IntersectionObserver(L => L.forEach(({ target: v, isIntersecting }) => { if (!isIntersecting) return v.pause(); if (!v.src) { v.src = `films/${v.dataset.film}${tel ? '-tel' : ''}.mp4`; v.addEventListener('playing', () => v.classList.add('joue'), { once: true }); } v.play().catch(() => {}); }), { threshold: .15 });
  $$('video[data-film]').forEach(v => cine.observe(v));
  // Dans un rayon ouvert, chaque produit se pose quand il arrive à l'écran
  const pose = new IntersectionObserver(L => L.forEach(e => e.isIntersecting && e.target.classList.add('vu')), { threshold: .12 }); $$('.plateau figure').forEach(f => pose.observe(f));
  // Le brunch : le mot grandit depuis son pied et la table glisse dessous ; à aucun moment l'un ne touche l'autre
  const matin = { trigger: '#brunch', start: 'top 80%', end: 'top 5%', scrub: .35 };
  if (!tactile) { gsap.fromTo('#titre-brunch span', { scale: .88, transformOrigin: '50% 100%' }, { scale: 1, ease: 'power1.out', scrollTrigger: matin }); gsap.fromTo('.table', { y: () => innerHeight * .12 }, { y: 0, ease: 'power1.out', scrollTrigger: { ...matin } }); }
  // On ressort : le même trajet à l'envers, en plein jour
  lien(sortie).to(D.etat, { q: 0, duration: .8, ease: p => p - Math.sin(p * 6.2832) * .05, onUpdate: D.dessine }, 0).fromTo('#titre-sortie', { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: .12 }, .3).to({}, { duration: .2 });

  // Rotation : on retrouve la même section, au même avancement
  const lieux = $$('main > section'), course = s => Math.max(1, s.matches('.scene,#vitrine') ? s.offsetHeight - innerHeight : s.offsetHeight); let large = innerWidth, place;
  addEventListener('scroll', () => { if (innerWidth !== large) return; const s = lieux.findLast(e => e.offsetTop <= scrollY + 1) || lieux[0]; place = [s, (scrollY - s.offsetTop) / course(s)]; }, { passive: true });
  ScrollTrigger.addEventListener('refresh', () => { if (innerWidth === large) return; large = innerWidth; if (place) scrollTo(0, place[0].offsetTop + place[1] * course(place[0])); });

  const tete = $('header');
  ScrollTrigger.create({ trigger: rue, start: () => `top+=${leve() * .45} top`, end: () => `top+=${leve() + (rue.offsetHeight - innerHeight - leve()) * .93} top`, toggleClass: { targets: tete, className: 'dehors' } }); // devant la boutique, rien d'autre que la boutique
  tete.classList.remove('accueil'); ScrollTrigger.create({ trigger: papier, start: 'top 60px', end: 'bottom 60px', toggleClass: { targets: tete, className: 'accueil' } }); // partout ailleurs, l'en-tête garde son fond sombre
  document.fonts.ready.then(() => { ScrollTrigger.sort(); ScrollTrigger.refresh(); if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView(); });
})();

(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const doux = matchMedia('(prefers-reduced-motion: reduce)').matches, html = document.documentElement;
  const st = statut(...maintenantParis());
  $$('[data-statut]').forEach(e => { e.textContent = st.texte; e.classList.toggle('ferme', !st.ouvert); });

  addEventListener('load', () => $$('.drap img, .mur-peint, .volet img').forEach(e => { e.loading = 'eager'; }));

  const usure = new Image(); usure.onload = () => html.classList.add('usure'); usure.src = 'images/usure.webp';
  const bandes = () => $$('.defile').forEach(d => d.scrollWidth > d.clientWidth + 1 ? d.tabIndex = 0 : d.removeAttribute('tabindex')); bandes(); addEventListener('resize', bandes);

  // ---- panier : en memoire seulement
  const panier = new Map(), plein = $('.lignes'), vide = $('.vide'), sms = $('#sms'), copier = $('#copier'), souris = matchMedia('(hover: hover) and (pointer: fine)').matches; let liste = '';
  function peindre(focus) {
    const total = [...panier.values()].reduce((s, x) => s + x.n, 0);
    $$('[data-compte]').forEach(e => { e.textContent = total; });
    $$('.plus').forEach(b => { const n = panier.get(b.dataset.id)?.n || 0; b.disabled = false; b.classList.toggle('mis', n > 0); $('.croix', b).textContent = n || '+'; b.setAttribute('aria-label', `Ajouter au panier : ${b.dataset.nom}, ${b.dataset.prix}${n ? `, déjà ${n}` : ''}`); });
    const photos = [...panier.keys()].filter(id => $(`[data-plat="${id}"]`)).slice(-3);
    $$('.dedans').forEach(d => d.replaceChildren(...photos.map(id => { const im = new Image(); im.src = `images/plats/${id}-560.webp`; im.alt = ''; return im; })));
    vide.hidden = total > 0; copier.hidden = !total || !souris; copier.textContent = 'Copier la liste'; plein.hidden = sms.hidden = $('#vider').hidden = !total;
    $('#panier h2').textContent = total ? 'Votre panier est arrivé' : 'Votre panier est vide';
    plein.replaceChildren(...[...panier].map(([id, x]) => {
      const li = document.createElement('li'), nom = document.createElement('strong'), q = document.createElement('span'), prix = document.createElement('span');
      nom.textContent = x.nom; prix.className = 'prix'; prix.textContent = x.prix; q.className = 'qte';
      const b = (t, lab, d) => { const e = document.createElement('button'); e.type = 'button'; e.textContent = t; e.dataset.cle = id + d; e.setAttribute('aria-label', `${lab} : ${x.nom}`); e.onclick = () => { x.n += d; if (!x.n) panier.delete(id); peindre(id + d); }; return e; };
      const n = document.createElement('output'); n.textContent = x.n;
      q.append(b('−', 'En retirer un', -1), n, b('+', 'En ajouter un', 1)); li.append(nom, prix, q); return li;
    }));
    if (focus) ($(`[data-cle="${focus}"]`) || $('#panier .rouge')).focus();
    liste = 'Bonjour, je voudrais commander : ' + [...panier.values()].map(x => `${x.n} ${x.nom}`).join(', ') + '. À quelle heure puis-je passer ?'; sms.href = 'sms:+33699023512?&body=' + encodeURIComponent(liste);
  }
  function ajouter(b, clavier) {
    const { id, nom, prix } = b.dataset, x = panier.get(id) || { nom, prix, n: 0 }; x.n++; panier.set(id, x); peindre();
    if (doux || clavier) return;
    const cible = [$('.nacelle'), $('.b-panier img')].find(e => e.offsetWidth), src = $(`[data-plat="${id}"]`), photo = src && src.parentElement.querySelector('.vue img');
    if (!cible) return;
    const a = b.getBoundingClientRect(), c = cible.getBoundingClientRect(), v = document.createElement(photo ? 'img' : 'span');
    if (photo) { v.src = photo.currentSrc || photo.src; v.alt = ''; } else v.style.background = 'var(--soleil)';
    v.className = 'vole'; (b.closest('dialog') || document.body).append(v);
    const x0 = a.x + a.width / 2 - 37, y0 = a.y - 20, x1 = c.x + c.width / 2 - 37, y1 = c.y + 8;
    v.animate([{ transform: `translate(${x0}px,${y0}px) scale(.8)` }, { transform: `translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 70}px) scale(1)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(.45)`, opacity: .9 }], { duration: 560, easing: 'cubic-bezier(.5,0,.3,1)' }).finished.finally(() => {
      v.remove(); cible.animate([{ transform: 'none' }, { transform: 'translateY(9px) rotate(-3deg)' }, { transform: 'translateY(-3px) rotate(2deg)' }, { transform: 'none' }], { duration: 480, easing: 'ease-out' });
    });
  }
  $$('.plus').forEach(b => b.addEventListener('click', e => ajouter(b, !e.detail)));
  copier.onclick = () => navigator.clipboard.writeText(liste).then(() => { copier.textContent = 'Liste copiée'; }, () => { copier.textContent = 'Copie refusée par le navigateur'; });
  $('#vider').onclick = () => { panier.clear(); peindre(); $('#panier .rouge').focus(); }; peindre();

  // ---- une fenetre en grand
  const fiche = $('.fiche'), baies = $$('[data-plat]'); let i = 0;
  function montrer(k) {
    i = (k + baies.length) % baies.length; const b = baies[i], p = $(`.plus[data-id="${b.dataset.plat}"]`), im = $('.f-arche img');
    im.style.background = `url(images/plats/${b.dataset.plat}-560.webp) 50%/cover`; im.src = `images/plats/${b.dataset.plat}-1100.webp`; im.alt = b.parentElement.querySelector('.vue img').alt;
    $('#f-nom').textContent = p.dataset.nom; $('.fiche .nom').textContent = b.dataset.ar; $('.f-desc').textContent = b.dataset.desc; $('.fiche .prix').textContent = p.dataset.prix; Object.assign($('.f-ajout').dataset, p.dataset);
  }
  baies.forEach((b, k) => b.addEventListener('click', e => { montrer(k); fiche.classList.toggle('sec', !e.detail); fiche.showModal(); }));
  $('.f-prec').onclick = () => montrer(i - 1); $('.f-suiv').onclick = () => montrer(i + 1); $('.f-fermer').onclick = () => fiche.close();
  fiche.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') montrer(i - 1); if (e.key === 'ArrowRight') montrer(i + 1); });
  fiche.addEventListener('click', e => { if (e.target === fiche) fiche.close(); });
  $('.f-ajout').addEventListener('click', e => { ajouter(e.currentTarget, !e.detail); e.currentTarget.textContent = 'C’est dans le panier'; setTimeout(() => { $('.f-ajout').textContent = 'Mettre dans le panier'; }, 1200); });
  fiche.addEventListener('close', () => baies[i].focus({ preventScroll: true }));

  // ---- choix d'etage au telephone
  const be = $('.b-etage'), ce = $('.choix-etage'), plier = o => { ce.hidden = !o; be.setAttribute('aria-expanded', o); };
  be.onclick = () => plier(ce.hidden); ce.addEventListener('click', e => { if (e.target.closest('a')) plier(false); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !ce.hidden) { plier(false); be.focus(); } }); document.addEventListener('pointerdown', e => { if (!ce.hidden && !e.target.closest('.barre, .choix-etage')) plier(false); });

  // ---- ou est-on dans l'immeuble : ciel, ascenseur, volets
  const etages = $$('.etage'), immeuble = $('.immeuble'), ciels = $$('.ciel i');
  const obs = new IntersectionObserver(l => l.forEach(e => { if (!e.isIntersecting) return; const { n, h } = e.target.dataset;
    $$('.ascenseur a, .choix-etage a').forEach(a => a.dataset.n === n ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); if (n) $('[data-etage]').textContent = $(`.choix-etage [data-n="${n}"]`).textContent;
    const rang = ciels.findIndex(c => c.dataset.c === (h === 'rue' ? 'nuit' : h)); ciels.forEach((c, k) => c.classList.toggle('la', k <= rang)); }), { rootMargin: '-50% 0px -50% 0px' });
  etages.forEach(e => obs.observe(e));
  new IntersectionObserver(([e]) => html.classList.toggle('immeuble-la', e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: '0px 0px -45% 0px' }).observe(immeuble);
  if (doux || !window.gsap) return;
  gsap.registerPlugin(ScrollTrigger);
  const vo = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('ferme-volets'); vo.unobserve(e.target); } }), { rootMargin: '0px 0px -38% 0px' });
  $$('.defile').forEach(d => { if (d.getBoundingClientRect().top > innerHeight * .6) { d.classList.add('ferme-volets'); vo.observe(d); } });

  // ---- l'ouverture est un film a 60 images par seconde ; le survol, des images liees au defilement, fondues deux a deux
  const vol = $('.vol'), toile = $('canvas', vol), ctx = toile.getContext('2d'), DERNIERE = { large: 120, haut: 72 };
  const sens = () => innerWidth <= innerHeight ? 'haut' : 'large';
  let format = sens(), charge = '', fichiers = [], images = [], cadre = 0, voulu = 0, bouge = 0, peint = -1, film = null, trajet = { progress: 0 };
  const adresse = nom => `images/vol/${format}${nom}`;
  // decodees a l'avance hors du fil principal, seulement autour de l'image affichee : toutes ensemble satureraient un telephone
  function preparer(k) {
    if (!fichiers[k] || images[k] !== undefined) return; const f = format; images[k] = null;
    createImageBitmap(fichiers[k]).then(im => { if (f !== format || images[k] !== null) return im.close(); images[k] = im; if (Math.abs(k - cadre) < 2) peint = -1; }).catch(() => {});
  }
  function charger() {
    const f = sens(); if (f === charge) return; images.forEach(im => im && im.close()); format = charge = f; fichiers = []; images = []; peint = -1; suivre(trajet);
    const une = k => fetch(adresse(`/${String(k).padStart(3, '0')}.webp`), { priority: k ? 'low' : 'high' }).then(r => r.ok ? r.blob() : null).then(b => { if (format === f && b) { fichiers[k] = b; if (!k) preparer(0); } }).catch(() => {});
    const suite = [0]; for (const p of [8, 4, 2, 1]) for (let k = p; k <= DERNIERE[f]; k += p) if (!suite.includes(k)) suite.push(k);
    const file = async () => { while (suite.length && format === f) await une(suite.shift()); };
    for (let q = 0; q < 4; q++) file();
  }
  function taille() { const r = Math.min(devicePixelRatio || 1, 1280 / Math.max(vol.clientWidth, vol.clientHeight)); toile.width = vol.clientWidth * r; toile.height = vol.clientHeight * r; peint = -1; }   // pas plus fin que les images
  function poser(im, a) { const W = toile.width, H = toile.height, k = Math.max(W / im.width, H / im.height); ctx.globalAlpha = a; ctx.drawImage(im, (W - im.width * k) / 2, (H - im.height * k) / 2, im.width * k, im.height * k); }
  function dessiner() {
    const cible = film ? 0 : performance.now() - bouge > 110 ? Math.round(voulu) : voulu;   // a l'arret, une image entiere : pas de fondu
    cadre += (cible - cadre) * .16; if (Math.abs(cible - cadre) < .01) cadre = cible;
    const c = Math.round(cadre), fin = DERNIERE[format];
    for (let d = 0; d <= 10; d++) { preparer(c + d); preparer(c - d); }
    images.forEach((im, k) => { if (im && k && Math.abs(k - c) > 16) { im.close(); delete images[k]; } });
    if (Math.abs(cadre - peint) < .004) return;
    let a = Math.floor(cadre), b = a + 1; while (a > 0 && !images[a]) a--; while (b <= fin && !images[b]) b++;
    if (!a && cadre > 16) a = b;   // rien de proche n'est pret : attendre plutot que montrer la fenetre
    if (!images[a]) return; poser(images[a], 1); if (images[b] && cadre > a && b > a) poser(images[b], (cadre - a) / (b - a)); peint = cadre; vol.classList.add('peint');
  }
  function suivre(s) { trajet = s; bouge = performance.now(); voulu = s.progress * DERNIERE[format]; vol.classList.toggle('fini', s.progress === 1); }
  function ouvrir() {
    film = document.createElement('video'); film.muted = film.playsInline = true; film.preload = 'auto'; film.poster = adresse('-fermee.webp'); film.src = adresse('-ouverture.mp4');
    let clos = false; const finir = () => { if (!film) return; clos = true; charger(); if (!vol.classList.contains('peint')) return void setTimeout(finir, 60); film.remove(); film = null; html.classList.remove('ouvre'); };
    const lancer = () => { if (clos) return; clearTimeout(garde); film.play().catch(finir); };
    const garde = setTimeout(finir, 5000);   // reseau lent ou lecture refusee : la fenetre est simplement ouverte
    film.addEventListener('canplaythrough', () => setTimeout(lancer, 250), { once: true }); film.addEventListener('ended', finir); film.addEventListener('error', finir); vol.append(film);
  }
  taille(); if (scrollY < 40 && !location.hash) ouvrir(); else { html.classList.remove('ouvre'); charger(); }
  addEventListener('resize', () => { taille(); charger(); }); gsap.ticker.add(dessiner);
  ScrollTrigger.create({ trigger: '.fenetre', start: 'top top', endTrigger: '.toit', end: 'top top', onUpdate: s => { suivre(s); }, onRefresh: suivre });
  gsap.to('.accueil', { autoAlpha: 0, y: -50, ease: 'none', scrollTrigger: { trigger: '.fenetre', start: 'top top', end: () => '+=' + innerHeight * .55, scrub: true } });
  $$('.escale .plaque').forEach(p => gsap.from(p, { rotation: -5, y: 40, autoAlpha: 0, duration: .5, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 82%' } }));

  // ---- le linge balance avec la vitesse du defilement
  const draps = $$('.drap').map((d, k) => gsap.quickTo(d, 'skewX', { duration: .5 + k * .06, ease: 'power2.out' }));
  let repos; ScrollTrigger.create({ trigger: '.toit', start: 'top bottom', end: 'bottom top', onUpdate: s => { const v = gsap.utils.clamp(-7, 7, s.getVelocity() / 260); draps.forEach((d, k) => d(v * (1 - k * .12))); clearTimeout(repos); repos = setTimeout(() => draps.forEach(d => d(0)), 90); } });

  // ---- entrees des titres et descente du panier
  $$('.titre .large, .suite h3, .toit .large').forEach(t => gsap.from(t.matches('h3') ? t : t.children, { y: 26, opacity: 0, duration: .55, stagger: .07, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: t, start: 'top 84%' } }));
  $$('.scene .liste li').forEach((l, k) => gsap.from(l, { x: 22, opacity: 0, duration: .45, delay: k * .05, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.scene', start: 'top 55%' } }));
  gsap.fromTo('.treuil', { y: () => innerHeight * .16 }, { y: () => innerHeight * .74, ease: 'none', scrollTrigger: { trigger: '.immeuble', start: 'top 55%', endTrigger: '.trottoir', end: 'top 70%', scrub: .4, invalidateOnRefresh: true } });
  gsap.fromTo('.treuil > *', { autoAlpha: 1 }, { autoAlpha: 0, ease: 'none', scrollTrigger: { trigger: '.trottoir', start: 'top 75%', end: 'top 45%', scrub: true } });
  gsap.from('.gros-panier', { y: -190, ease: 'none', scrollTrigger: { trigger: '.commande', start: 'top 95%', end: 'top 45%', scrub: .4 } });
  document.fonts.ready.then(() => ScrollTrigger.refresh());
})();

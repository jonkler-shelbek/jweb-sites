// La page reste lisible sans ce fichier : appel, horaires, adresse et questions sont dans le HTML.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calme = Petales.calme;
const el = (tag, props = {}, ...enfants) => { const e = Object.assign(document.createElement(tag), props); e.append(...enfants); return e; };
const lire = () => { try { return JSON.parse(localStorage.getItem(Dates.CLE)); } catch { return null; } };

/* Ouvert ou fermé, à l'heure de Paris */
function etat() {
  const p = new Date(new Date().toLocaleString('en-US', { timeZone: 'Europe/Paris' }));
  const h = p.getHours() * 60 + p.getMinutes(), fin = p.getDay() === 0 ? 19 * 60 : 20 * 60 + 30, ouvert = h >= 9 * 60 && h < fin;
  $('[data-etat]').textContent = ouvert ? `Ouvert jusqu'à ${fin === 1140 ? '19 h' : '20 h 30'}` : `Ouvre ${h < 9 * 60 ? 'à' : 'demain à'} 9 h`;
}
etat(); setInterval(etat, 60000);

/* Le langage des fleurs : une phrase, une fleur, une couleur */
const TONS = {
  rose: ['rose', 'Rose cent-feuilles', "La rose cent-feuilles, celle des peintres. Elle dit l'amour sans détour."],
  dahlia: ['dahlia', 'Dahlia', 'Le dahlia dit la reconnaissance. Pour une maîtresse, une voisine, une infirmière.'],
  pensees: ['pensee', 'Pensées', 'Son nom suffit. Un petit bouquet de pensées, et tout est dit.'],
  iris: ['iris', 'Iris', "L'iris porte les messages. Une naissance, un diplôme, un oui."],
  pavot: ['pavot', 'Pavot', "Le pavot console. Pour ceux qui traversent un moment difficile."],
};
const langage = $('.langage'), figure = $('.langage figure');
$$('.phrases button').forEach(b => b.onclick = () => {
  const [f, nom, sens] = TONS[b.dataset.ton];
  if (langage.dataset.ton === b.dataset.ton) return;
  $$('.phrases button').forEach(x => x.setAttribute('aria-pressed', x === b));
  langage.dataset.ton = b.dataset.ton; $('.sens').textContent = sens;
  const vieille = $(':scope > img:last-of-type', figure), neuve = el('img', { src: `fleurs/${f}.webp`, alt: `${nom}, gravure de Redouté`, className: 'pousse' });
  $$('.fane', figure).forEach(x => x.remove());
  vieille.classList.add('fane'); vieille.alt = ''; setTimeout(() => vieille.remove(), 700);
  figure.insertBefore(neuve, $('.papillon', figure));
});

/* Le jardin */
const QUI = [
  ['maman', 'Maman', 'pivoine', 'votre maman', 'meres'], ['amour', 'Mon amour', 'rose', 'votre amour', 'valentin'],
  ['grandmere', 'Ma grand-mère', 'camelia', 'votre grand-mère', 'grandsmeres'], ['papa', 'Papa', 'iris-bleu', 'votre papa', 'peres'],
  ['amie', 'Une amie', 'tulipe', 'votre amie'], ['moi', 'Moi', 'narcisses', 'votre anniversaire'],
];
const FLEUR_FETE = { valentin: 'rose-mousseuse', grandsmeres: 'pensee', muguet: 'campanule', meres: 'pivoine-blanche', peres: 'gentiane', toussaint: 'oeillet-dinde', noel: 'amaryllis' };
const LES = { valentin: 'la Saint-Valentin', grandsmeres: 'la fête des grands-mères', muguet: 'le 1er mai', meres: 'la fête des mères', peres: 'la fête des pères', toussaint: 'la Toussaint', noel: 'Noël' };
const RAISONS = ['Offrir', 'Ma maison', 'Une grande occasion', 'Une tombe à fleurir', 'Mon jardin'];
const MOIS = [...Array(12)].map((_, i) => new Date(2028, i).toLocaleDateString('fr-FR', { month: 'long' }));
const f = $('#f'), pas = $$('[data-pas]'), parterre = $('#parterre'), jours = $('#jours');
const vignette = n => el('img', { src: `fleurs/${n}.webp`, alt: '', loading: 'lazy' });
const puce = (type, name, value, texte, fleur) => el('label', {}, el('input', { type, name, value }), el('span', {}, ...(fleur ? [vignette(fleur)] : []), texte));

QUI.forEach(([id, nom, fl]) => $('#qui').append(puce('checkbox', 'qui', id, nom, fl)));
Dates.FETES.forEach(x => $('#fetes').append(puce('checkbox', 'fete', x.id, x.nom, FLEUR_FETE[x.id])));
RAISONS.forEach(r => $('#raison').append(puce('radio', 'raison', r, r)));

function champJour(id, nom, phrase, fleur, v = {}) {
  const j = el('input', { type: 'number', min: 1, max: 31, placeholder: 'jour', inputMode: 'numeric', ariaLabel: `Jour, ${nom}`, value: v.j || '' });
  const m = el('select', { ariaLabel: `Mois, ${nom}` }, el('option', { value: '', textContent: 'mois' }), ...MOIS.map((t, i) => el('option', { value: i + 1, textContent: t })));
  m.value = v.m || '';
  const l = el('div', { className: 'jour' }, vignette(fleur), el('span', { textContent: nom }), j, m);
  Object.assign(l.dataset, { id, phrase, fleur, nom }); return l;
}
// une ligne par personne choisie ; les dates déjà tapées restent
function lignes() {
  const veut = QUI.filter(q => $(`[value=${q[0]}]`, $('#qui')).checked).map(([id, nom, fl, ph]) => [id, id === 'moi' ? 'Mon anniversaire' : `Anniversaire : ${nom.replace(/^M/, 'm').replace(/^P/, 'p').replace(/^U/, 'u')}`, ph, fl]);
  const autre = f.autre.value.trim(); if (autre) veut.push(['autre', autre, autre, 'dahlia']);
  veut.push(['couple', 'Une date à vous deux, un mariage', 'notre date', 'rosier']);
  const deja = Object.fromEntries($$('.jour', jours).map(l => [l.dataset.id, { j: $('input', l).value, m: $('select', l).value }]));
  jours.replaceChildren(...veut.map(([id, nom, ph, fl]) => champJour(id, nom, ph, fl, deja[id] || memoire[id])));
}
const lue = l => ({ id: l.dataset.id, nom: l.dataset.nom, qui: l.dataset.phrase, fleur: l.dataset.fleur, j: +$('input', l).value, m: +$('select', l).value });
const saisie = () => ({
  prenom: f.prenom.value.trim(), email: f.email.value.trim(), raison: (new FormData(f).get('raison')) || '',
  personnes: $$('[name=qui]:checked', f).map(c => c.value), autre: f.autre.value.trim(),
  fetes: $$('[name=fete]:checked', f).map(c => c.value),
  dates: $$('.jour', jours).map(lue).filter(d => Dates.valide(d.j, d.m)),
});
const court = d => d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });
const evenements = s => [
  ...s.dates.map(d => ({ d: Dates.perso(d.j, d.m), quoi: d.qui === 'notre date' ? 'votre date à deux' : Dates.nomme(d.qui), fleur: d.fleur })),
  ...s.fetes.map(id => ({ d: Dates.fete(id), quoi: LES[id], fleur: FLEUR_FETE[id] })),
].sort((a, b) => a.d - b.d);

/* Chaque réponse plante une fleur ; celles déjà là ne bougent pas */
function plante() {
  const s = saisie(), date = id => { const d = s.dates.find(x => x.id === id); return d ? court(Dates.perso(d.j, d.m)) : ''; };
  const veut = [
    ...QUI.filter(q => s.personnes.includes(q[0])).map(([id, nom, fl]) => ['q-' + id, fl, nom, date(id)]),
    ...(s.autre ? [['q-autre', 'dahlia', s.autre, date('autre')]] : []),
    ...(date('couple') ? [['q-couple', 'rosier', 'Nous deux', date('couple')]] : []),
    ...s.fetes.map(id => ['f-' + id, FLEUR_FETE[id], Dates.FETES.find(x => x.id === id).nom, court(Dates.fete(id))]),
  ];
  const la = Object.fromEntries($$('li', parterre).map(li => [li.dataset.cle, li]));
  for (const cle in la) if (!veut.some(v => v[0] === cle)) la[cle].remove();
  veut.forEach(([cle, fl, nom, quand], i) => {
    let li = la[cle];
    if (!li) {
      li = el('li', {}, el('img', { src: `fleurs/${fl}.webp`, alt: '' }), el('span', {}, el('b', { textContent: nom }), el('small')));
      li.dataset.cle = cle; li.style.setProperty('--t', [1, .84, .93, .78, .97, .88][i % 6]); li.style.setProperty('--s', `${5 + i % 4}s`);
      parterre.append(li);
    }
    $('b', li).textContent = nom; $('small', li).textContent = quand;
  });
  parterre.style.setProperty('--n', Math.max(veut.length, 4)); parterre.classList.toggle('vide', !veut.length);
}

let ici = 0; const memoire = {};
function montre(n, focus = true) {
  ici = n; if (n === 1) lignes();
  if (n === 2) QUI.forEach(q => { if (q[4] && $(`[value=${q[0]}]`, $('#qui')).checked && !touchees.has(q[4])) $(`[name=fete][value=${q[4]}]`).checked = true; });
  pas.forEach((p, i) => p.hidden = i !== n);
  $('#retour').hidden = n === 0; $('#suite').textContent = n === pas.length - 1 ? 'Planter mon jardin' : 'Continuer';
  $('#ou').textContent = `Question ${n + 1} sur ${pas.length}`; $('.erreur').textContent = ''; plante();
  if (focus) $('legend', pas[n]).focus({ preventScroll: true });
}
const touchees = new Set(); // une fête décochée à la main n'est pas recochée
f.addEventListener('input', e => { if (e.target.name === 'fete') touchees.add(e.target.value); $('.erreur').textContent = ''; plante(); });
$('#retour').onclick = () => montre(ici - 1);

function bloque(s) {
  if (ici === 1 && $$('.jour', jours).some(l => { const d = lue(l); return (d.j || d.m) && !Dates.valide(d.j, d.m); })) return 'Cette date est incomplète ou impossible : donnez le jour et le mois.';
  if (ici < pas.length - 1) return '';
  return !s.fetes.length && !s.dates.length ? 'Donnez au moins une date ou une fête, sinon nous ne saurons pas quand vous écrire.'
    : !s.prenom ? 'Indiquez votre prénom.' : !f.email.value || !f.email.checkValidity() ? "Vérifiez l'adresse de courriel."
    : !f.accord.checked ? 'Cochez la case pour accepter les rappels.' : '';
}
$('#suite').disabled = false; // sans script, rien ne part dans l'adresse de la page
f.addEventListener('submit', ev => {
  ev.preventDefault();
  const s = saisie(), e = bloque(s); $('.erreur').textContent = e; if (e) return;
  if (ici < pas.length - 1) return montre(ici + 1);
  try { localStorage.setItem(Dates.CLE, JSON.stringify(s)); } catch { $('.erreur').textContent = "Ce navigateur refuse d'enregistrer. Appelez la boutique."; return; }
  fini(s, true);
});
function fini(s, fete) {
  const ev = evenements(s), e = ev.find(x => Dates.dans(x.d) >= 7) || ev[0], tard = Dates.dans(e.d) < 7, grand = t => t.replace(/^./, c => c.toUpperCase());
  f.hidden = $('#t-jardin').hidden = true; $('#fini').hidden = false; $('.lettre img').src = `fleurs/${e.fleur}.webp`; $('.chapo').hidden = true;
  $('#fini h3').textContent = `Votre jardin est planté, ${s.prenom}.`;
  $('.quand').textContent = tard ? "C'est pour cette semaine" : `Vous recevrez ceci le ${Dates.ecrit(Dates.plus(e.d, -7))}`;
  $('.lettre h4').textContent = `${tard ? 'Bientôt' : 'Dans une semaine'}, ${e.quoi}`;
  $('.corps').textContent = `Bonjour ${s.prenom},\n\n${grand(Dates.ecrit(e.d))}, c'est ${e.quoi}. Répondez à ce message ou passez nous voir en sortant du train : votre bouquet vous attendra.\n\nAux Fleurs de la Gare`;
  if (fete) { $('#fini h3').focus({ preventScroll: true }); const r = parterre.getBoundingClientRect(); document.body.append($('#petales')); Petales.force(1); setTimeout(() => $('#petales').parentNode === document.body && Petales.force(0), 9000); Petales.bouffee(r.left + r.width / 2, Math.min(r.top + 80, innerHeight - 80), 60); parterre.classList.remove('fete'); void parterre.offsetWidth; parterre.classList.add('fete'); }
}
$('#modifier').onclick = () => { $('#fini').hidden = true; f.hidden = $('#t-jardin').hidden = false; $('.chapo').hidden = false; montre(0); };
$('#effacer').onclick = () => { try { localStorage.removeItem(Dates.CLE); } catch {} location.reload(); };

/* Au retour, le site se souvient */
const garde = lire();
if (garde?.personnes) {
  garde.personnes.forEach(id => { const c = $(`[name=qui][value=${id}]`); if (c) c.checked = true; });
  garde.fetes.forEach(id => { touchees.add(id); $(`[name=fete][value=${id}]`).checked = true; });
  garde.dates.forEach(d => memoire[d.id] = d); f.autre.value = garde.autre; f.prenom.value = garde.prenom; f.email.value = garde.email;
  $$('[name=raison]').forEach(r => r.checked = r.value === garde.raison);
  lignes(); montre(0, false); fini(garde);
  const e = evenements(garde)[0], n = Dates.dans(e.d);
  $('[data-bonjour]').textContent = `Bonjour ${garde.prenom}. ${n ? `Dans ${n} jour${n > 1 ? 's' : ''}` : "Aujourd'hui"}, c'est ${e.quoi}.`;
  $('.titre .bouton').textContent = 'Voir mon jardin';
} else montre(0, false);

/* Les arches : les jours restants, et un geste pour l'ajouter au jardin */
$$('.arches [data-fete]').map(a => [Dates.dans(Dates.fete(a.dataset.fete)), a]).sort((x, y) => x[0] - y[0]).forEach(([n, a]) => {
  $('.dans', a).textContent = n ? `dans ${n} jour${n > 1 ? 's' : ''}` : "aujourd'hui"; a.parentNode.append(a);
  a.onclick = () => { const c = $(`[name=fete][value=${a.dataset.fete}]`); touchees.add(c.value); c.checked = true; if (f.hidden) $('#modifier').click(); plante(); $('#jardin').scrollIntoView(); };
});

/* La vidéo du train ne se charge qu'en approchant, joue une fois, et se rejoue à la demande */
const train = $('#train'), rejouer = $('#rejouer'); rejouer.hidden = false;
const libelle = () => rejouer.textContent = train.ended ? 'Rejouer' : train.paused ? 'Ouvrir les portes' : 'Pause';
for (const e of ['play', 'pause', 'ended']) train.addEventListener(e, libelle);
rejouer.onclick = () => train.paused ? train.play() : train.pause();
if (calme) train.poster = 'images/train-fleurs.webp';
else new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { train.play().catch(() => {}); o.disconnect(); } }, { threshold: .45 }).observe(train);

/* Barre d'appel du téléphone, et pétales absents pendant qu'on lit ou qu'on écrit */
const vus = new Set(), bas = $('.appel-bas');
const oeil = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? vus.add(e.target) : vus.delete(e.target)); bas.classList.toggle('cache', vus.size > 0); });
[$('.entree'), $('.planter'), $('.adresse')].forEach(x => oeil.observe(x));
new IntersectionObserver(es => { const dedans = es[0].isIntersecting; if (dedans) $('.titre').before($('#petales')); Petales.force(dedans ? 1 : 0); }, { rootMargin: '-25% 0px' }).observe($('.entree'));

/* L'entrée : on avance dans les fleurs, elles s'écartent */
if (window.gsap && window.ScrollTrigger && !calme) {
  gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add('avance');
  const fleurs = $$('.couronne > div'), souffle = $('.souffle');
  gsap.from(fleurs, { scale: .7, autoAlpha: 0, duration: 1.4, ease: 'power3.out', stagger: { each: .05, from: 'random' } });
  gsap.from('.titre > *', { y: 18, autoAlpha: 0, duration: 1.1, ease: 'power3.out', stagger: .1, delay: .35 });
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.entree', start: 'top top', end: 'bottom bottom', scrub: .6 } });
  fleurs.forEach(d => {
    const z = +d.dataset.z, x = parseFloat(d.style.getPropertyValue('--x')) - 50, y = parseFloat(d.style.getPropertyValue('--y')) - 50, n = Math.hypot(x, y) || 1;
    tl.to($('b', d), { x: () => x / n * innerWidth * (.45 + z * .3), y: () => y / n * innerHeight * (.55 + z * .35), scale: 1.35 + z * .4, duration: 5.5, ease: 'power1.in' }, z === 2 ? 0 : z === 1 ? .5 : 1);
  });
  tl.to('.titre, .bleu', { scale: 1.18, autoAlpha: 0, duration: 2 }, .6)
    .to('.scene', { backgroundColor: '#cfe0f7', duration: 4 }, 2)
    .fromTo(souffle, { autoAlpha: 0, scale: .72 }, { autoAlpha: 1, scale: 1, duration: 4 }, 2.4)
    .to({}, { duration: 3 });
  // respirer : 4 s pour inspirer, 6 s pour souffler
  const r = gsap.timeline({ repeat: -1, paused: true })
    .to('.souffle img', { scale: 1.07, duration: 4, ease: 'sine.inOut' }, 0).fromTo('.inspirez', { opacity: .25 }, { opacity: 1, duration: 1.2 }, 0).to('.inspirez', { opacity: .25, duration: 1.2 }, 3.6)
    .fromTo('.soufflez', { opacity: .25 }, { opacity: 1, duration: 1.2 }, 4).to('.souffle img', { scale: 1, duration: 6, ease: 'sine.inOut' }, 4)
    .call(() => Petales.bouffee(innerWidth / 2, innerHeight * .4, 9), null, 4.6).to('.soufflez', { opacity: .25, duration: 1.2 }, 8.8);
  ScrollTrigger.create({ trigger: '.entree', start: 'top+=60% top', end: 'bottom top', onToggle: s => s.isActive ? r.play() : r.pause() });
  // les fleurs suivent doucement le regard
  const plans = [0, 1, 2].map(z => ['x', 'y'].map(a => gsap.quickTo(`.couronne > [data-z="${z}"]`, a, { duration: 1.6, ease: 'power2.out' })));
  if (matchMedia('(pointer: fine)').matches) addEventListener('pointermove', e => { if (scrollY < innerHeight) plans.forEach(([qx, qy], z) => { qx((.5 - e.clientX / innerWidth) * (10 + z * 16)); qy((.5 - e.clientY / innerHeight) * (8 + z * 12)); }); }, { passive: true });
  gsap.fromTo('.boutique > img', { scale: 1.18 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.boutique', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  gsap.from('.arches button', { y: 70, autoAlpha: 0, duration: .9, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: '.arches', start: 'top 82%', once: true } });
  gsap.from('.dehors li', { y: 24, autoAlpha: 0, duration: .7, ease: 'power3.out', stagger: .06, scrollTrigger: { trigger: '.dehors ul', start: 'top 80%', once: true } });
  gsap.from('.haie img', { yPercent: 45, duration: 1.4, ease: 'power3.out', stagger: .06, scrollTrigger: { trigger: 'footer', start: 'top 75%', once: true } });
}

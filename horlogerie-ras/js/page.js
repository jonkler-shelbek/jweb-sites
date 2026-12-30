/* Horlogerie Ras : récit de la montre, galerie, chevalière, phrase, horaires. Rien n'est envoyé ni conservé. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var racine = document.documentElement, a = function (c) { return racine.classList.contains(c); }, borne = function (v, m, M) { return Math.max(m, Math.min(M, v)); };
  var NB = '\u00a0', police = document.fonts ? Promise.all([document.fonts.load('40px "Pinyon Script"'), document.fonts.load('40px "Marcellus"')]) : Promise.resolve();
  gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true });

  // images décodées à l'avance, l'une après l'autre : rien à décoder quand elles entrent à l'écran
  function decoder(I) { I.reduce(function (p, i) { return p.then(function () { i.loading = 'eager'; return i.decode ? i.decode().catch(function () {}) : 0; }); }, Promise.resolve()); }
  function boucle(el, dessine) { // n'anime que ce qui est à l'écran
    var id = 0, vu = false, t0 = 0;
    function tour(t) { id = requestAnimationFrame(tour); var ms = t - t0; t0 = t; dessine(Math.min(ms, 60) / 1000, t / 1000, ms); }
    function maj() { var on = vu && !document.hidden; if (on && !id) { t0 = performance.now(); id = requestAnimationFrame(tour); } else if (!on && id) { cancelAnimationFrame(id); id = 0; } }
    new IntersectionObserver(function (e) { vu = e[e.length - 1].isIntersecting; maj(); }).observe(el); document.addEventListener('visibilitychange', maj);
  }

  /* ---------- 1. la montre ---------- */
  var montre = null;
  function recit() {
    var recitEl = $('#montre'), tourner = gsap.quickSetter('.rosace', 'rotation', 'deg'), scene = $('.scene'), actes = $$('.acte'), etiq = $$('.etiquettes span'), boite = $('.etiquettes'), cible = 0;
    function acte(p) { if (!montre && p > .02) scene.classList.add('attend'); tourner(p * 90); actes.forEach(function (e) { var d = +e.dataset.de, f = +e.dataset.a; e.classList.toggle('actif', p >= d && p < f); e.classList.toggle('passe', p >= f); }); }
    ScrollTrigger.create({ trigger: recitEl, start: 'top top', end: 'bottom bottom', onUpdate: function (s) { cible = s.progress; acte(cible); if (montre) montre.aller(cible); }, onRefresh: function (s) { cible = s.progress; acte(cible); if (montre) montre.aller(cible); } });
    // une commande atteinte au clavier dans un acte caché amène cet acte à l'écran
    actes.forEach(function (e) { e.addEventListener('focusin', function () { if (e.classList.contains('actif')) return; var p = Math.max(0, +e.dataset.de) + .03; scrollTo(0, recitEl.offsetTop + p * (recitEl.offsetHeight - innerHeight)); acte(p); }); });
    // « Voir l'intérieur » déroule le récit jusqu'aux pièces écartées ; le moindre geste rend la main
    var voir = $('#voir'), attente = 0, film = null, G = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    function fin() { clearTimeout(attente); attente = 0; if (film) film.kill(); film = null; voir.textContent = 'Voir l’intérieur'; G.forEach(function (n) { removeEventListener(n, fin); }); }
    function derouler() {
      clearTimeout(attente); attente = 0; voir.textContent = 'Voir l’intérieur'; var o = { y: scrollY };
      film = gsap.to(o, { y: recitEl.offsetTop + .41 * (recitEl.offsetHeight - innerHeight), duration: 6, ease: 'sine.inOut', onUpdate: function () { scrollTo(0, o.y); }, onComplete: fin });
    }
    voir.addEventListener('click', function () {
      fin(); G.forEach(function (n) { addEventListener(n, fin, { passive: true }); }); if (montre) return derouler();
      // la montre se prépare encore : on l'attend un peu, puis les images fixes prennent le relais
      scene.classList.add('attend'); voir.style.minWidth = voir.offsetWidth + 'px'; voir.textContent = 'Un instant…'; attente = setTimeout(derouler, 4000);
    });
    var pause = $('#pause'); pause.addEventListener('click', function () { var on = pause.getAttribute('aria-pressed') !== 'true'; pause.setAttribute('aria-pressed', on); pause.textContent = on ? 'Reprendre' : 'Pause'; if (montre) montre.pause(on); });
    var audio = null, sonne = false, son = $('#son');
    son.addEventListener('click', function () {
      sonne = !sonne; son.setAttribute('aria-pressed', sonne); son.textContent = sonne ? 'Couper le tic-tac' : 'Écouter le tic-tac';
      if (sonne && !audio) { var C = window.AudioContext || window.webkitAudioContext; if (C) audio = new C(); } if (audio) audio[sonne ? 'resume' : 'suspend']();
    });
    function tic(n) { // un choc d'ancre : deux grains de bruit très courts, filtrés
      if (!sonne || !audio) return; var t = audio.currentTime + .01;
      [[0, .5, 5200], [.012, .28, 2600]].forEach(function (k) {
        var L = Math.floor(audio.sampleRate * .02), b = audio.createBuffer(1, L, audio.sampleRate), d = b.getChannelData(0), s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
        for (var i = 0; i < L; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / L * 7);
        s.buffer = b; f.type = 'bandpass'; f.Q.value = 2.4; f.frequency.value = k[2] * (n % 2 ? 1 : .86); g.gain.value = k[1]; s.connect(f); f.connect(g); g.connect(audio.destination); s.start(t + k[0]);
      });
    }
    function monter() {
      Atelier3D.montre($('#toile-montre'), { dpr: 2 }).then(brancher, function () { fin(); racine.classList.remove('vivant'); ScrollTrigger.refresh(); });
    }
    function brancher(prete) {
      montre = prete;
      var haut = function (i) { var t = actes[i].firstElementChild; return t.offsetTop + actes[i].offsetTop; }, taille = function () { montre.texte(haut(0), haut(2)); montre.taille(scene.clientWidth, scene.clientHeight); }; taille(); new ResizeObserver(taille).observe(scene);
      montre.aller(cible); montre.surTic(tic); montre.pause(pause.getAttribute('aria-pressed') === 'true');
      if (matchMedia('(hover:hover) and (pointer:fine)').matches) scene.addEventListener('pointermove', function (e) { montre.regard(e.clientX / innerWidth * 2 - 1, e.clientY / innerHeight * 2 - 1); });
      var pret = false;
      boucle(scene, function (dt, t, ms) {
        montre.image(pret ? dt : 9); if (pret) montre.rythme(ms); /* premier rendu : d'emblée à l'endroit du récit où l'on est */ if (!pret) { pret = true; scene.classList.add('pret'); if (attente) derouler(); setTimeout(function () { document.dispatchEvent(new Event('montre-prete')); }, 700); }
        var p = montre.p, voir = p > .37 && p < .455; if (montre.reglee !== juste) { juste = montre.reglee; heure(); } boite.classList.toggle('visibles', voir);
        if (voir) etiqueter();
      });
    }
    function etiqueter() { // chaque nom est relié à sa pièce par un fil d'or
      var haut = innerWidth <= innerHeight, W = scene.clientWidth, H = innerHeight, plafond = $('.tete').offsetHeight + 6, poses = [], cote = [0, 0];
      etiq.forEach(function (e, i) {
        var q = montre.repere(e.dataset.piece), l = e.offsetWidth, h = e.offsetHeight, x, y, fil, d = i % 2;
        if (haut) { x = d ? borne(q[0] - W * .2 - l, 8, W - l - 8) : borne(q[0] + W * .2, 8, W - l - 8); y = Math.max(q[1] - h / 2, cote[d]); cote[d] = y + h + 6; fil = Math.max(0, d ? q[0] - x - l : x - q[0]); }
        else { // en drapeau au-dessus de la pièce, sous elle pour les rubis ; un nom qui en touche un autre monte d'un cran
          var bas = e.dataset.piece === 'rubis'; x = Math.min(q[0], W - l - 8); y = bas ? q[1] + Math.min(90, H * .08) : Math.max(plafond, q[1] - Math.min(34, H * .05) - h);
          var gene = function (r) { return x < r[1] + 12 && x + l > r[0] - 12 && y < r[2] + h + 5 && y > r[2] - h - 5; }, autre; // contre l'en-tête, il se décale à droite
          while (!bas && (autre = poses.filter(gene)[0])) { if (y - 6 >= plafond) y -= 6; else x = autre[1] + 13; }
          if (!bas) poses.push([x, x + l, y]); fil = bas ? y - q[1] : q[1] - y - h;
        }
        e.className = haut ? d ? 'fil-d' : 'fil-g' : bas ? 'fil-h' : 'fil-b'; e.style.setProperty('--fil', fil.toFixed(1) + 'px'); e.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      });
    }
    var hv = $('#heure-vraie'), juste = false; function heure() { var d = new Date(); hv.textContent = !juste ? 'Remontée, réglée : elle se remet à l’heure.' : 'Il est ' + d.getHours() + NB + 'h' + NB + ('0' + d.getMinutes()).slice(-2) + ' chez vous, et à son cadran. Sa lune est celle de ce soir.'; } heure(); setInterval(heure, 5000);
    police.then(function () { requestAnimationFrame(function () { setTimeout(monter, 60); }); });
  }

  /* ---------- les avis : un train de roues ---------- */
  function rouage() {
    var R = $$('.roue'), B = $$('.tourne'); document.addEventListener('montre-prete', function () { decoder($$('.dents')); });
    function tourner(b, on) { b.setAttribute('aria-expanded', on); b.closest('.roue').classList.toggle('ouverte', on); }
    B.forEach(function (b) { b.addEventListener('click', function () { var on = b.getAttribute('aria-expanded') !== 'true'; B.forEach(function (c) { tourner(c, c === b && on); }); }); });
    $('.train').addEventListener('keydown', function (e) { if (e.key === 'Escape') B.forEach(function (b) { tourner(b, false); }); });
    if (!a('mouvement')) return;
    // deux roues voisines tournent en sens contraire, au rapport inverse de leurs dents
    var L = R.map(function (r) { return { pose: gsap.quickSetter($('.dents', r), 'rotation', 'deg'), r: r }; });
    function mesurer() { L.forEach(function (w) { var c = getComputedStyle(w.r); w.a = parseFloat(c.getPropertyValue('--a')); w.v = 60 / parseFloat(c.getPropertyValue('--n')) * parseFloat(c.getPropertyValue('--s')); }); }
    ScrollTrigger.create({ trigger: '.train', start: 'top bottom', end: 'bottom top', scrub: true, onRefresh: function (s) { mesurer(); placer(s.progress); }, onUpdate: function (s) { placer(s.progress); } });
    function placer(p) { L.forEach(function (w) { w.pose(w.a + p * 150 * w.v); }); }
  }

  /* ---------- 2. la galerie des pendules ---------- */
  function galerie() {
    var sec = $('#pendules'), g = $('.galerie'), piste = $('.piste'), I = $$('.pendule img'), large = 0, X = 0, repos = 0;
    g.classList.add('file');
    ScrollTrigger.create({ trigger: sec, start: 'top 300%', once: true, onEnter: function () { decoder($$('img', piste)); } }); // prêtes avant d'arriver
    function mesurer() {
      large = piste.scrollWidth - innerWidth; sec.style.height = 'calc(100svh + ' + Math.round(large) + 'px)';
    }
    mesurer(); ScrollTrigger.addEventListener('refreshInit', mesurer);
    var pose = gsap.quickSetter(piste, 'x', 'px'), pencher = I.map(function (i) { return gsap.quickTo(i, 'rotation', { duration: .45, ease: 'power2.out' }); });
    function placer(x) {
      var v = x - X; X = x; pose(-x);
      var r = borne(v * .16, -5, 5); pencher.forEach(function (q) { q(r); }); clearTimeout(repos); repos = setTimeout(function () { pencher.forEach(function (q) { q(0); }); }, 90);
    }
    var o = { x: 0 }; placer(0);
    gsap.to(o, { x: function () { return large; }, ease: 'none', onUpdate: function () { placer(o.x); }, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: .45, invalidateOnRefresh: true } });
  }

  /* ---------- 3. la chevalière ---------- */
  function graveur() {
    var f = $('#graveur'), dessin = $('#dessin'), lecture = $('#lecture'), seconde = $('#seconde'), zone = $('#zone-initiales'), champ = $('#initiales'), curseur = $('#tourner'), bague = null, bouge = true, tourne = -.35;
    var DE = { azur: 'd’azur', gueules: 'de gueules', sable: 'de sable', sinople: 'de sinople', pourpre: 'de pourpre', or: 'd’or', argent: 'd’argent' };
    // chaque choix est une petite plaque d'or gravée
    function dorer(x) { var g = x.createLinearGradient(0, 0, 112, 112); g.addColorStop(0, '#f3dca6'); g.addColorStop(.45, '#d8b673'); g.addColorStop(1, '#b08a48'); x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'multiply'; x.fillStyle = g; x.fillRect(0, 0, 112, 112); }
    var QUOI = { lys: 'une fleur de lys', etoile: 'une étoile', croissant: 'un croissant', tour: 'une tour', clef: 'une clef' };
    var PIECE = { chevron: 'au chevron ', pal: 'au pal ', fasce: 'à la fasce ', bande: 'à la bande ' }, MOT = { parti: 'Parti ', coupe: 'Coupé ', ecartele: 'Écartelé ' };
    var val = function (n) { return f.elements[n].value; }, maj = function (s) { return s.charAt(0).toUpperCase() + s.slice(1); };
    function initiales() { return champ.value.replace(/[^A-Za-zÀ-ÖØ-öø-ÿ]/g, '').toUpperCase().slice(0, 3); }
    $$('.puce', f).forEach(function (p) {
      var i = $('input', p), c = $('canvas', p), x = c.getContext('2d');
      if (i.name === 'partition') Blason.dessiner(c, { partition: i.value, c1: 'argent', c2: 'sable' });
      else if (i.name === 'motif') { if (i.value === 'initiales') police.then(function () { x.fillStyle = '#fff'; x.fillRect(0, 0, 112, 112); x.fillStyle = '#1a1206'; x.font = '62px "Pinyon Script"'; x.textAlign = 'center'; x.fillText('Ab', 54, 76); dorer(x); }); else Blason.dessiner(c, { partition: 'plein', c1: 'argent', motif: i.value }); }
      else { x.fillStyle = '#fff'; x.fillRect(0, 0, 112, 112); x.strokeStyle = x.fillStyle = '#1a1206'; x.lineWidth = 2.4; Blason.hachures(x, i.value, 11); }
      if (i.value !== 'initiales') dorer(x);
    });
    // un réglage à la fois
    var T = $$('[role=tab]', f), onglet = function (t, focus) { T.forEach(function (o) { var on = o === t; o.setAttribute('aria-selected', on); o.tabIndex = on ? 0 : -1; document.getElementById(o.getAttribute('aria-controls')).classList.toggle('montre', on); }); if (focus) t.focus(); };
    T.forEach(function (t, i) { t.addEventListener('click', function () { onglet(t); }); t.addEventListener('keydown', function (e) { var d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); onglet(T[(i + d + T.length) % T.length], true); } }); }); onglet(T[0]);
    function graver(e) {
      if (val('c1') === val('c2') && val('partition') !== 'plein') { var autre = e && e.target.name === 'c2' ? 'c1' : 'c2', n = ['azur', 'or', 'gueules'].filter(function (k) { return k !== val(autre === 'c1' ? 'c2' : 'c1'); })[0]; $('input[name=' + autre + '][value=' + n + ']', f).checked = true; }
      var p = val('partition'), c1 = DE[val('c1')], c2 = DE[val('c2')], m = val('motif'), t = initiales();
      seconde.disabled = p === 'plein'; $('#uni').hidden = p !== 'plein'; zone.hidden = m !== 'initiales';
      Blason.dessiner(dessin, { partition: p, c1: val('c1'), c2: val('c2'), motif: m, initiales: t });
      var texte = p === 'plein' ? maj(c1) + ' uni' : MOT[p] ? MOT[p] + c1 + ' et ' + c2 : maj(c1) + ' ' + PIECE[p] + c2;
      texte += m !== 'initiales' ? ', ' + QUOI[m] + ' au centre.' : t ? (t.length > 1 ? ', les initiales ' : ', l’initiale ') + t + ' au centre.' : ', sans initiales pour l’instant.';
      lecture.textContent = texte; dessin.setAttribute('aria-label', 'Votre dessin : ' + texte);
      if (bague) { bague.graver(dessin).then(function () { bouge = true; if (!v.classList.contains('prete')) { v.classList.add('prete'); setTimeout(function () { bague.image(.016); }, 60); } }); /* elle paraît gravée, et rendue une fois avant qu'on y arrive */ if (e && a('mouvement')) { bouge = true; bague.place(tourne + .3, 1.18); setTimeout(function () { bague.place(tourne, 1.02); bouge = true; }, 140); } }
    }
    f.addEventListener('change', graver); champ.addEventListener('input', graver); police.then(function () { graver(); });
    f.addEventListener('submit', function (e) {
      e.preventDefault(); var t = document.createElement('canvas'), x = t.getContext('2d'); t.width = 1200; t.height = 1380; x.fillStyle = '#fff'; x.fillRect(0, 0, 1200, 1380);
      var g = document.createElement('canvas'); g.width = g.height = 1200; Blason.dessiner(g, { partition: val('partition'), c1: val('c1'), c2: val('c2'), motif: val('motif'), initiales: initiales() }); x.drawImage(g, 0, 0);
      x.fillStyle = '#0a1124'; x.textAlign = 'center'; x.font = '40px "EB Garamond", serif'; x.fillText(lecture.textContent, 600, 1270, 1100);
      t.toBlob(function (b) { var u = URL.createObjectURL(b), l = document.createElement('a'); l.href = u; l.download = 'ma-chevaliere.png'; l.click(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); });
    });
    if (!a('relief')) return;
    var v = $('.vitrine'), toile = $('#toile-bague');
    // préparée juste après la montre, pendant le premier écran, ou à l'approche si la montre est une image fixe
    var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) preparer(); }, { rootMargin: '300% 0px' }); o.observe(v); document.addEventListener('montre-prete', preparer);
    function preparer() {
      o.disconnect(); if (toile.dataset.vue) return; toile.dataset.vue = 1;
      Atelier3D.bague(toile, {}).then(poser, function () { racine.classList.remove('relief'); });
    }
    function poser(prete) {
      bague = prete; var r = v.getBoundingClientRect(), vue = r.top < innerHeight && r.bottom > 0, taille = function () { bague.taille(v.clientWidth, v.clientHeight); bouge = true; }; taille(); new ResizeObserver(taille).observe(v);
      bague.place(a('mouvement') && !vue ? tourne - 2.6 : tourne, 1.02); police.then(function () { graver(); });
      if (a('mouvement')) ScrollTrigger.create({ trigger: v, start: 'top 62%', once: true, onEnter: function () { bague.place(tourne, 1.02); bouge = true; } });
      boucle(v, function (dt) { if (bouge) bouge = bague.image(a('mouvement') ? dt : 9); });
    }
    curseur.addEventListener('input', function () { tourne = curseur.value * Math.PI / 180; if (bague) { bague.place(tourne, 1.02); bouge = true; } });
    var px = null, elan = 0; toile.addEventListener('pointerdown', function (e) { px = [e.clientX, e.clientY]; elan = 0; toile.setPointerCapture(e.pointerId); });
    toile.addEventListener('pointermove', function (e) { if (!px || !bague) return; elan = elan * .5 + (e.clientX - px[0]) * .5; bague.tourner(e.clientX - px[0], e.pointerType === 'touch' ? 0 : e.clientY - px[1]); px = [e.clientX, e.clientY]; bouge = true; });
    ['pointerup', 'pointercancel'].forEach(function (n) { toile.addEventListener(n, function () { if (px && bague && a('mouvement')) { bague.tourner(elan * 6, 0); bouge = true; } px = null; }); }); // lâchée, elle garde son élan
  }

  /* ---------- 4. la phrase ---------- */
  function phrase() {
    var o = $('#objet'), p = $('#panne'), mail = $('#courriel'), dit = $('#copie'), bouton = $('#copier'), F = '\u202f';
    var temps = ['qui s’est arrêtée', 'qui avance', 'qui retarde', 'qui ne se remonte plus'];
    var O = [['une montre', temps.concat('dont le verre est cassé')], ['une montre de poche', temps.concat('dont le verre est cassé')], ['une pendule', temps.concat('qui ne sonne plus')], ['un bijou', ['qui est cassé', 'qui a perdu une pierre', 'que j’aimerais transformer']], ['une chevalière', ['que j’aimerais faire graver', 'qui est usée', 'que j’aimerais transformer']]];
    function options(s, l) { s.textContent = ''; l.forEach(function (t) { s.add(new Option(t, t)); }); }
    function texte() { return 'Bonjour, j’ai ' + o.value + ' ' + p.value + '. ' + $('#fin').textContent; }
    function maj() { mail.href = 'mailto:bijouterieras@gmail.com?subject=' + encodeURIComponent('Demande pour ' + o.value) + '&body=' + encodeURIComponent(texte()); bouton.textContent = 'Copier la phrase'; }
    options(o, O.map(function (k) { return k[0]; })); o.selectedIndex = 0; options(p, O[0][1]);
    o.addEventListener('change', function () { var avant = p.value, l = O[o.selectedIndex][1]; options(p, l); if (l.indexOf(avant) > -1) p.value = avant; $('#fin').textContent = 'Pouvez-vous ' + (o.value === 'un bijou' ? 'le' : 'la') + ' regarder' + F + '?'; maj(); });
    p.addEventListener('change', maj); $('#phrase').addEventListener('submit', function (e) { e.preventDefault(); }); maj();
    function fait(ok) { bouton.textContent = ok ? 'Phrase copiée' : 'Copie refusée'; dit.textContent = ok ? 'Phrase copiée : ' + texte() : 'La copie a été refusée par le navigateur.'; }
    bouton.addEventListener('click', function () {
      if (navigator.clipboard) return navigator.clipboard.writeText(texte()).then(function () { fait(true); }, vieux); vieux();
      function vieux() { var t = document.createElement('textarea'); t.value = texte(); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) { /* refusé */ } t.remove(); bouton.focus(); fait(ok); }
    });
  }

  /* ---------- 5. ouvert ou fermé, à l'heure de Paris ---------- */
  var FERMES = ['2026-12-29', '2026-12-30'], JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'], PLAGES = [[600, 750], [840, 1080]];
  function ferie(y, m, j) {
    var A = y % 19, b = y / 100 | 0, c = y % 100, h = (19 * A + b - (b >> 2) - ((b - ((b + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - c % 4) % 7, k = (A + 11 * h + 22 * l) / 451 | 0, n = h + l - 7 * k + 114;
    var paques = Date.UTC(y, (n / 31 | 0) - 1, n % 31 + 1), e = (Date.UTC(y, m - 1, j) - paques) / 864e5;
    return [1, 39, 50].indexOf(e) > -1 || ['1-1', '5-1', '5-8', '7-14', '8-15', '11-1', '11-11', '12-25'].indexOf(m + '-' + j) > -1;
  }
  function paris(d) { var o = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(d).forEach(function (p) { o[p.type] = +p.value; }); return o; }
  function hm(n) { return (n / 60 | 0) + NB + 'h' + (n % 60 ? NB + n % 60 : ''); }
  function etat(d) {
    var q = paris(d), mn = q.hour * 60 + q.minute, i, j, t, clos;
    for (i = 0; i < 15; i++) {
      t = new Date(Date.UTC(q.year, q.month - 1, q.day + i)); j = t.getUTCDay(); clos = ferie(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate());
      if (clos && !i) return [false, 'Aujourd’hui, jour férié' + NB + ': appelez avant de venir'];
      if (clos || j < 2 || FERMES.indexOf(t.toISOString().slice(0, 10)) > -1) continue;
      for (var k = 0; k < 2; k++) { var P = PLAGES[k]; if (!i && mn >= P[0] && mn < P[1]) return [true, 'Ouvert, jusqu’à ' + hm(P[1])]; if (i || mn < P[0]) return [false, 'Fermé, ouvre ' + (i ? i === 1 ? 'demain' : JOURS[j] + (i > 6 ? ' ' + t.getUTCDate() : '') : 'aujourd’hui') + ' à ' + hm(P[0])]; }
    }
    return [false, 'Fermé, appelez avant de venir'];
  }
  function horaires() {
    $('#fermes').hidden = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Paris' }).format(new Date()) > FERMES[FERMES.length - 1];
    var el = $('#etat'), pt = $('#petite'), gd = $('#grande');
    function maj() { var d = new Date(), e = etat(d), q = paris(d); if (el.textContent !== e[1]) el.textContent = e[1]; el.classList.toggle('ouvert', e[0]); el.hidden = false; pt.setAttribute('transform', 'rotate(' + (q.hour % 12 * 30 + q.minute / 2) + ' 200 200)'); gd.setAttribute('transform', 'rotate(' + q.minute * 6 + ' 200 200)'); }
    maj(); setInterval(maj, 5000);
  }

  /* ---------- la tête prend la couleur du champ traversé ---------- */
  function tete() {
    var t = $('.tete'), B = $('.barre'), L = $$('.tete nav a');
    $$('main>[data-fond],footer').forEach(function (s) {
      ScrollTrigger.create({ trigger: s, start: 'top 36px', end: 'bottom 36px', onToggle: function (k) { if (!k.isActive) return; t.dataset.fond = B.dataset.fond = s.dataset.fond; L.forEach(function (l) { if (l.hash === '#' + s.id) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current'); }); } });
    });
  }
  function entrees() {
    gsap.set('.monte', { y: 30, opacity: 0 }); // pas de visibility : le clavier doit atteindre ce qui n'est pas encore entré
    ScrollTrigger.batch('.monte', { start: 'top 88%', once: true, onEnter: function (e) { gsap.to(e, { y: 0, opacity: 1, duration: .55, ease: 'power3.out', stagger: .07, overwrite: true, clearProps: 'transform' }); } });
    gsap.from('.arcs path', { attr: { 'stroke-dasharray': '0 1' }, duration: .6, ease: 'power2.inOut', stagger: .15, scrollTrigger: { trigger: '.cadran', start: 'top 70%', once: true } });
    gsap.from('.lambrequin', { scaleY: .35, duration: .6, ease: 'back.out(2)', scrollTrigger: { trigger: '.store', start: 'top 92%', once: true } });
  }

  if (a('vivant')) recit();
  if (a('mouvement')) galerie();
  rouage(); graveur(); phrase(); horaires(); tete(); if (a('mouvement')) entrees();
  if (document.fonts) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
  window.Ras = { etat: etat };
})();

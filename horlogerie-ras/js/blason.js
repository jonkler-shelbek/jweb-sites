/* Le blason : dessin noir sur blanc, prêt à graver. Couleurs traduites en hachures, comme sur les gravures anciennes. */
(function () {
  'use strict';
  var ECU = 'M12 8 H88 V58 C88 84 68 98 50 108 C32 98 12 84 12 58 Z';
  var MEUBLES = {
    lys: 'M50 8C60 22 64 34 58 48C56 53 55 57 55 62H45C45 57 44 53 42 48C36 34 40 22 50 8ZM41 62C40 50 34 38 24 38C13 38 9 49 15 57C19 61 25 58 24 53C29 54 32 58 33 62ZM59 62C60 50 66 38 76 38C87 38 91 49 85 57C81 61 75 58 76 53C71 54 68 58 67 62ZM29 64H71V71H29ZM45 73H55C55 82 59 89 50 98C41 89 45 82 45 73ZM42 73C41 80 36 86 27 85C33 92 43 88 44 79ZM58 73C59 80 64 86 73 85C67 92 57 88 56 79Z',
    etoile: 'M50 8L60.6 38.4H92.8L67 57.4L76.7 88L50 69.4L23.3 88L33 57.4L7.2 38.4H39.4Z',
    croissant: 'M18 30A38 38 0 1 0 82 30A33 33 0 1 1 18 30Z',
    tour: 'M22 18H34V28H44V18H56V28H66V18H78V42H71V84H78V94H22V84H29V42H22ZM43 84V66A7 7 0 0 1 57 66V84Z',
    clef: 'M50 6A17 17 0 1 0 50.01 6ZM50 15A8 8 0 1 1 49.99 15ZM45 40H55V96H45ZM55 74H72V82H66V88H72V96H55Z'
  };
  // Hachures héraldiques ; la même table sert aux pastilles de la page
  function hachures(x, c, p) {
    var i, j, L = 130;
    x.beginPath();
    if (c === 'azur' || c === 'sable') for (i = -L; i < L; i += p) { x.moveTo(-L, i); x.lineTo(L, i); }
    if (c === 'gueules' || c === 'sable') for (i = -L; i < L; i += p) { x.moveTo(i, -L); x.lineTo(i, L); }
    if (c === 'sinople') for (i = -2 * L; i < 2 * L; i += p * 1.414) { x.moveTo(i, -L); x.lineTo(i + 2 * L, L); }
    if (c === 'pourpre') for (i = -2 * L; i < 3 * L; i += p * 1.414) { x.moveTo(i, -L); x.lineTo(i - 2 * L, L); }
    x.stroke();
    if (c === 'or') for (j = 0, i = -L; i < L; i += p * 1.5, j++) for (var k = -L; k < L; k += p * 1.7) { x.beginPath(); x.arc(k + (j % 2 ? p * .85 : 0), i, p * .2, 0, 7); x.fill(); }
  }
  // secondes zones de chaque partition, en unités 100 × 116
  var ZONES = {
    plein: '', parti: 'M50 0H100V120H50Z', coupe: 'M0 56H100V120H0Z', ecartele: 'M50 0H100V52H50ZM0 52H50V120H0Z',
    chevron: 'M50 34L100 84V110L50 60L0 110V84Z', pal: 'M36 0H64V120H36Z', fasce: 'M0 38H100V66H0Z', bande: 'M0 -14L100 86V120L0 20Z'
  };
  function dessiner(toile, o) {
    var x = toile.getContext('2d', { willReadFrequently: true }), n = toile.width, k = n / 138, e = new Path2D(ECU), z = new Path2D(ZONES[o.partition] || '');
    x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = '#fff'; x.fillRect(0, 0, n, n);
    x.setTransform(k, 0, 0, k, n / 2 - 50 * k, n / 2 - 58 * k); x.fillStyle = x.strokeStyle = '#000'; x.lineJoin = 'round';
    x.save(); x.clip(e); x.lineWidth = .85; hachures(x, o.c1, 3.6);
    if (o.partition !== 'plein') { x.save(); x.clip(z); x.fillStyle = '#fff'; x.fillRect(-20, -20, 140, 160); x.fillStyle = '#000'; hachures(x, o.c2, 3.6); x.restore(); x.lineWidth = 1.8; x.stroke(z); }
    x.restore(); x.lineWidth = 3.4; x.stroke(e);
    if (o.motif === 'initiales') {
      var t = (o.initiales || '').slice(0, 3); if (!t) return;
      var P = 'px "Pinyon Script", cursive'; x.font = 100 + P; var b = x.measureText(t);
      x.font = Math.min(t.length > 1 ? 40 : 72, 5600 / (b.actualBoundingBoxLeft + b.actualBoundingBoxRight)) + P; // jamais plus large que l'écu
      x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      var m = x.measureText(t), y = 50 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2, cx = 50 + (m.actualBoundingBoxLeft - m.actualBoundingBoxRight) / 2;
      x.strokeStyle = '#fff'; x.lineWidth = 9; x.strokeText(t, cx, y); x.strokeStyle = '#000'; x.lineWidth = .9; x.strokeText(t, cx, y); x.fillText(t, cx, y);
    } else if (MEUBLES[o.motif]) {
      var p = new Path2D(MEUBLES[o.motif]); x.translate(50, 51); x.scale(.52, .52); x.translate(-50, -52);
      x.strokeStyle = '#fff'; x.lineWidth = 15; x.stroke(p); x.fillStyle = '#fff'; x.fill(p); x.strokeStyle = '#000'; x.lineWidth = 3.6; x.stroke(p);
    }
  }
  window.Blason = { dessiner: dessiner, hachures: hachures };
})();

// Horaires releves sur Google le 25/12/2026. [jour] = plages en minutes ; 0 = dimanche.
const SERVICE = [[720, 900], [1080, 1260]], SEMAINE = [[], SERVICE, SERVICE, SERVICE, SERVICE, SERVICE, []];
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
function statut(jour, min) {
  const h = m => (m / 60 | 0) + '\u00a0h' + (m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : '');
  for (const [a, b] of SEMAINE[jour]) {
    if (min >= a && min < b) return { ouvert: true, texte: `Ouvert jusqu’à ${h(b)}` };
    if (min < a) return { ouvert: false, texte: `Fermé, ouvre à ${h(a)}` };
  }
  for (let i = 1; i < 8; i++) { const j = (jour + i) % 7; if (SEMAINE[j].length) return { ouvert: false, texte: `Fermé, ouvre ${i === 1 ? 'demain' : JOURS[j]} à ${h(SEMAINE[j][0][0])}` }; }
}
function maintenantParis(d = new Date()) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Paris', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).map(x => [x.type, x.value]));
  return [['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), +p.hour * 60 + +p.minute];
}
if (typeof module !== 'undefined') module.exports = { statut, maintenantParis };

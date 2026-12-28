// Calendrier des fêtes et prochaines dates. Partagé par le site, la page boutique et SITE/outils/test-dates.mjs.
const Dates = (() => {
  const jour = (a, m, j) => new Date(a, m - 1, j);
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const dimanche = (a, m, rang) => jour(a, m, 1 + (7 - jour(a, m, 1).getDay()) % 7 + 7 * (rang - 1));
  const paques = a => {                               // algorithme de Meeus
    const n = a % 19, c = a / 100 | 0, k = a % 100;
    const h = (19 * n + c - (c / 4 | 0) - ((c - ((c + 8) / 25 | 0) + 1) / 3 | 0) + 15) % 30;
    const l = (32 + 2 * (c % 4) + 2 * (k / 4 | 0) - h - k % 4) % 7;
    const t = h + l - 7 * ((n + 11 * h + 22 * l) / 451 | 0) + 114;
    return jour(a, t / 31 | 0, t % 31 + 1);
  };
  const meres = a => {                                // dernier dimanche de mai, reporté si c'est la Pentecôte
    const d = jour(a, 5, 31 - jour(a, 5, 31).getDay());
    return +d === +plus(paques(a), 49) ? dimanche(a, 6, 1) : d;
  };
  const FETES = [
    ['valentin', 'Saint-Valentin', a => jour(a, 2, 14), 'Roses, ou autre chose : passez choisir.'],
    ['grandsmeres', 'Fête des grands-mères', a => dimanche(a, 3, 1), 'Une plante fleurie reste après la visite.'],
    ['muguet', '1er mai', a => jour(a, 5, 1), 'Le muguet du matin.'],
    ['meres', 'Fête des mères', meres, 'La semaine la plus demandée : réservez tôt.'],
    ['peres', 'Fête des pères', a => dimanche(a, 6, 3), 'Une plante, ça marche aussi.'],
    ['toussaint', 'Toussaint', a => jour(a, 11, 1), 'Chrysanthèmes et compositions.'],
    ['noel', 'Noël', a => jour(a, 12, 25), 'La table et la porte.'],
  ].map(([id, nom, regle, mot]) => ({ id, nom, regle, mot }));
  const minuit = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const prochaine = (regle, auj) => { const a = auj.getFullYear(), d = regle(a); return d >= minuit(auj) ? d : regle(a + 1); };
  const fete = (id, auj = new Date()) => prochaine(FETES.find(f => f.id === id).regle, auj);
  // un 29 février tombe le 28 les autres années
  const perso = (j, m, auj = new Date()) => prochaine(a => jour(a, m, Math.min(j, new Date(a, m, 0).getDate())), auj);
  const valide = (j, m) => Number.isInteger(j) && Number.isInteger(m) && m >= 1 && m <= 12 && j >= 1 && j <= new Date(2028, m, 0).getDate();
  const ecrit = d => d.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  const dans = (d, auj = new Date()) => Math.round((d - minuit(auj)) / 864e5);
  // « maman » devient « l'anniversaire de maman » ; « notre mariage » est gardé tel quel
  const nomme = q => /^((notre|nos|mon|ma|mes|le|la|les) |l'|votre anniversaire$)/i.test(q) ? q : (/^[aeiouyéèh]/i.test(q) ? "l'anniversaire d'" : "l'anniversaire de ") + q;
  return { FETES, fete, perso, valide, ecrit, dans, plus, nomme, CLE: 'afdlg-carnet' };
})();
if (typeof module !== 'undefined') module.exports = Dates;

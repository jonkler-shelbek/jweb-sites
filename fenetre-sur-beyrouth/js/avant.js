document.documentElement.classList.add('js');
// l'ouverture va jouer : la vue deja ouverte reste cachee jusque-la (secours si le reste du script n'arrive pas)
if (!location.hash && !matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.classList.add('ouvre'); setTimeout(() => document.documentElement.classList.remove('ouvre'), 9000); }

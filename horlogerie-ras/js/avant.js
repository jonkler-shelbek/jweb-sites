/* Avant l'affichage : la page vivante n'est annoncée que si l'appareil peut la tenir. */
(function () {
  var h = document.documentElement, ok = false;
  h.classList.add('js');
  try { ok = !!document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); } catch (e) { /* pas de 3D : images fixes */ }
  if (ok) h.classList.add('relief');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) { h.classList.add('mouvement'); if (ok) h.classList.add('vivant'); }
})();

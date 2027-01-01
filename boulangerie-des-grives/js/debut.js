// Posé avant l'affichage : sans script ou avec « réduire les animations », la page reste en version simple et complète.
document.documentElement.classList.add('js');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('anime');
// Au doigt, rien n'est recalculé par script pendant le défilement : la vitrine est menée par le navigateur lui-même, ou glisse de côté s'il ne sait pas le faire (et sur iPhone, où ce n'est pas encore sûr d'être fluide)
if (matchMedia('(pointer: coarse), (max-width: 760px)').matches) document.documentElement.classList.add('tactile', CSS.supports('animation-timeline: view()') && !CSS.supports('-webkit-touch-callout: none') ? 'longe' : 'glisse');

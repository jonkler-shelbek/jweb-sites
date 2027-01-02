// Avant le premier affichage : version animée si le mouvement est permis, WebGL présent, l'écran assez haut (pas un téléphone couché) et le site servi (ouvert depuis le disque, le navigateur refuse les images à WebGL).
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && innerHeight >= 480 && window.WebGLRenderingContext && location.protocol !== 'file:') document.documentElement.classList.add('anime');
// Un script manquant ne doit jamais laisser un texte caché.
addEventListener('load', () => { if (!window.gsap || !window.ScrollTrigger || !document.documentElement.dataset.page) document.documentElement.classList.remove('anime'); });

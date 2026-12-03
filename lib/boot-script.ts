// Runs in <head> before first paint, as an inline script.
// - `js`: progressive enhancements may assume JavaScript (e.g. the six-card project grid).
// - `intro-enabled`: the finite opening plays only when arriving at the hero.
// - `motion-ready`: section entrances hide their targets before paint; if the motion
//   controller has not started 3 s after load, the class is removed and the page shows as is.
export const bootScript=`(function(){var d=document.documentElement;d.classList.add('js');try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if((!location.hash||location.hash==='#accueil')&&!r)d.classList.add('intro-enabled');if('IntersectionObserver' in window&&Element.prototype.animate&&!r){d.classList.add('motion-ready');addEventListener('load',function(){setTimeout(function(){if(!window.portfolioMotion)d.classList.remove('motion-ready')},3000)})}}catch(e){}})();`;

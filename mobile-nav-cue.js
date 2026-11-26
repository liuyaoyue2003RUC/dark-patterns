(() => {
  const nav = document.querySelector('#navigation');
  const cue = document.querySelector('.nav-scroll-cue');
  if (!nav || !cue) return;
  const mobile = window.matchMedia('(max-width: 620px)');
  const update = () => {
    const remaining = nav.scrollWidth - nav.clientWidth - nav.scrollLeft;
    cue.hidden = !mobile.matches || remaining <= 2;
  };
  nav.addEventListener('scroll', update, {passive: true});
  window.addEventListener('resize', update, {passive: true});
  new MutationObserver(() => requestAnimationFrame(update)).observe(nav, {childList: true});
  requestAnimationFrame(update);
})();

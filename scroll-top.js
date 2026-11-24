(() => {
  const main = document.querySelector('main');
  const peek = document.getElementById('peek-dialog');
  const narrowScreen = matchMedia('(max-width: 620px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const labels = {page: '回到顶部', library: '回到列表顶部', detail: '回到条目顶部', peek: '回到预览顶部'};
  const buttons = new Map();

  function scrollArea(key) {
    switch (key) {
      case 'page': return document.scrollingElement;
      case 'library': return main.querySelector('.library-pane');
      case 'detail': return main.querySelector('.detail-pane');
      case 'peek': return peek;
    }
  }

  function createButton(key) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'jump-top';
    button.dataset.top = key;
    button.title = labels[key];
    button.setAttribute('aria-label', labels[key]);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20V5m-7 7 7-7 7 7"/></svg>';
    button.hidden = true;
    button.addEventListener('click', () => {
      const area = scrollArea(key);
      if (!area) return;
      area.scrollTo({top: 0, behavior: reducedMotion.matches ? 'instant' : 'smooth'});
      const heading = area.querySelector(key === 'page' ? 'main h1' : 'h1');
      if (heading) {
        heading.tabIndex = -1;
        heading.focus({preventScroll: true});
      }
    });
    (key === 'peek' ? peek : document.body).append(button);
    buttons.set(key, button);
    return button;
  }

  function visibleAreas() {
    if (document.querySelector('dialog[open]:not(#peek-dialog)')) return [];
    if (peek.open) return ['peek'];
    if (!scrollArea('detail')) return ['page'];
    return narrowScreen.matches ? ['detail'] : ['library', 'detail'];
  }

  function update() {
    const keys = visibleAreas();
    for (const [key, button] of buttons) {
      if (!keys.includes(key)) button.hidden = true;
    }
    for (const key of keys) {
      const area = scrollArea(key);
      if (!area) continue;
      const height = key === 'page' ? innerHeight : area.clientHeight;
      const range = area.scrollHeight - height;
      const revealAfter = Math.max(44, Math.min(height, range) * 0.8);
      let button = buttons.get(key);
      if (area.scrollTop < revealAfter || range < 44) {
        if (button) button.hidden = true;
        continue;
      }
      if (!button?.isConnected) button = createButton(key);
      button.hidden = false;
      if (key === 'peek') continue;
      const rect = area.getBoundingClientRect();
      const right = key === 'page' ? document.documentElement.clientWidth : Math.min(innerWidth, rect.right);
      const bottom = key === 'page' ? innerHeight : Math.min(innerHeight, rect.bottom);
      button.style.setProperty('--pane-right', (innerWidth - right) + 'px');
      button.style.setProperty('--pane-bottom', (innerHeight - bottom) + 'px');
    }
  }

  let frame = 0;
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update();
    });
  }

  const observer = new MutationObserver(schedule);
  observer.observe(main, {childList: true, subtree: true});
  document.querySelectorAll('dialog').forEach(dialog => {
    observer.observe(dialog, {childList: true, attributes: true, attributeFilter: ['open']});
  });
  window.addEventListener('scroll', schedule, {capture: true, passive: true});
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  schedule();
})();

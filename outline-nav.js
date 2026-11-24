(() => {
  const main = document.querySelector('main');
  let dispose;
  function mount() {
    dispose?.();
    const split = main.querySelector('.workspace-split');
    if (!split) return;
    const pane = split.querySelector('.detail-pane');
    const back = pane.querySelector('.reading-toolbar a.text-link');
    if (!back) return;
    const fold = document.createElement('button');
    fold.type = 'button'; fold.className = 'fold-pane';
    fold.setAttribute('aria-label','收起条目详情');
    fold.innerHTML = '<span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg></span>';
    fold.onclick = () => back.click();
    split.append(fold);
    const sources = [...pane.querySelectorAll('.question-source')].filter(s => s.querySelector('h2'));
    if (sources.length < 2) return;
    const nav = document.createElement('nav');
    nav.className='discussion-nav'; nav.setAttribute('aria-label','本条目论述目录');
    const trigger = document.createElement('button');
    trigger.className='toc-trigger'; trigger.type='button';
    trigger.setAttribute('aria-controls','discussion-outline');trigger.setAttribute('aria-label','展开论述目录');
    const menu = document.createElement('div'); menu.id='discussion-outline'; menu.className='toc-popover';
    menu.hidden=true;trigger.setAttribute('aria-expanded','false');
    nav.append(trigger,menu);split.append(nav);
    const ticks=[],links=[];
    let current=-1;
    function mark(index) {
      if(index===current)return;
      current=index;
      ticks.forEach((el,i)=>el.classList.toggle('current',i===index));
      links.forEach((el,i)=>i===index?el.setAttribute('aria-current','location'):el.removeAttribute('aria-current'));
    }
    function sync() {
      const line=pane.getBoundingClientRect().top+(pane.querySelector('.reading-toolbar')?.offsetHeight||0)+32;
      let index=0;
      for(let i=1;i<sources.length;i++){if(sources[i].getBoundingClientRect().top>line)break;index=i;}
      mark(index);
    }
    function show(open) {
      menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open));
      if(open && current>=0) {
        const row=links[current];
        if(row.offsetTop<menu.scrollTop||row.offsetTop+row.offsetHeight>menu.scrollTop+menu.clientHeight)
          menu.scrollTop=Math.max(0,row.offsetTop-menu.clientHeight/2);
      }
    }
    for(const [i,section] of sources.entries()) {
      const tick=document.createElement('span'); tick.className='toc-tick';trigger.append(tick);ticks.push(tick);
      const heading=section.querySelector('h2').textContent.trim().replace(/\s*↗\s*$/,'');
      const [author,...title]=heading.split('｜');
      const cite=section.querySelector('.question-source-header p')?.textContent||'';
      const year=cite.match(/(?:19|20)\d{2}[a-z]?/i)?.[0]||'';
      const link=document.createElement('button'); link.type='button';link.className='toc-source';link.title=heading;
      const name=document.createElement('strong'); name.textContent=author; link.append(name);
      if(year&&!author.includes(year)){const date=document.createElement('span');date.className='toc-year';date.textContent=year;link.append(date);}
      if(title.length){const paper=document.createElement('small');paper.textContent=title.join('｜');link.append(paper);}
      link.onclick=()=>{
        const heading=section.querySelector('h2');
        show(false);heading.tabIndex=-1;heading.focus({preventScroll:true});
        const offset=pane.querySelector('.reading-toolbar').offsetHeight+16;
        pane.scrollTop+=heading.getBoundingClientRect().top-pane.getBoundingClientRect().top-offset;
        sync();
      };
      menu.append(link);links.push(link);
    }
    nav.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')show(true);});
    nav.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse'&&!menu.contains(document.activeElement))show(false);});
    nav.addEventListener('focusout',event=>{if(!nav.contains(event.relatedTarget))show(false);});
    trigger.onclick=()=>{show(true);if(!nav.matches(':hover'))links[Math.max(0,current)].focus();};
    function outside(event){if(!nav.contains(event.target))show(false);}
    function escape(event){if(event.key==='Escape'&&!menu.hidden){event.preventDefault();event.stopImmediatePropagation();if(nav.contains(document.activeElement))trigger.focus();show(false);}}
    pane.addEventListener('scroll',sync,{passive:true});document.addEventListener('pointerdown',outside);
    document.addEventListener('keydown',escape,true);window.addEventListener('resize',sync);
    dispose=()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape,true);window.removeEventListener('resize',sync);pane.removeEventListener('scroll',sync);dispose=null;};
    sync();
  }
  new MutationObserver(mount).observe(main,{childList:true});
  mount();
})();

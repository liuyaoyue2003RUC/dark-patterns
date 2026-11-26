'use strict';
(() => {
  if(new URLSearchParams(location.search).get('embedded')!=='1')return;
  document.documentElement.classList.add('embedded');
  const reportHeight=()=>{
    const height=document.body.getBoundingClientRect().height;
    window.parent.postMessage({type:'atlas-demo-height',height},location.origin==='null'?'*':location.origin);
  };
  if('ResizeObserver' in window)new ResizeObserver(reportHeight).observe(document.body);
  else window.addEventListener('resize',reportHeight);
  let reviewStartTop=null;
  document.addEventListener('pointerdown',event=>{
    if(event.target.closest('[data-next="review"]')){
      try{reviewStartTop=window.parent.scrollY}catch{reviewStartTop=null}
    }
  },true);
  document.addEventListener('click',event=>{
    if(event.target.closest('[data-next="review"]')){
      window.parent.postMessage({type:'atlas-demo-review',returnTop:event.detail===0?null:reviewStartTop},location.origin==='null'?'*':location.origin);
      reviewStartTop=null;
    }
    if(event.target.closest('[data-action="resume"], [data-resume]')){
      requestAnimationFrame(()=>{
        reportHeight();
        window.parent.postMessage({type:'atlas-demo-resume'},location.origin==='null'?'*':location.origin);
      });
    }
  });
  window.addEventListener('load',reportHeight,{once:true});
  reportHeight();
})();

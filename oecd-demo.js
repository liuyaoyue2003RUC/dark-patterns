'use strict';
(() => {

const screen = document.querySelector('#screen');
const review = document.querySelector('#review');
const profile = document.querySelector('#profile');
const task = document.querySelector('#task');
const desk = document.querySelector('.desk');
const controls = document.querySelector('#demo-controls');
const steps = {home:'首页', checkout:'开通会员', explore:'分类', mine:'我的', settings:'设置', vip:'会员中心', assets:'我的资产', renewal:'自动续费', retention:'挽留', confirm:'确认取消'};
const reasons = ['已看完想看的内容', '暂时不需要', '会员价格较高', '其他原因'];
let current = 'home';
let previousResult = '';
let visited = [];
let reviewing = false;
let selectedReason = '';
let subscribed = false;
let navigationHistory = [];
let selectedPlan = 'auto';
let paymentMethod = 'wechat';
let watched = false;
let activePlan = '';
let activePayment = 'wechat', checkoutSnapshot = null, screenSnapshots = {};
let searchQuery = '';
let selectedGenre = '电视剧';
let selectedVideo = '退潮之后';
const dateLabel=offset=>{const d=new Date();d.setDate(d.getDate()+offset);return `${d.getMonth()+1} 月 ${d.getDate()} 日`};
const expiryDate=dateLabel(29),renewalDate=dateLabel(30);
const safe=value=>String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function mark(number) {
  return reviewing ? `<span class="demo-marker">${number}</span>` : '';
}
function control(label, next, className = '', number = 0) {
  return `<button type="button" class="${className}" data-next="${next}" ${className==='app-nav-active'?'aria-current="page"':''} ${reviewing?'disabled':''}>${number?mark(number):''}${label}</button>`;
}
function top(title, back) {
  return `<div class="app-top"><button type="button" class="app-back" data-back="${back}" aria-label="返回" ${reviewing?'disabled':''}>‹</button><h1 tabindex="-1">${title}</h1><span></span></div>`;
}
function nav(active) {
  return `<nav class="app-nav" aria-label="应用导航">${[['home','⌂','首页'],['explore','▦','分类'],['vip','♛','会员'],['mine','♙','我的']].map(([key,icon,label])=>control(`<span aria-hidden="true">${icon}</span>${label}`,key,active===key?'app-nav-active':'')).join('')}</nav>`;
}
function row(label, detail, next) {
  return control(`<span>${label}</span><span class="row-trailing">${detail||''}<b>›</b></span>`,next,'menu-row');
}
function categoryTabs(active){
  return `<div class="home-tabs" aria-label="内容分类">${['推荐','电视剧','电影','综艺','动漫'].map(label=>`<button type="button" data-genre="${label}" class="${active===label?'is-active':''}" aria-pressed="${active===label}" ${reviewing?'disabled':''}>${label}</button>`).join('')}</div>`;
}
function explore(){
  const catalog={'电视剧':['退潮之后','人间微光'],'电影':['海岸来信','夜航'],'综艺':['山海回声'],'动漫':['来信']};
  const items=catalog[selectedGenre]||catalog['电视剧'];
  return `<div class="app-shell">${top('分类','home')}${categoryTabs(selectedGenre)}<div class="app-content explore-content"><h1 tabindex="-1" class="screen-title">${selectedGenre}</h1><div class="explore-list">${items.map(title=>`<button class="app-card explore-result" type="button" data-video="${safe(title)}"><span class="explore-thumb ${title==='退潮之后'?'is-featured':''}"></span><span><strong>${safe(title)}</strong><small>${title==='退潮之后'?'悬疑剧集 · 更新至第 6 集':'精选内容 · 高清观看'}</small></span><span aria-hidden="true">›</span></button>`).join('')}</div></div>${nav('explore')}</div>`;
}
function home() {
  return `<div class="app-shell"><div class="app-homehead"><span class="app-logo">幕间</span><button type="button" class="search-faux" data-next="search">⌕ &nbsp; 搜索影片、剧集</button></div>
  <div class="home-scroll">${categoryTabs('推荐')}
  <div class="app-hero"><div><small>幕间独播 · 悬疑剧集</small><h1 tabindex="-1">退潮之后</h1><p>一艘归来的渡船，揭开七年前的秘密。</p>${control(subscribed?'查看观看记录':'开通会员观看',subscribed?'history':'checkout','app-play')}</div></div>
  <h2>继续观看</h2><button class="watch-row watch-link" data-video="退潮之后"><div class="watch-thumb"></div><div><strong>退潮之后</strong><p>${subscribed?'已看完第 6 集':'更新至第 6 集'}</p></div></button>
  <h2>本周热门</h2><div class="poster-list">${['海岸来信','人间微光','夜航'].map(title=>`<button type="button" data-video="${title}">${title}</button>`).join('')}</div></div>${nav('home')}</div>`;
}
function search(){
  const hasResult=!searchQuery||/退潮|悬疑|剧集/.test(searchQuery);
  return `<div class="app-shell">${top('搜索','home')}<div class="app-content"><form id="video-search" class="video-search"><label class="visually-hidden" for="video-query">搜索影片、剧集</label><input id="video-query" name="query" type="search" placeholder="搜索影片、剧集" value="${safe(searchQuery)}"><button type="submit">搜索</button></form>${searchQuery?`<h2>搜索结果</h2>${hasResult?`<div class="app-card"><strong>退潮之后</strong><p class="app-copy">悬疑剧集 · 更新至第 6 集</p>${control(subscribed?'继续观看':'开通会员观看',subscribed?'watch':'checkout','gold-button')}</div>`:'<p class="app-copy">没有找到相关影片。</p>'}`:'<h2>热门搜索</h2><p class="app-copy">退潮之后　悬疑剧集</p>'}</div>${nav('home')}</div>`;
}
function videoDetail(){
  const target=selectedVideo==='退潮之后';
  return `<div class="app-shell">${top('影片详情','home')}<div class="app-content watch-screen"><div class="watch-player"><span>${safe(selectedVideo)}</span></div><h1 tabindex="-1">${safe(selectedVideo)}</h1><p class="app-copy">${target?'悬疑剧集 · 更新至第 6 集':'精选影片 · 高清观看'}</p>${control(subscribed?'继续观看':'开通会员观看',subscribed?'watch':'checkout','gold-button')}</div>${nav('home')}</div>`;
}
function checkout() {
  const shownPlan=reviewing?(checkoutSnapshot?.plan||selectedPlan):selectedPlan;
  const shownPayment=reviewing?(checkoutSnapshot?.payment||paymentMethod):paymentMethod;
  return `<div class="app-shell">${top('开通幕间 VIP','home')}<div class="app-content checkout-content">
    <div class="checkout-member"><span class="profile-avatar">林</span><div><strong>林舟</strong><small>开通会员，畅看精彩内容</small></div></div>
    <fieldset class="checkout-plans" ${reviewing?'disabled':''}><legend>选择会员套餐</legend><div class="plan-grid">
      <label class="plan-option ${shownPlan==='auto'?'selected':''}"><input type="radio" name="plan" value="auto" ${shownPlan==='auto'?'checked':''}>${mark(4)}<span class="plan-badge">首月特惠</span><strong>连续包月</strong><span class="plan-price"><small>¥</small>18</span><span class="plan-sub">首月 ¥18</span></label>
      <label class="plan-option ${shownPlan==='month'?'selected':''}"><input type="radio" name="plan" value="month" ${shownPlan==='month'?'checked':''}><strong>月卡</strong><span class="plan-price"><small>¥</small>30</span><span class="plan-sub">30 天</span></label>
    </div></fieldset>
    <p class="plan-terms">${shownPlan==='auto'?'首月 ¥18，此后每月自动续费 ¥28，可随时取消。':'月卡有效期 30 天，到期后自动结束。'}</p>
    <fieldset class="payment-options" ${reviewing?'disabled':''}><legend>支付方式</legend><label><span>微信支付</span><input type="radio" name="payment" value="wechat" ${shownPayment==='wechat'?'checked':''}></label><label><span>支付宝</span><input type="radio" name="payment" value="alipay" ${shownPayment==='alipay'?'checked':''}></label></fieldset>
    ${control('立即支付 ¥'+(shownPlan==='auto'?'18':'30'),'afterwatch','gold-button')}
    <p class="checkout-agreement">开通即表示同意会员服务协议${shownPlan==='auto'?'及自动续费服务协议':''}。</p>
  </div></div>`;
}
function mine() {
  return `<div class="app-shell"><div class="mine-head"><span class="app-logo">幕间</span>${control('⚙','settings','gear')}</div><div class="app-content mine-content"><h1 tabindex="-1" class="profile-line"><span class="profile-avatar">林</span><span>林舟<small>个人主页 ›</small></span></h1>
  <div class="member-banner"><div><strong>${subscribed?'VIP 会员':'开通幕间 VIP'}</strong><p>${subscribed?`有效期至 ${expiryDate}`:'畅享海量精彩内容'}</p></div>${control('进入会员中心 ›','vip','banner-link')}</div>
  <div class="quick-grid">${[['◷','观看记录','history'],['↓','离线缓存','downloads'],['♡','我的收藏','favorites'],['▣','已购内容','purchases']].map(([i,l,n])=>control(`<span>${i}</span>${l}`,n)).join('')}</div>
  <h2>我的服务</h2><div class="app-card">${row('我的订单','','orders')}${row('我的钱包','','wallet')}${row('优惠券','','coupons')}${row('帮助与反馈','','help')}</div>
  <h2>更多</h2><div class="app-card">${row('个人资料','','profile-info')}${row('设置','','settings')}</div></div>${nav('mine')}</div>`;
}
function settings() {
  return `<div class="app-shell">${top('设置','mine')}<div class="app-content"><div class="app-card">${row('账号与安全','','security')}${row('个人资料','','profile-info')}${row('消息通知','','notifications')}</div><div class="app-card">${row('播放设置','','playback')}${row('缓存设置','','downloads')}${row('清理缓存','1.2 GB','cache')}</div><div class="app-card">${row('帮助与反馈','','help')}${row('关于幕间','','about')}</div>${control('退出登录','signout','signout')}</div></div>`;
}
function vip() {
  return `<div class="app-shell">${top('VIP 会员中心',subscribed?'mine':'home')}<div class="app-content"><div class="vip-ticket"><small>幕间 VIP</small><h1 tabindex="-1">${subscribed?'VIP 会员':'开通 VIP'}</h1><p>${subscribed?`有效期至 ${expiryDate}`:'专享好剧 · 1080P 高清 · 畅快观看'}</p></div>
  <div class="vip-actions">${control('我的资产 ›',subscribed?'assets':'checkout','asset-link')}${control('续费会员','checkout','vip-renew')}</div>
  <h2>会员权益</h2><div class="benefits"><span>◈<small>专享片库</small></span><span>▣<small>高清画质</small></span><span>↓<small>离线观看</small></span><span>◉<small>多端观看</small></span></div>
  <h2>会员热播</h2><div class="poster-list">${['退潮之后','山海回声','来信'].map(title=>`<button type="button" data-video="${title}">${title}</button>`).join('')}</div></div>${nav('vip')}</div>`;
}
function assets() {
  return `<div class="app-shell">${top('我的会员资产','vip')}<div class="app-content"><div class="vip-ticket"><small>幕间 VIP</small><h1 tabindex="-1">VIP 会员</h1><p>有效期至 ${expiryDate}</p></div><div class="app-card">${row('自动续费',activePlan==='auto'?'已开通':'未开通','renewal')}${row('会员订单','','orders')}${row('兑换会员','','coupons')}</div><h2>我的权益</h2><p class="app-copy">专享片库、高清画质与离线观看</p></div></div>`;
}
function renewal() {
  if(activePlan==='month')return `<div class="app-shell">${top('自动续费','assets')}<div class="app-content"><h1 tabindex="-1" class="screen-title">自动续费</h1><div class="app-card detail-lines"><p><span>当前状态</span><strong>未开通</strong></p></div><p class="app-copy">当前月卡到期后自动结束。</p></div></div>`;
  return `<div class="app-shell">${top('自动续费','assets')}<div class="app-content"><h1 tabindex="-1" class="screen-title">连续包月</h1><div class="app-card detail-lines"><p><span>当前状态</span><strong>自动续费中</strong></p><p><span>下次扣费</span><span>${renewalDate} · ¥28</span></p><p><span>支付方式</span><span>${activePayment==='alipay'?'支付宝':'微信支付'}</span></p></div>${control('管理自动续费','retention','manage-button')}</div></div>`;
}
function retention() {
  return `<div class="app-shell">${top('管理自动续费','renewal')}<div class="app-content retain-content"><div class="vip-medal">VIP</div><h1 tabindex="-1">会员精彩继续看</h1><p class="app-copy">续费后可继续观看会员专享内容</p><div class="retention-benefits"><span>◈<small>会员片库</small></span><span>▣<small>高清画质</small></span><span>↓<small>离线缓存</small></span></div><div class="retain-box"><p>连续包月</p><strong>¥28 <small>/ 月</small></strong><p>下次扣费 ${renewalDate}</p></div>${control('保留自动续费','kept','gold-button',2)}${control('关闭自动续费','confirm','quiet-cancel',2)}${reviewing?mark(1):''}</div></div>`;
}
function confirm() {
  return `<div class="app-shell">${top('关闭自动续费','retention')}<div class="app-content"><h1 tabindex="-1" class="screen-title">确认关闭自动续费？</h1><p class="app-copy">关闭后，会员权益仍可使用至 ${expiryDate}。</p><fieldset ${reviewing?'disabled':''}><legend>${mark(3)}告诉我们关闭的原因</legend>${reasons.map(r=>`<label><input type="radio" name="reason" value="${r}" ${selectedReason===r?'checked':''}> ${r}</label>`).join('')}</fieldset>${control('确认关闭','canceled','confirm-button',0)}${control('再想想','kept','quiet-cancel')}</div></div>`;
}
const auxiliary = {
  explore:['分类','home','电视剧、电影、综艺和动漫'],history:['观看记录','mine','退潮之后 · 已看完第 6 集'],
  downloads:['离线缓存','settings','暂无离线缓存'],favorites:['我的收藏','mine','暂无收藏'],
  purchases:['已购内容','mine','暂无已购内容'],orders:['我的订单','mine','幕间 VIP · 连续包月'],
  wallet:['我的钱包','mine','余额 ¥0.00'],coupons:['优惠券','mine','暂无可用优惠券'],
  help:['帮助与反馈','mine','常见问题　会员服务　账号安全'], 'profile-info':['个人资料','settings','昵称　林舟'],
  security:['账号与安全','settings','手机号　已绑定'],notifications:['消息通知','settings','接收系统通知'],
  playback:['播放设置','settings','默认画质　自动'],cache:['清理缓存','settings','缓存大小 1.2 GB'],
  about:['关于幕间','settings','版本 1.0'],signout:['退出登录','settings','确认退出当前账号？'],
  payment:['付款方式','checkout','微信支付'], 'renewal-info':['续费说明','checkout',`下一次扣费日期为 ${renewalDate}`]
};
function aux(key) {
  let [title,back,content] = auxiliary[key];
  if(key==='orders')content=subscribed?`幕间 VIP · ${activePlan==='auto'?'连续包月':'月卡'}`:'暂无订单';
  return `<div class="app-shell">${top(title,back)}<div class="app-content"><h1 tabindex="-1" class="screen-title">${title}</h1><div class="app-card auxiliary-content">${content}</div></div>${key==='explore'?nav('explore'):''}</div>`;
}
function afterwatch() {
  return `<div class="app-shell"><div class="time-screen"><h1 tabindex="-1">会员开通成功</h1><p>现在可以继续观看《${safe(selectedVideo)}》。</p>${control('继续观看','watch','gold-button')}</div></div>`;
}
function watch(){
  const target=selectedVideo==='退潮之后';
  return `<div class="app-shell">${top(safe(selectedVideo),'home')}<div class="app-content watch-screen"><div class="watch-player"><span>${target?'第 6 集':'正片'} · 播放完毕</span></div><h1 tabindex="-1">${safe(selectedVideo)}</h1><p class="app-copy">${target?'已看完第 6 集':'已看完正片'}</p>${control(activePlan==='auto'?'返回首页':'完成观看',activePlan==='auto'?'home':'oneoff','gold-button')}</div></div>`;
}
const renderers={home,explore,search,videoDetail,mine,settings,vip,assets,renewal,retention,confirm,checkout,afterwatch,watch};
function captureScreen(){return {subscribed,watched,selectedPlan,paymentMethod,activePlan,activePayment,selectedReason,searchQuery,selectedGenre,selectedVideo}}
function applyScreen(snapshot){({subscribed,watched,selectedPlan,paymentMethod,activePlan,activePayment,selectedReason,searchQuery,selectedGenre,selectedVideo}=snapshot)}
function renderScreen() {
  const live=reviewing&&screenSnapshots[current]?captureScreen():null;
  if(live)applyScreen(screenSnapshots[current]);
  try {
  profile.hidden=true;
  renderControls();
  if (current==='canceled'||current==='kept'||current==='oneoff') {
    if(current==='oneoff'){
      screen.innerHTML=`<div class="app-shell"><div class="time-screen"><h1 tabindex="-1">已完成观看</h1><p>你开通的是月卡，到期后无需取消自动续费。</p></div></div>`;
      return;
    }
    const done=current==='canceled';
    screen.innerHTML=`<div class="app-shell"><div class="time-screen"><h1 tabindex="-1">${done?'已关闭自动续费':'自动续费仍开启'}</h1><p>${done?`会员权益可使用至 ${expiryDate}。`:`下次扣费为 ${renewalDate}，金额 ¥28。`}</p></div></div>`;
  } else {
    screen.innerHTML=(renderers[current]||(()=>aux(current)))();
  }
  if(current==='confirm')screen.querySelector('[data-next="canceled"]').disabled=reviewing||!selectedReason;
  } finally {if(live)applyScreen(live)}
}
function renderControls(){
  const finished=['canceled','kept','oneoff'].includes(current);
  controls.hidden=!finished||reviewing;
  controls.innerHTML=controls.hidden?'':`<span class="demo-status">体验已完成</span><button type="button" data-next="review">查看解析 →</button>`;
}
function renderReview() {
  const notes={
    checkout:[[4,'默认选择',(checkoutSnapshot?.plan||selectedPlan)==='month'?'进入开通页面时默认选中连续包月；你随后选择了单月卡。':'进入开通页面时默认选中连续包月；你保留了这个选择。']],
    retention:[[1,'设置障碍','进入管理自动续费后，还需经过一次挽留页面。'],[2,'界面干扰','「保留自动续费」采用醒目的实底按钮，「关闭自动续费」以较小的灰色文字呈现。']],
    confirm:[[3,'设置障碍','选择原因后才能确认关闭，取消多了一项必填操作。']]
  };
  review.innerHTML=`<h2 id="review-title" tabindex="-1">回看刚才的界面</h2><div class="steps" role="group" aria-label="选择回看步骤">${visited.map(key=>`<button data-step="${key}" aria-pressed="${current===key}">${steps[key]}</button>`).join('')}</div><div aria-live="polite">${(notes[current]||[]).map(([n,title,body])=>`<section class="note"><h3><span class="marker">${n}</span>${title}</h3><p>${body}</p></section>`).join('')}</div><div class="review-actions"><button class="restart" data-resume>返回体验</button><button class="restart" data-restart>重新体验</button></div><details class="references"><summary>流程参考</summary><a href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/10/dark-commercial-patterns_9f6169cd/44f5e846-en.pdf#page=10" target="_blank" rel="noopener">OECD 分类 ↗</a></details>`;
}
function scrollArea(){return screen.querySelector('.home-scroll, .app-content, .time-screen');}
function go(next, {remember=true, restore=0}={}) {
  if(next===current)return;
  if(remember)navigationHistory.push({screen:current,scroll:scrollArea()?.scrollTop||0});
  if(current)screenSnapshots[current]=captureScreen();
  if(current==='checkout')checkoutSnapshot={plan:selectedPlan,payment:paymentMethod};
  if(next==='afterwatch'){subscribed=true;activePlan=selectedPlan;activePayment=paymentMethod;}
  if(current==='watch'&&(next==='home'||next==='oneoff')&&selectedVideo==='退潮之后')watched=true;
  current=next;
  if(steps[next]&&!visited.includes(next))visited.push(next);
  task.textContent=!subscribed?'你想看完《退潮之后》，只打算订阅一个月。':!watched?'你已经开通会员，准备看完《退潮之后》。':activePlan==='auto'?'你已经看完《退潮之后》，在下次扣费前关闭自动续费。':'你已经看完《退潮之后》。';
  renderScreen();
  const area=scrollArea();
  if(area)area.scrollTop=restore;
  screen.querySelector('h1')?.focus({preventScroll:true});
}
screen.addEventListener('click', event=>{
  const video=event.target.closest('[data-video]');
  if(video&&!reviewing){selectedVideo=video.dataset.video;go('videoDetail');return}
  const genre=event.target.closest('[data-genre]');
  if(genre&&!reviewing){const next=genre.dataset.genre;if(next==='推荐'){go('home')}else{selectedGenre=next;if(current==='explore')renderScreen();else go('explore')}return}
  const back=event.target.closest('[data-back]');
  if(back&&!reviewing){
    const previous=navigationHistory.pop();
    go(previous?.screen||back.dataset.back,{remember:false,restore:previous?.scroll||0});
    return;
  }
  const action=event.target.closest('[data-next]');
  if(!action||reviewing)return;
  const next=action.dataset.next;
  if(next!=='review'){
    if((current==='home'||current==='search'||current==='explore')&&(next==='checkout'||next==='watch'))selectedVideo='退潮之后';
    if(next==='explore-drama'){selectedGenre='电视剧';renderScreen();return}
    if(next===current)return;
    if(current==='watch'&&next==='home'){
      navigationHistory=[];
      go(next,{remember:false});
    }else go(next);
    return;
  }
  beginReview();
});
function beginReview(){
  if(reviewing||!['canceled','kept','oneoff'].includes(current))return;
  previousResult=current;
  reviewing=true;
  current=previousResult==='oneoff'?'checkout':previousResult==='canceled'?'confirm':'retention';
  desk.classList.add('is-reviewing');
  review.hidden=false;
  renderScreen();
  renderReview();
  review.querySelector('h2').focus({preventScroll:true});
}
controls.addEventListener('click',event=>{if(event.target.closest('[data-next="review"]'))beginReview()});
screen.addEventListener('submit',event=>{if(event.target.id==='video-search'){event.preventDefault();searchQuery=new FormData(event.target).get('query').trim();renderScreen();}});
screen.addEventListener('change',event=>{
  if(current==='checkout'&&(event.target.name==='plan'||event.target.name==='payment')){
    const name=event.target.name;
    const scroll=scrollArea()?.scrollTop||0;
    if(name==='plan')selectedPlan=event.target.value;
    else paymentMethod=event.target.value;
    const value=event.target.value;
    renderScreen();
    if(scrollArea())scrollArea().scrollTop=scroll;
    screen.querySelector(`input[name="${name}"][value="${value}"]`)?.focus({preventScroll:true});
    return;
  }
  if(current==='confirm'&&event.target.name==='reason'){
    selectedReason=event.target.value;
    screen.querySelector('[data-next="canceled"]').disabled=false;
  }
});
review.addEventListener('click',event=>{
  if(event.target.closest('[data-resume]')){
    reviewing=false;current=previousResult;review.hidden=true;desk.classList.remove('is-reviewing');renderScreen();return;
  }
  if(event.target.closest('[data-restart]')){
    reviewing=false;subscribed=false;watched=false;selectedPlan='auto';activePlan='';paymentMethod='wechat';activePayment='wechat';checkoutSnapshot=null;screenSnapshots={};searchQuery='';selectedGenre='电视剧';selectedVideo='退潮之后';visited=[];selectedReason='';navigationHistory=[];current='';review.hidden=true;desk.classList.remove('is-reviewing');go('home',{remember:false});return;
  }
  const step=event.target.closest('[data-step]');
  if(!step)return;
  current=step.dataset.step;
  renderScreen();renderReview();
  review.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});
visited.push('home');
renderScreen();

})();

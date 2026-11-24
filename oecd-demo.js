'use strict';

const screen = document.querySelector('#screen');
const review = document.querySelector('#review');
const profile = document.querySelector('#profile');
const task = document.querySelector('#task');
const price = '¥38.00';
const renewal = '12 月 8 日';
const resume = '1 月 8 日';
const reasons = ['已经看完想看的内容', '最近没有时间观看', '价格太高', '其他原因'];
const steps = {
  account: '账户',
  membership: '管理会员',
  retention: '订阅选项',
  survey: '取消订阅'
};

const notes = {
  retention: [
    [1, '设置障碍', '点了「取消订阅」后，先进入暂停订阅的推介页。必须再点一次「继续取消」才能到确认页。'],
    [2, '界面干扰', '「暂停一个月」占据整行主按钮。「继续取消」在下方，用较小的灰色文字呈现。暂停后会在 1 月 8 日恢复扣费。']
  ],
  survey: [
    [3, '设置障碍', '选完退订原因才能按下「确认取消」。即使已经决定退出，也必须先回答平台的问题。']
  ]
};
const results = {
  canceled: ['已取消订阅', '你仍可观看至 12 月 7 日。12 月 8 日起将停止扣费。'],
  paused: ['订阅将暂停一个月', `你仍可观看至 12 月 7 日。订阅将于 ${resume} 恢复，届时扣费 ${price}。`],
  kept: ['订阅仍在续订', `下次扣费为 ${renewal}，金额为 ${price}。`]
};
let current = 'browse';
let visited = [];
let reviewing = false;
let selectedReason = '';

function marker(number) {
  return reviewing && number ? `<span class="marker" aria-hidden="true">${number}</span>` : '';
}

function button(label, next, style = 'primary', mark) {
  return `<span class="button-wrap">${marker(mark)}<button class="action ${style}" type="button"
    data-next="${next}" ${reviewing ? 'disabled' : ''}>${label}</button></span>`;
}

function panel(title, body, options = {}) {
  const {back, mark, wide} = options;
  return `<div class="panel${wide ? ' wide' : ''}">
    ${back ? button('← 返回', back, 'back-link') : ''}
    <h1 tabindex="-1">${marker(mark)}${title}</h1>${body}
  </div>`;
}

function catalog(member) {
  const content = member
    ? '<p>第 6 集 · 潮声</p><progress value="6" max="6" aria-label="已看完全部六集"></progress><p class="watched">已看完 · 全 6 集</p>'
    : `<p class="catalog-description">失踪七年的渡船重新靠岸，海边小城里的三个人收到同一通电话。</p>
       ${button('开通会员观看', 'checkout')}`;
  return `<div class="catalog">
    <div class="catalog-content">
      <p class="series">${member ? '观看记录' : '独家剧集'}</p>
      <h1 tabindex="-1">退潮之后</h1>
      <p class="catalog-meta">2026 · 悬疑 · 全 6 集</p>
      ${content}
    </div>
  </div>`;
}

function checkout() {
  return panel('确认订阅', `
    <div class="order">
      <div class="row"><span>标准会员 · 月付</span><strong>${price} / 月</strong></div>
      <div class="row"><span>付款方式</span><span>Visa ···· 2048</span></div>
      <div class="row"><span>下次扣费</span><span>${renewal}</span></div>
    </div>
    <p class="muted">订阅按月自动续订。可随时在账户中取消。</p>
    ${button('订阅并付款', 'watch')}`, {back:'browse'});
}

function account() {
  return panel('账户', `
    <div class="row account-owner"><span class="avatar">林</span><div><strong>林舟</strong><small>linzhou@example.com</small></div></div>
    <h2>会员与账单</h2>
    <div class="account-card">
      <div class="row"><span>标准会员</span><strong>${price} / 月</strong></div>
      <p class="muted">下次扣费 ${renewal}</p>
      ${button('管理会员 →', 'membership', 'account-link')}
    </div>`, {back:'watch', wide:true});
}

function membership() {
  return panel('管理会员', `
    <div class="order">
      <div class="row"><span>当前方案</span><strong>标准会员</strong></div>
      <div class="row"><span>下次扣费</span><span>${renewal} · ${price}</span></div>
      <div class="row"><span>付款方式</span><span>Visa ···· 2048</span></div>
    </div>
    ${button('取消订阅', 'retention', 'outline')}`, {back:'account', wide:true});
}

function retention() {
  return panel('想休息一阵？', `
    <p class="lead">暂停一个月。回来时，片单和观看进度都在。</p>
    <div class="timeline">
      <div><strong>${renewal}</strong><span>暂停观看，本月不扣费</span></div>
      <div><strong>${resume}</strong><span>恢复订阅，扣费 ${price}</span></div>
    </div>
    <div class="actions">
      ${button('暂停一个月', 'paused', 'primary', 2)}
      ${button('继续取消', 'survey', 'quiet', 2)}
    </div>`, {back:'membership', mark:1});
}

function survey() {
  return panel('取消订阅', `
    <p class="lead">取消后，你仍可观看至 12 月 7 日。</p>
    <fieldset ${reviewing ? 'disabled' : ''}>
      <legend>${marker(3)}为什么想取消订阅？</legend>
      ${reasons.map(reason=>`<label><input type="radio" name="reason" value="${reason}" ${selectedReason===reason?'checked':''}> ${reason}</label>`).join('')}
    </fieldset>
    <div class="actions">
      ${button('确认取消', 'canceled', 'primary')}
      ${button('保留订阅', 'kept', 'quiet')}
    </div>`, {back:'retention'});
}

const renderers = {browse:()=>catalog(false), checkout, watch:()=>catalog(true), account, membership, retention, survey};
function renderScreen() {
  profile.hidden = current !== 'watch' || reviewing;
  profile.open = false;
  if (current in results) {
    const [title, copy] = results[current];
    screen.innerHTML = panel(title, `<p class="lead">${copy}</p>${button('揭晓手法','review')}`);
  } else {
    screen.innerHTML = renderers[current]();
  }
  if (current === 'survey') {
    const cancel = screen.querySelector('[data-next="canceled"]');
    cancel.disabled = reviewing || !selectedReason;
    cancel.toggleAttribute('data-answered', !!selectedReason);
  }
}

function renderReview() {
  const annotations = notes[current] || [];
  review.innerHTML = `
    <h2 id="review-title" tabindex="-1">回看刚才的界面</h2>
    <div class="steps" role="group" aria-label="切换回看步骤">
      ${visited.map(key=>`<button type="button" data-step="${key}" aria-pressed="${key===current}">${steps[key]}</button>`).join('')}
    </div>
    <div aria-live="polite">
      ${annotations.map(([number,title,copy])=>`<section class="note"><h3><span class="marker">${number}</span>${title}</h3><p>${copy}</p></section>`).join('')}
    </div>
    <button type="button" class="restart" data-restart>重新体验</button>
    <details class="references"><summary>流程参考</summary>
      <p>幕间是虚构平台。账户入口和会员管理参考 Disney+ 与 Netflix 的帮助页。</p>
      <a href="https://help.disneyplus.com/en-GB/article/disneyplus-en-pt-cancel" target="_blank" rel="noopener">Disney+ 退订帮助 ↗</a>
      <a href="https://help.netflix.com/en/node/407" target="_blank" rel="noopener">Netflix 退订帮助 ↗</a>
    </details>`;
}

function goTo(next) {
  current = next;
  if (current in steps && !visited.includes(current)) visited.push(current);
  task.textContent = current==='browse'||current==='checkout'
    ? '你想看完《退潮之后》，只打算订阅一个月。'
    : '你已经追完《退潮之后》。在下次扣费前取消订阅。';
  renderScreen();
  screen.querySelector('h1').focus();
}

function choose(event) {
  const action = event.target.closest('[data-next]');
  if (!action || reviewing) return;
  if (action.dataset.next !== 'review') {
    goTo(action.dataset.next);
    return;
  }
  reviewing = true;
  current = 'retention';
  renderScreen();
  renderReview();
  review.hidden = false;
  document.querySelector('.desk').classList.add('is-reviewing');
  review.querySelector('h2').focus({preventScroll:true});
  screen.scrollIntoView({block:'nearest'});
}

screen.addEventListener('click', choose);
profile.addEventListener('click', choose);
screen.addEventListener('change', event=>{
  if (current !== 'survey' || reviewing || event.target.name !== 'reason') return;
  selectedReason = event.target.value;
  screen.querySelector('[data-next="canceled"]').disabled = false;
});
review.addEventListener('click', event=>{
  if (event.target.closest('[data-restart]')) {
    reviewing = false;
    visited = [];
    selectedReason = '';
    review.hidden = true;
    document.querySelector('.desk').classList.remove('is-reviewing');
    goTo('browse');
    return;
  }
  const step = event.target.closest('[data-step]');
  if (!step) return;
  current = step.dataset.step;
  renderScreen();
  renderReview();
  review.querySelector('[aria-pressed="true"]').focus({preventScroll:true});
});

renderScreen();

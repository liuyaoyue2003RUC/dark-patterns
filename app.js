'use strict';
(() => {
const {escape:e,safeURL,normalize,parseBackup,filterRecords,kinds}=window.AtlasCore;
const KEY='choice-atlas:public-favorites:v1';
const meta={issue:['研究问题'],example:['实例'],concept:['概念'],all:['全部资料'],type:['暗黑模式类型'],case:['案例'],paper:['文献'],law:['法律规范'],note:['笔记'],saved:['收藏']};
const labels={type:'模式类型',case:'案例',paper:'文献',law:'规范',note:'笔记'};
const icons={plus:'<path d="M12 5v14M5 12h14"/>',home:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',all:'<path d="M4 5h16v15H4zM8 2v5M16 2v5M4 10h16"/>',type:'<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',case:'<path d="M3 7h7l2-3h9v16H3zM3 10h18"/>',paper:'<path d="M12 6c-3-3-7-3-10-2v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-4-1-7 0-10 2Zm0 0v15"/>',law:'<path d="M12 3v17M6 21h12M4 7h16M6 7l-4 7h8L6 7Zm12 0-4 7h8l-4-7Z"/>',note:'<path d="M14 3H4v18h16V11M10 14l1-5 7-7 4 4-7 7-5 1Z"/>',saved:'<path d="M6 3h12v18l-6-4-6 4V3Z"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>'};
const icon=name=>`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name]||icons.all}</svg>`;
const main=document.querySelector('main'),editor=document.querySelector('#editor-dialog'),utility=document.querySelector('#utility-dialog'),peek=document.querySelector('#peek-dialog');
const reading = window.ATLAS_READING_NOV || {papers:[], records:[], additions:{}, references:{}, figures:{}, citations:{}, lawLevels:{}};
const nine = window.ATLAS_READING_20261124 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...nine.papers);
reading.records.push(...nine.records);
for (const [id, values] of Object.entries(nine.references)) {
  reading.references[id] = [...new Set([...(reading.references[id]||[]), ...values])];
}
for (const [id, values] of Object.entries(nine.citations)) {
  reading.citations[id] = [...(reading.citations[id]||[]), ...values];
}
for (const [id, figure] of Object.entries(nine.figures)) {
  const prior=reading.figures[id];
  if (prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])];
  else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,nine.lawLevels);
const ten = window.ATLAS_READING_TEN_20261124 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...ten.papers);
reading.records.push(...ten.records);
for (const [id, values] of Object.entries(ten.references)) {
  reading.references[id] = [...new Set([...(reading.references[id]||[]), ...values])];
}
for (const [id, values] of Object.entries(ten.citations)) {
  reading.citations[id] = [...(reading.citations[id]||[]), ...values];
}
for (const [id, figure] of Object.entries(ten.figures)) {
  const prior=reading.figures[id];
  if (prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])];
  else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,ten.lawLevels);
const batchD25 = window.ATLAS_READING_D25 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...batchD25.papers);
reading.records.push(...batchD25.records);
for(const [id,values] of Object.entries(batchD25.references)) reading.references[id]=[...new Set([...(reading.references[id]||[]),...values])];
for(const [id,values] of Object.entries(batchD25.citations)) reading.citations[id]=[...(reading.citations[id]||[]),...values];
for(const [id,figure] of Object.entries(batchD25.figures)) {
 const prior=reading.figures[id];
 if(prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])]; else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,batchD25.lawLevels);
const batchA25 = window.ATLAS_READING_A25 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...batchA25.papers);
reading.records.push(...batchA25.records);
for(const [id,values] of Object.entries(batchA25.references)) reading.references[id]=[...new Set([...(reading.references[id]||[]),...values])];
for(const [id,values] of Object.entries(batchA25.citations)) reading.citations[id]=[...(reading.citations[id]||[]),...values];
for(const [id,figure] of Object.entries(batchA25.figures)) {
 const prior=reading.figures[id];
 if(prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])]; else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,batchA25.lawLevels);
const batchB25 = window.ATLAS_READING_B25 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...batchB25.papers);
reading.records.push(...batchB25.records);
for(const [id,values] of Object.entries(batchB25.references)) reading.references[id]=[...new Set([...(reading.references[id]||[]),...values])];
for(const [id,values] of Object.entries(batchB25.citations)) reading.citations[id]=[...(reading.citations[id]||[]),...values];
for(const [id,figure] of Object.entries(batchB25.figures)) {
 const prior=reading.figures[id];
 if(prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])]; else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,batchB25.lawLevels);
const batchC25 = window.ATLAS_READING_C25 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...batchC25.papers);
reading.records.push(...batchC25.records);
for(const [id,values] of Object.entries(batchC25.references)) reading.references[id]=[...new Set([...(reading.references[id]||[]),...values])];
for(const [id,values] of Object.entries(batchC25.citations)) reading.citations[id]=[...(reading.citations[id]||[]),...values];
for(const [id,figure] of Object.entries(batchC25.figures)) {
 const prior=reading.figures[id];
 if(prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])]; else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,batchC25.lawLevels);
const batchE25 = window.ATLAS_READING_E25 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...batchE25.papers);
reading.records.push(...batchE25.records);
for(const [id,values] of Object.entries(batchE25.references)) reading.references[id]=[...new Set([...(reading.references[id]||[]),...values])];
for(const [id,values] of Object.entries(batchE25.citations)) reading.citations[id]=[...(reading.citations[id]||[]),...values];
for(const [id,figure] of Object.entries(batchE25.figures)) {
 const prior=reading.figures[id];
 if(prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])]; else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,batchE25.lawLevels);
const batchF25 = window.ATLAS_READING_F25 || {papers:[],records:[],additions:{},references:{},citations:{},figures:{},lawLevels:{}};
reading.papers.push(...batchF25.papers);
reading.records.push(...batchF25.records);
for(const [id,values] of Object.entries(batchF25.references)) reading.references[id]=[...new Set([...(reading.references[id]||[]),...values])];
for(const [id,values] of Object.entries(batchF25.citations)) reading.citations[id]=[...(reading.citations[id]||[]),...values];
for(const [id,figure] of Object.entries(batchF25.figures)) {
 const prior=reading.figures[id];
 if(prior) prior.extra=[...(prior.extra||[]),figure,...(figure.extra||[])]; else reading.figures[id]=figure;
}
Object.assign(reading.lawLevels,batchF25.lawLevels);
Object.assign(reading.figures,(window.ATLAS_EXCERPT_REVIEW||{}).figures||{});
for(const fix of ((window.ATLAS_EXCERPT_REVIEW||{}).citationRevisions||[])){
 const entries=reading.citations[fix.id]||[];
 for(const entry of entries){
  if(entry.paper===fix.paper && JSON.stringify(entry.pages)===JSON.stringify(fix.pages) && (entry.excerpt||'').trim()===fix.quote){entry.excerpt=fix.new;if(fix.newPages)entry.pages=fix.newPages;}
 }
}

const catalogCitations=reading.citations['example-f25-catalog9']||(reading.citations['example-f25-catalog9']=[]);
if(!catalogCitations.some(item=>item.paper==='paper-f25-s0071'&&(item.pages||[]).includes(11)))catalogCitations.push({paper:'paper-f25-s0071',pages:[11],excerpt:'The second limitation concerns the evaluation of the catalog with representatives of the target audience: the study involved only HCI professionals, selected for convenience, and did not involve representatives of the general public.',text:'研究者邀请七名具有 HCI 经验的专业人士体验目录，并通过问卷和焦点小组收集反馈。',urls:[],short:'Baroni、Pereira（2024）'});
const paperArchives = [...(window.ATLAS_PAPER_ARCHIVES || []), ...reading.papers];
const readingPapers = new Map(reading.papers.map(p => [p.id, p]));
const paperDefaults=paperArchives.map(p=>normalize({id:p.id,kind:'paper',title:p.title,source:p.authors+' · '+p.year,url:p.url,region:'通用'}));
let peekStack=[];
const isQuestion=r=>r?.kind==='note'&&r.tags.includes('研究问题');
const isExample=r=>r?.kind==='note'&&r.tags.includes('实例');
const isConcept=r=>r?.kind==='note'&&r.tags.includes('概念');
const questionGroups=[
  ['concept','概念与边界'],['harm','损害与评价'],['research','识别与研究方法'],['law','法律规制'],['power','数字权力'],['other','其他问题']
];
const conceptGroups=[
  ['scope','界定与分类'],
  ['interface','界面设计手法'],
  ['cognition','认知与决策'],
  ['autonomy','选择干预与自主性'],
  ['privacy','隐私与同意'],
  ['harm','损害与福利'],
  ['law','消费交易与法律规制'],
  ['methods','研究方法'],
  ['other','待归类']
];
function conceptGroup(r){return conceptGroups.some(([key])=>key===r.conceptCategory)?r.conceptCategory:'other';}
const defaultQuestionGroups={
  'research-question-dark-pattern-definitions':'concept','research-question-dark-pattern-classification':'concept',
  'research-question-noncognitive-dark-patterns':'concept','research-question-dark-patterns-vs-antipatterns':'concept',
  'research-question-designer-intention':'concept','research-question-marketing-vs-dark-patterns':'concept',
  'research-question-dark-pattern-normative-grounds':'harm','research-question-individual-public-harm':'harm',
  'research-question-dark-pattern-harm-types':'harm','research-question-local-overall-interests':'harm','research-question-beneficial-design':'harm',
  'research-question-dark-pattern-measurement':'research','research-question-user-recognition':'research',
  'research-question-adaptive-regulation':'law','research-question-ucpd-classification':'law',
  'research-question-digital-power-regulation':'power','research-question-multidimensional-digital-power':'power'
};
function questionGroup(r){return questionGroups.some(([key])=>key===r.questionCategory)?r.questionCategory:defaultQuestionGroups[r.id]||'other';}
const exampleTypes=['界面与平台做法','实验与实证研究','调查与统计数据','制度设计方案'];
const exampleTypeFor=r=>r.tags.find(t=>exampleTypes.includes(t))||(r.id==='example-shopping-deceptive-countdowns'?'调查与统计数据':'界面与平台做法');

const exampleTopicGroups=['订阅与退订','个人信息与隐私','界面选项与用户选择','价格与消费','识别与分布','平台治理与竞争','个性化与注意力'];
const exampleTopicsById={
  'study-isola-systematic-review':['识别与分布'],
  'example-state-social-media-laws':['平台治理与竞争'],
  'example-facebook-privacy-vote':['平台治理与竞争','个人信息与隐私'],
  'example-facebook-oversight-board':['平台治理与竞争'],
  'example-savage-fenty-cancellation':['订阅与退订'],
  'example-huffpost-cookie-refusal':['个人信息与隐私','界面选项与用户选择'],
  'example-virgin-active-checkboxes':['个人信息与隐私','界面选项与用户选择'],
  'example-shopping-deceptive-countdowns':['价格与消费','识别与分布'],
  'example-mcafee-accept-risk':['订阅与退订','界面选项与用户选择'],
  'example-trump-recurring-donations':['价格与消费','界面选项与用户选择'],
  'example-messenger-contact-sharing':['个人信息与隐私','界面选项与用户选择'],
  'example-hover-and-hide-antipattern':['界面选项与用户选择'],
  'example-psn-recurring-subscription':['订阅与退订'],
  'example-sports-direct-magazine':['价格与消费'],
  'example-figma-edit-sharing':['价格与消费','界面选项与用户选择'],
  'example-nyt-call-to-cancel':['订阅与退订'],
  'example-ding-ride-hailing':['平台治理与竞争'],
  'example-ding-ott-telecom':['平台治理与竞争'],
  'example-ding-short-video-recommendations':['个性化与注意力'],
  'example-mathur-amazon-confirmshaming':['订阅与退订','界面选项与用户选择'],
  'study-luguri-identity-theft':['界面选项与用户选择','价格与消费'],
  'study-nouwens-cookie-experiment':['个人信息与隐私','界面选项与用户选择'],
  'survey-mathur-shopping-2019':['价格与消费','识别与分布'],
  'survey-nouwens-consent':['个人信息与隐私','识别与分布'],
  'survey-utz-cookie-notices':['个人信息与隐私','识别与分布'],
  'survey-digeronimo-apps':['识别与分布'],
  'survey-soe-cookie-news':['个人信息与隐私','识别与分布'],
  'example-timms-gambling-reels':['个性化与注意力','界面选项与用户选择'],
  'example-mildner-facebook-signup':['个人信息与隐私','界面选项与用户选择'],
  'example-mildner-instagram-contacts':['个人信息与隐私','界面选项与用户选择'],
  'example-mildner-tiktok-ads':['个人信息与隐私','个性化与注意力'],
  'example-mildner-twitter-profile':['界面选项与用户选择'],
  'example-mildner-facebook-skip':['个人信息与隐私','界面选项与用户选择'],
  'example-mildner-twitter-follow':['界面选项与用户选择'],
  'study-mildner-cognitive-walkthrough':['识别与分布'],
  'study-mildner-user-survey':['识别与分布','界面选项与用户选择']
};
function classifyExample(r){
  if(!isExample(r))return r;
  let result={...r,tags:r.tags.some(t=>exampleTypes.includes(t))?r.tags:[...r.tags,exampleTypeFor(r)],exampleTopics:Array.isArray(r.exampleTopics)?r.exampleTopics:[...(exampleTopicsById[r.id]||[])]};
  const enrichment=(window.ATLAS_EXAMPLE_ENRICHMENTS||{})[r.id];
  if(enrichment&&!r.exampleEnrichmentVersion){
    const fullBody=r.body===enrichment.original&&enrichment.replacement?enrichment.replacement:r.body.includes(enrichment.addition)?r.body:[r.body,enrichment.addition].filter(Boolean).join('\n\n');
    result={...result,body:fullBody,en:r.en||enrichment.date||'',exampleEnrichmentVersion:1};
  }
  return result;
}


const exampleTitleUpdates={
  "example-state-social-media-laws": [
    "美国两州：社交平台观点歧视禁令",
    "美国两州立法限制社交平台基于观点封禁用户",
    "美国两州立法限制社交平台基于观点封禁用户",
    "美国德州与佛州立法规制社交平台的内容管理"
  ],
  "example-facebook-privacy-vote": [
    "Facebook：隐私政策用户投票",
    "Facebook 曾就隐私政策发起用户投票",
    "Facebook 曾就隐私政策发起用户投票",
    "Facebook 曾就隐私政策发起用户投票"
  ],
  "example-facebook-oversight-board": [
    "Facebook：监督委员会",
    "Facebook 设立监督委员会审查平台内容决定",
    "Facebook 设立监督委员会审查平台内容决定",
    "Facebook 设立监督委员会审查平台内容决定"
  ],
  "example-savage-fenty-cancellation": [
    "Savage X Fenty：网上开通、电话退订",
    "Savage X Fenty 会员可在线开通，退订需打电话",
    "Savage X Fenty 会员可在线开通，退订需打电话",
    "Savage X Fenty 会员可在线开通，退订需打电话"
  ],
  "example-huffpost-cookie-refusal": [
    "HuffPost：Cookie 同意与拒绝的操作不对称",
    "HuffPost 的 Cookie 弹窗：同意一步，拒绝需经过七页",
    "HuffPost 的 Cookie 弹窗让用户一键同意，拒绝需经过七个页面",
    "HuffPost 的 Cookie 弹窗让用户一键同意，拒绝需经过七个页面"
  ],
  "example-virgin-active-checkboxes": [
    "Virgin Active：含义相反的两个营销复选框",
    "Virgin Active 两个营销复选框，取消勾选的含义相反",
    "Virgin Active 两个营销复选框含义相反，拒绝时需一个勾选、一个取消",
    "Virgin Active 两个营销复选框含义相反，拒绝时需一个勾选、一个取消"
  ],
  "example-shopping-deceptive-countdowns": [
    "购物网站：虚假倒计时",
    "393 个购物倒计时中，157 个到期后重置或优惠继续",
    "研究者发现 393 个购物倒计时中，157 个到期后重置或优惠继续",
    "研究者发现 393 个购物倒计时中，157 个到期后重置或优惠继续"
  ],
  "example-mcafee-accept-risk": [
    "McAfee：续订与“接受风险”",
    "McAfee 续订弹窗将不续订表述为“接受风险”",
    "McAfee 续订弹窗将不续订表述为“接受风险”",
    "McAfee 续订弹窗将不续订表述为“接受风险”"
  ],
  "example-trump-recurring-donations": [
    "特朗普竞选活动：预选每月定期捐款",
    "特朗普竞选捐款页面预选每月定期捐款",
    "特朗普竞选捐款页面预选每月定期捐款",
    "特朗普竞选捐款页面预选每月定期捐款"
  ],
  "example-messenger-contact-sharing": [
    "Facebook Messenger：通讯录共享提示",
    "Messenger 请求共享通讯录，“OK”看似唯一选项",
    "Messenger 请求访问通讯录，界面将“OK”呈现为唯一有效选项",
    "Messenger 请求访问通讯录，界面将“OK”呈现为唯一有效选项"
  ],
  "example-hover-and-hide-antipattern": [
    "悬停后隐藏：难以点击的操作链接",
    "鼠标移向操作链接时，悬停显示的链接又消失",
    "鼠标移向操作链接时，悬停显示的链接又消失",
    "鼠标移向操作链接时，悬停显示的链接又消失"
  ],
  "example-psn-recurring-subscription": [
    "PlayStation Network：默认续订与取消障碍",
    "PlayStation 订阅默认续费，取消需经过多层菜单",
    "PlayStation 将订阅设为自动续费，用户需经过多层菜单才能取消",
    "PlayStation 将订阅设为自动续费，用户需经过多层菜单才能取消"
  ],
  "example-sports-direct-magazine": [
    "Sports Direct：购物车自动加入杂志",
    "Sports Direct 在购物车中自动加入 1 英镑杂志",
    "Sports Direct 在购物车中自动加入 1 英镑杂志",
    "Sports Direct 在购物车中自动加入 1 英镑杂志"
  ],
  "example-figma-edit-sharing": [
    "Figma：共享编辑权限与额外费用",
    "Figma 分享编辑权限后产生费用，界面未说明",
    "Figma 共享编辑权限会产生额外费用，分享界面未作提示",
    "Figma 共享编辑权限会产生额外费用，分享界面未作提示"
  ],
  "example-nyt-call-to-cancel": [
    "《纽约时报》：电话取消订阅",
    "《纽约时报》订阅宣传随时取消，退订却需致电",
    "《纽约时报》称订阅可随时取消，用户退订时需致电客服",
    "《纽约时报》数字订阅可在线开通，退订需联系客户服务"
  ],
  "example-ding-ride-hailing": [
    "网约车平台与传统出租车竞争",
    "网约车与出租车竞争：车辆准入和司机考核标准不同",
    "网约车与出租车适用不同的车辆准入和司机考核标准",
    "网约车与出租车适用不同的车辆准入和司机考核标准"
  ],
  "example-ding-ott-telecom": [
    "WhatsApp、Skype、微信与传统电信服务竞争",
    "WhatsApp、Skype、微信在短信和通话领域与电信商竞争",
    "WhatsApp、Skype、微信在短信和通话领域与电信商竞争",
    "WhatsApp、Skype、微信在短信和通话领域与电信商竞争"
  ],
  "example-ding-short-video-recommendations": [
    "短视频平台的个性化内容推送",
    "短视频平台根据用户行为推送个性化内容",
    "短视频平台根据用户行为推送个性化内容",
    "短视频平台根据用户行为推送个性化内容"
  ],
  "example-mathur-amazon-confirmshaming": [
    "Amazon：Prime 拒绝选项的措辞",
    "Amazon 用“不想要次日送达”作为 Prime 拒绝选项",
    "Amazon Prime 推介页面以“我不想要次日送达”作为拒绝选项",
    "Amazon Prime 推介页面以“我不想要次日送达”作为拒绝选项"
  ],
  "study-luguri-identity-theft": [
    "Luguri 与 Strahilevitz：身份盗窃保护服务实验",
    "保护服务实验：较强暗黑模式下 41.9% 的参与者接受服务",
    "身份盗窃保护服务实验中，41.9% 的强暗黑模式组参与者接受服务",
    "身份盗窃保护服务实验中，41.9% 的强暗黑模式组参与者接受服务"
  ],
  "study-nouwens-cookie-experiment": [
    "Nouwens 等：Cookie 同意界面现场实验",
    "Cookie 实验：首页去掉拒绝按钮，同意率上升 22—23 个百分点",
    "Cookie 同意实验中，首页移除拒绝按钮后同意率上升 22—23 个百分点",
    "Cookie 同意实验中，首页移除拒绝按钮后同意率上升 22—23 个百分点"
  ],
  "survey-mathur-shopping-2019": [
    "Mathur 等：购物网站暗黑模式调查",
    "购物网站调查：约 1.1 万个网站发现 1,818 条暗黑模式",
    "研究者从约 1.1 万个购物网站中识别出 1,818 条暗黑模式实例",
    "研究者从约 1.1 万个购物网站中识别出 1,818 条暗黑模式实例"
  ],
  "survey-nouwens-consent": [
    "Nouwens 等：Cookie 同意管理界面调查",
    "680 个 Cookie 界面中，11.8% 符合研究者设定的最低要求",
    "680 个 Cookie 界面中，11.8% 符合研究者设定的最低要求",
    "680 个 Cookie 界面中，11.8% 符合研究者设定的最低要求"
  ],
  "survey-utz-cookie-notices": [
    "Utz 等：Cookie 提示调查",
    "1,000 条 Cookie 提示中，超过半数包含暗黑模式",
    "1,000 条 Cookie 提示中，超过半数包含暗黑模式",
    "1,000 条 Cookie 提示中，超过半数包含暗黑模式"
  ],
  "survey-digeronimo-apps": [
    "Di Geronimo 等：移动应用中的暗黑模式",
    "240 款应用中，95% 包含研究者识别的暗黑模式",
    "240 款应用中，95% 包含研究者识别的暗黑模式",
    "240 款应用中，95% 包含研究者识别的暗黑模式"
  ],
  "survey-soe-cookie-news": [
    "Soe 等：新闻网站 Cookie 提示调查",
    "300 条新闻网站 Cookie 提示中，297 条涉及暗黑模式",
    "300 条新闻网站 Cookie 提示中，297 条涉及暗黑模式",
    "300 条新闻网站 Cookie 提示中，297 条涉及暗黑模式"
  ],
  "example-timms-gambling-reels": [
    "赌博机：虚拟转轴与干预提示",
    "赌博机用虚拟转轴制造“差一点中奖”的感受",
    "赌博机用虚拟转轴制造“差一点中奖”的感受",
    "赌博机用虚拟转轴制造“差一点中奖”的感受"
  ],
  "example-mildner-facebook-signup": [
    "Facebook：注册时的通讯录上传选项",
    "Facebook 注册按钮醒目，不上传通讯录的选项较隐蔽",
    "Facebook 注册页面突出注册按钮，不上传通讯录的入口较隐蔽",
    "Facebook 注册页面突出注册按钮，不上传通讯录的入口较隐蔽"
  ],
  "example-mildner-instagram-contacts": [
    "Instagram：查找用户时的通讯录授权",
    "Instagram 查找用户时请求访问并同步通讯录",
    "Instagram 查找用户时请求访问并同步通讯录",
    "Instagram 查找用户时请求访问并同步通讯录"
  ],
  "example-mildner-tiktok-ads": [
    "TikTok：个性化广告提示与设置入口",
    "TikTok 个性化广告提示：接受并继续，或进入设置",
    "TikTok 的个性化广告提示提供“接受并继续”和“查看设置”",
    "TikTok 的个性化广告提示提供“接受并继续”和“查看设置”"
  ],
  "example-mildner-twitter-profile": [
    "Twitter：设置头像时的跳过选项",
    "Twitter 设置头像时，将“暂时跳过”放在角落",
    "Twitter 设置头像时，将“暂时跳过”放在角落",
    "Twitter 设置头像时，将“暂时跳过”放在角落"
  ],
  "example-mildner-facebook-skip": [
    "Facebook：跳过导入联系人时的确认提示",
    "Facebook 跳过导入联系人后，再次弹窗确认",
    "Facebook 在用户跳过通讯录导入后弹窗，要求再次确认",
    "Facebook 在用户跳过通讯录导入后弹窗，要求再次确认"
  ],
  "example-mildner-twitter-follow": [
    "Twitter：推荐关注界面的选项呈现",
    "Twitter 推荐关注：突出“发现更多”，弱化“以后再说”",
    "Twitter 推荐关注页面突出“发现更多”，将“以后再说”放在下方",
    "Twitter 推荐关注页面突出“发现更多”，将“以后再说”放在下方"
  ],
  "study-mildner-cognitive-walkthrough": [
    "Mildner 等：社交媒体专家认知走查",
    "专家走查四款社交应用，记录 548 条暗黑模式实例",
    "专家走查四款社交应用，记录 548 条暗黑模式实例",
    "专家走查四款社交应用，记录 548 条暗黑模式实例"
  ],
  "study-mildner-user-survey": [
    "Mildner 等：社交媒体用户截图识别调查",
    "193 人识别暗黑模式：含暗黑模式截图的 46% 评价为“没有”",
    "193 人评价含暗黑模式的截图：46% 的评价认为界面中没有暗黑模式",
    "193 人评价含暗黑模式的截图：46% 的评价认为界面中没有暗黑模式"
  ]
};
function updateExampleTitle(r){const versions=exampleTitleUpdates[r.id];if(!versions||r.exampleTitleVersion>=3)return r;const known=r.exampleTitleVersion===2?[versions[2]]:r.exampleTitleVersion===1?[versions[1]]:versions.slice(0,3);return {...r,title:known.includes(r.title)?versions[3]:r.title,exampleTitleVersion:3};}
const knowledgeDefaults=[...(window.ATLAS_KNOWLEDGE_DEFAULTS||[]), ...reading.records.filter(r=>!isQuestion(r))].map(r=>normalize(updateExampleTitle(r)));
const additions=window.ATLAS_QUESTION_ADDITIONS||{};
const withAddition=r=>additions[r.id]&&!r.body.includes('10.1145/3563657.3595964')?{...r,body:r.body+'\n'+additions[r.id],questionMergeVersion:1}:r;
const questionDefaults=[...(window.ATLAS_QUESTION_DEFAULTS||[]), ...reading.records.filter(isQuestion)].map(r=>normalize({...withAddition(r),questionTidyVersion:1}));
function hasImportedSource(body,block){
  if(body.includes(block))return true;
  const source=block.match(/^【文献】([^\n]+)/)?.[1];
  const quote=block.match(/(?:^|\n)【原文】([\s\S]*?)(?=\n【|$)/)?.[1]?.trim();
  if(!source||!quote)return false;
  const revised=(window.ATLAS_CONTENT_REVIEW.questionQuotes||[]).find(item=>item.source===source&&item.old===quote);
  return body.split(/\n+(?=【文献】)/).some(section=>section.startsWith('【文献】'+source+'\n')&&(section.includes(quote)||(revised&&section.includes(revised.quote))));
}
function includeQuestionDefaults(list){
  const legacy=window.ATLAS_LEGACY_QUESTION_BODIES||{};
  const retired = list.filter(r=>isConcept(r) && !r.conceptEdition);
  const savedConcepts = new Set(retired.filter(r=>r.saved).map(r=>r.id));
  const merged=list.filter(r=>!isConcept(r) || r.conceptEdition).map(r=>{
    const replacement=questionDefaults.find(item=>item.id===r.id);
    let existing=replacement&&legacy[r.id]&&r.body===legacy[r.id]?{...r,body:replacement.body,sourceNote:replacement.sourceNote}:r;
    const previous=window.ATLAS_MATHUR_PREVIOUS_BODIES||{};
    const revised=[...questionDefaults,...knowledgeDefaults].find(item=>item.id===r.id);
    if(revised&&previous[r.id]&&existing.body===previous[r.id])existing={...existing,body:revised.body};
    if(isQuestion(existing)&&!existing.questionTidyVersion){
      const isOldEmpty=existing.id==='research-question-classification'&&existing.body===legacy[existing.id];
      const retire=existing.id==='research-question-foucault-digital-power'||!existing.body.trim()||isOldEmpty;
      existing={...existing,deleted:existing.deleted||retire,questionTidyVersion:1};
      if(existing.id==='research-question-multidimensional-digital-power')existing.title='数字权力的规制构想';
    }
    const conceptDefault=knowledgeDefaults.find(item=>item.id===r.id&&isConcept(item));
    if(conceptDefault&&!existing.conceptCategory)existing={...existing,conceptCategory:conceptDefault.conceptCategory};
    if(conceptDefault&&!existing.conceptMetaVersion){
      existing={...existing,aliases:existing.aliases||conceptDefault.aliases,english:existing.english||conceptDefault.english,discipline:existing.discipline||conceptDefault.discipline,wikiURL:existing.wikiURL||conceptDefault.wikiURL,conceptMetaVersion:1};
    }
    if(conceptDefault?.conceptMetaVersion===2 && existing.conceptMetaVersion<2){
      existing={...existing,discipline:existing.discipline||conceptDefault.discipline,conceptMetaVersion:2};
    }
    if(isQuestion(existing)&&!existing.questionMergeVersion&&additions[existing.id])existing={...withAddition(existing),questionMergeVersion:1};
    const isola=(window.ATLAS_ISOLA_ADDITIONS||{})[existing.id];
    if(isola&&!existing.isolaMergeVersion){existing={...existing,body:existing.body.includes('10.1016/j.clsr.2025.106169')?existing.body:existing.body+'\n'+isola,isolaMergeVersion:1};}
    existing=classifyExample(updateExampleTitle(existing));
    return existing;
  });
  for(const item of questionDefaults){
    if(!merged.some(r=>r.id===item.id||(isQuestion(r)&&r.title===item.title)))merged.push(item);
  }
  for(const item of paperDefaults){
    if(!merged.some(r=>r.id===item.id||(r.kind==='paper'&&(r.title===item.title||r.en===item.title))))merged.push(item);
  }
  for(const item of knowledgeDefaults){
    if(!merged.some(r=>r.id===item.id||((item.kind==='law'||item.kind==='case'?r.kind===item.kind:isExample(item)?isExample(r):isConcept(r))&&r.title===item.title)))merged.push(savedConcepts.has(item.id)?{...item,saved:true}:classifyExample(item));
  }
  const prepared=merged.map(r=>{
    const contribution=window.ATLAS_DING_XUE.additions[r.id];
    if(contribution&&!r.dingXueMergeVersion){
      r={...r,body:r.body.includes(contribution)?r.body:[r.body,contribution].filter(Boolean).join('\n\n'),dingXueMergeVersion:1};
    }
    const yang=window.ATLAS_YANG.additions[r.id];
    if(yang&&!r.yangMergeVersion){
      r={...r,body:r.body.includes(yang)?r.body:[r.body,yang].filter(Boolean).join('\n\n'),yangMergeVersion:1};
    }
    const cheng=window.ATLAS_CHENG.additions[r.id];
    if(cheng&&!r.chengMergeVersion){
      r={...r,body:r.body.includes(cheng)?r.body:[r.body,cheng].filter(Boolean).join('\n\n'),chengMergeVersion:1};
    }
    const zhu=(window.ATLAS_ZHU_ADDITIONS||{})[r.id];
    if(zhu&&!r.zhuMergeVersion)r={...r,body:r.body.includes('朱春华｜强制信息披露的权力滥用')?r.body:r.body+'\n'+zhu,zhuMergeVersion:1};
    const ning=(window.ATLAS_NING_ADDITIONS||{})[r.id];
    if(ning&&!r.ningMergeVersion)r={...r,body:r.body.includes('宁红丽（2020），第 67 页还援引')||r.body.includes('宁红丽｜平台格式条款的强制披露规制完善研究')?r.body:r.body+'\n'+ning,ningMergeVersion:1};
    const gray=(window.ATLAS_GRAY_MAPPING_ADDITIONS||{})[r.id];
    if(gray&&!r.grayMappingMergeVersion)r={...r,body:r.body.includes('10.1145/3563703.3596635')?r.body:r.body+'\n'+gray,grayMappingMergeVersion:1};
    const passage = reading.additions[r.id];
    if (passage && !r.readingNovVersion) {
      const missing = passage.split(/\n\n(?=【文献】)/).filter(block => !hasImportedSource(r.body,block));
      r = {...r, body:[r.body, ...missing].filter(Boolean).join('\n\n'), readingNovVersion:1};
    }
    const ninePassage = nine.additions[r.id];
    if (ninePassage) {
      const blocks=ninePassage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const tenPassage = ten.additions[r.id];
    if (tenPassage) {
      const blocks=tenPassage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const d25Passage=batchD25.additions[r.id];
    if(d25Passage){
      const blocks=d25Passage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const a25Passage=batchA25.additions[r.id];
    if(a25Passage){
      const blocks=a25Passage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const b25Passage=batchB25.additions[r.id];
    if(b25Passage){
      const blocks=b25Passage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const c25Passage=batchC25.additions[r.id];
    if(c25Passage){
      const blocks=c25Passage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const e25Passage=batchE25.additions[r.id];
    if(e25Passage){
      const blocks=e25Passage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    const f25Passage=batchF25.additions[r.id];
    if(f25Passage){
      const blocks=f25Passage.split(/\n\n(?=【文献】)/);
      const missing=blocks.filter(block=>!hasImportedSource(r.body,block));
      if(missing.length)r={...r,body:[r.body,...missing].filter(Boolean).join('\n\n')};
    }
    if(r.id==='research-question-dark-pattern-definitions' && r.body.includes('；引用具体定义时应回查对应原文。')) {
      r={...r,body:r.body.replace('；引用具体定义时应回查对应原文。','。')};
    }
    if(isConcept(r))r=reviseConceptExcerpts(r);
    const excerptFixes=(window.ATLAS_EXCERPT_REVIEW||{}).revisions||[];
    for(const fix of excerptFixes.filter(x=>x.id===r.id)){
      const chunks=r.body.split(/(?=【文献】)/);
      let changed=false;
      r={...r,body:chunks.map(chunk=>{
        if(!chunk.startsWith('【文献】'+fix.source+'\n'))return chunk;
        const m=chunk.match(/【(?:划线|原文)】([\s\S]*?)(?=\n【|$)/);
        if(!m||m[1].trim()!==fix.quote)return chunk;
        chunk=chunk.replace(m[0],m[0].slice(0,m[0].indexOf('】')+1)+fix.new);
        if(fix.newSummary)chunk=chunk.replace(/(【释义】)[^\n]*/,(_,label)=>label+fix.newSummary);
        if(fix.newRef)chunk=chunk.replace(/(【(?:出处|页码)】)[^\n]*/,(_,label)=>label+fix.newRef);
        if(fix.newLocation)chunk=chunk.replace(/(【页位】)[^\n]*/,(_,label)=>label+fix.newLocation);
        if(fix.newLink)chunk=chunk.replace(/(【批注】)[^\n]*/,(_,label)=>label+fix.newLink);
        if(fix.figure&&!chunk.includes('【图表】'))chunk=chunk.replace(/(?=【整理】)/,'【图表】'+fix.figure+'\n');
        changed=true;return chunk;
      }).join('')};
    }

    const addition=(window.ATLAS_ISOLA_ADDITIONS||{})[r.id];
    if(!addition||r.isolaMergeVersion)return r;
    return {...r,body:r.body.includes("10.1016/j.clsr.2025.106169")?r.body:r.body+"\n"+addition,isolaMergeVersion:1};
  });
  return window.AtlasContentReview.apply(prepared);
}
let records=includeQuestionDefaults(window.ATLAS_SEED.map(normalize)), storageError='', state={},pendingImport=null,toastTimer,dirty=false,opener=null;
function setFavorites(raw) {
  let ids=[];
  try { const value=JSON.parse(raw||'[]'); if(Array.isArray(value))ids=value.filter(id=>typeof id==='string'); } catch {}
  const favorites=new Set(ids); records=records.map(record=>({...record,saved:favorites.has(record.id)}));
}
try { setFavorites(localStorage.getItem(KEY)); } catch { setFavorites(null); }
function active(){return records.filter(r=>!r.deleted)}
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function backupData(data=records){return JSON.stringify({format:'choice-atlas',version:1,exportedAt:new Date().toISOString(),records:data},null,2)}
function commit(next) {
  try { localStorage.setItem(KEY,JSON.stringify(next.filter(record=>record.saved).map(record=>record.id))); records=next; render(); return true; }
  catch { toast('收藏未能保存，请检查浏览器存储设置。'); return false; }
}
function toast(message){const t=document.querySelector('#toast');t.textContent=message;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},5000)}
function route(view,params={}){const q=new URLSearchParams(Object.entries(params).filter(([,v])=>v));location.hash=view+(q.size?'?'+q:'')}
let moreFiltersOpen=false;
function readRoute(){
  const [view,query='']=location.hash.slice(1).split('?');
  const p=new URLSearchParams(query);
  const nextView=meta[view]?view:'issue';
  if(nextView!==state.view)moreFiltersOpen=false;
  state={view:nextView,lang:nextView==='paper' && paperLanguageChoices.some(([code])=>code===p.get('lang'))?p.get('lang'):'',category:p.get('category')||'',query:p.get('q')||'',topic:p.get('topic')||'',exampleType:p.get('exampleType')||'',pattern:p.get('pattern')||'',region:p.get('region')||'',sort:p.get('sort')||'newest',entry:p.get('entry')||'',demo:nextView==='type'&&['subscription','contacts','interface','nagging','sneaking','social','urgency'].includes(p.get('demo'))?p.get('demo'):''};
  if(state.view==='issue'&&state.entry){const redirected=window.AtlasContentReview.redirect(state.entry);if(redirected!==state.entry){state.entry=redirected;state.category='';rememberFilters();}}
  if(state.view==='law' && state.region==='欧洲')state.region='欧盟';
  if(state.view==='concept' && state.entry && !records.some(r=>r.id===state.entry)){
    state.entry='';
    rememberFilters();
  } else if(p.has('status')) {
    rememberFilters();
  }
  render();
}
function rememberFilters(){
  const p=new URLSearchParams();
  for(const [key,val] of Object.entries({...filterParams(),entry:state.entry})) if(val)p.set(key,val);
  history.replaceState(null,'','#'+state.view+(p.size?'?'+p:''));
}
function renderNav(){
  document.querySelector('nav').innerHTML=['issue','concept','example','type','case','paper','law','saved'].map(v=>`${['case','saved'].includes(v)?'<div class="nav-separator"></div>':''}<a class="nav-item ${state.view===v?'active':''}" href="#${v}" ${state.view===v?'aria-current="page"':''}>${icon(v==='issue'?'note':v)}<span>${meta[v][0]}</span></a>`).join('');
}
function searchBar(){const label=state.view==='issue'?'搜索问题':state.view==='example'?'搜索实例':state.view==='concept'?'搜索概念':'搜索资料';return `<form class="search-bar" id="search-form" role="search">${icon('search')}<input id="search" aria-label="${label}" placeholder="${label}" value="${e(state.query||'')}" autocomplete="off"><button class="plain search-clear" type="button" data-action="clear-search" aria-label="清空搜索" ${state.query?'':'hidden'}>×</button></form>`;}

const oecdTypes=[
  ['强制行动','Forced action','把注册、交出更多个人信息等额外操作设为使用功能的前提。','浏览商品前，必须先注册账户。'],
  ['界面干扰','Interface interference','通过信息呈现、视觉层级、措辞或默认设置，让经营者偏好的选项占优。','「同意」是醒目的主按钮，「拒绝」只有一行小字。'],
  ['反复催促','Nagging','反复提出有利于经营者的请求，消耗用户的时间和耐心。','拒绝开启通知后，应用仍反复弹窗请求授权。'],
  ['设置障碍','Obstruction','给用户想完成的操作增加多余的步骤或困难，让人更容易放弃。','要删除账号，用户必须逐层翻找多个设置菜单。'],
  ['隐瞒或延迟告知','Sneaking','隐瞒、伪装或延后披露影响用户决策的信息，尤其是费用。','直到付款最后一步才显示必须支付的费用。'],
  ['社会认同','Social proof','利用其他用户的行为、评价或活动消息影响决定，相关信息可能失实。','页面显示虚构的「刚刚有 20 人购买」。'],
  ['制造紧迫感','Urgency','通过真实或虚构的时间、数量限制，催促用户尽快购买。','优惠倒计时归零后自动重启，优惠照常有效。']
];
function oecdIndex(){
  const categories=oecdTypes.map(([title,english,definition,example])=>{
    const demos={'Forced action':['contacts','浏览商品'],'Obstruction':['subscription','会员退订'],'Interface interference':['interface','阅读新闻'],'Nagging':['nagging','试学课程'],'Sneaking':['sneaking','购买门票'],'Social proof':['social','预订酒店'],'Urgency':['urgency','挑选床垫']};
    const [key,label]=demos[english];
    const demo=`<a class="oecd-play" href="#type?demo=${key}">体验${label} <span aria-hidden="true">→</span></a>`;
    return `<li class="oecd-category">
      <div class="oecd-name"><h2>${title}</h2><p class="oecd-english" lang="en">${english}</p></div>
      <div class="oecd-description"><p class="oecd-definition">${definition}</p>
      <p class="oecd-example"><span>例</span> ${example}</p>
      ${demo}</div>
    </li>`;
  }).join('');
  return `<div class="page-heading oecd-heading">
    <h1>暗黑模式类型</h1>
    <a href="https://www.oecd.org/content/dam/oecd/en/publications/reports/2022/10/dark-commercial-patterns_9f6169cd/44f5e846-en.pdf#page=10" target="_blank" rel="noopener">OECD 报告原文（2022）↗</a>
  </div><ul class="oecd-index">${categories}</ul>`;
}

function empty(view){return `<div class="empty"><p>${view==='saved'?'暂无收藏':view==='issue'?'暂无研究问题':view==='note'?'暂无笔记':'暂无资料'}</p>${view==='saved'?'<a href="#issue" class="button">浏览研究问题</a>':''}</div>`;}
const facetDefaults={lang:'',category:'',exampleType:'',topic:'',pattern:'',region:'',sort:'newest'};
function sortChoices(view){
  if(view==='issue')return [['newest','默认顺序'],['discussions','论述最多']];
  return [['newest','日期降序'],['oldest','日期升序'],['title','按标题']];
}
const paperLanguageChoices=[['zh','中文'],['foreign','外文']];
const paperYears=new Map(paperArchives.map(p=>[p.id,String(p.year||'')]));
function paperLanguage(r){
  const archive=archiveForRecord(r);
  const language=(r.language || archive?.language || '').trim();
  if(language && !/^(?:und|unknown|未标注)$/i.test(language)){
    return /^(?:(?:zh|zho|chi|cmn|yue)(?:[-_]|$)|chinese\b|中文|汉语|漢語)/i.test(language)?'zh':'foreign';
  }
  // The three original seed papers have Chinese display titles and store the source title in en.
  const seed=window.ATLAS_SEED.find(item=>item.kind==='paper' && item.id===r.id);
  const title=archive?.title || seed?.en || r.title;
  return /\p{Script=Han}/u.test(title) && !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/u.test(title)?'zh':'foreign';
}
function categoryFor(r,view){
  if(view==='issue')return questionGroup(r);
  if(view==='concept')return conceptGroup(r);
  if(view==='paper')return paperYears.get(r.id)||r.date.slice(0,4)||'年份未标注';
  if(isConcept(r))return '概念';
  if(isQuestion(r))return '研究问题';
  if(isExample(r))return '实例';
  return labels[r.kind];
}
function caseDisplayDate(r){
  return r.date || window.ATLAS_CASE_DISPLAY_DATES?.[r.id] || '';
}
function matchingRecords(criteria){
  const law=criteria.view==='law';
  const found=filterRecords(records,law?{...criteria,region:''}:criteria);
  const filtered=found.filter(r=>(!criteria.category||categoryFor(r,criteria.view)===criteria.category)
    && (criteria.view!=='paper'||!criteria.lang||paperLanguage(r)===criteria.lang)
    && (!law||!criteria.region||lawJurisdiction(r)===criteria.region));
  if(criteria.view==='paper' && criteria.sort!=='title'){
    const date=r=>r.date||paperYears.get(r.id)||'';
    filtered.sort((a,b)=>criteria.sort==='oldest'?date(a).localeCompare(date(b)):date(b).localeCompare(date(a)));
  }
  if(criteria.view==='case' && criteria.sort!=='title'){
    const sortDate=r=>{
      const match=caseDisplayDate(r).match(/^(\d{4})(?:[- 年]+(\d{1,2}))?(?:[- 月]+(\d{1,2}))?/);
      return match ? match[1]+(match[2]||'0').padStart(2,'0')+(match[3]||'0').padStart(2,'0') : '';
    };
    filtered.sort((a,b)=>{
      const av=caseDisplayDate(a),bv=caseDisplayDate(b);
      if(!av || !bv)return av ? -1 : bv ? 1 : 0;
      return criteria.sort==='oldest'?sortDate(a).localeCompare(sortDate(b)):sortDate(b).localeCompare(sortDate(a));
    });
  }
  return filtered;
}
function filterDimensions(view){
  switch(view){
    case 'issue': return [['category','主题'],['sort','排序']];
    case 'concept': return [['category','主题'],['topic','标签']];
    case 'example': return [['exampleType','类型'],['topic','话题']];
    case 'case': case 'law': return [['region','法域'],['pattern','模式'],['sort','排序']];
    case 'paper': return [['lang','语种'],['category','年份'],['region','地区'],['pattern','模式'],['sort','排序']];
    default: return [['category','资料类型'],['region','地区'],['pattern','模式'],['sort','排序']];
  }
}
function valuesFor(r,key){
  if(key==='lang')return [paperLanguage(r)];
  if(key==='category')return [categoryFor(r,state.view)];
  if(key==='region')return [state.view==='law'?lawJurisdiction(r):r.region];
  if(key==='pattern')return r.patterns;
  if(key==='exampleType')return [exampleTypeFor(r)];
  if(key==='topic'){
    if(state.view==='concept')return [...new Set([r.discipline,...r.tags].filter(t=>t&&t!=='概念'))];
    const topics=r.exampleTopics?.length?[...r.exampleTopics]:['未分类'];
    if(state.topic && r.tags.includes(state.topic) && !topics.includes(state.topic))topics.push(state.topic);
    return topics;
  }
  return [];
}
function switchPrimary(key,value,secondary){
  const next={...state,[key]:value};
  const compatible={...next,...facetDefaults,[key]:value,query:''};
  for(const [field] of secondary){
    if(field==='sort'||!next[field])continue;
    compatible[field]=next[field];
    if(!matchingRecords(compatible).length)compatible[field]=next[field]='';
  }
  return next;
}
function facetRow(key,label,items,secondary=[]){
  const selected=state[key], isSort=key==='sort';
  const counts=new Map();
  if(!isSort){
    for(const r of items){
      for(const value of valuesFor(r,key))if(value)counts.set(value,(counts.get(value)||0)+1);
    }
  }
  let choices;
  if(isSort)choices=sortChoices(state.view);
  else if(key==='lang')choices=paperLanguageChoices;
  else if(key==='category' && state.view==='concept')choices=conceptGroups;
  else if(key==='category' && state.view==='issue')choices=questionGroups;
  else if(key==='exampleType')choices=exampleTypes.map(v=>[v,v]);
  else if(key==='topic' && state.view==='example')choices=[...new Set([...exampleTopicGroups,'未分类',selected].filter(Boolean))].map(v=>[v,v]);
  else{
    let values=[...counts.keys()].sort((a,b)=>a.localeCompare(b,'zh-CN',{numeric:true}));
    if(key==='category' && state.view==='paper')values.sort((a,b)=>(parseInt(b)||0)-(parseInt(a)||0));
    if(key==='region' && state.view==='law')values=lawGroups(items).map(g=>g.name);
    choices=values.map(v=>[v,v]);
  }
  if(!isSort){
    choices=choices.filter(([v])=>counts.has(v)||v===selected);
    if(selected&&!choices.some(([v])=>v===selected))choices.push([selected,selected]);
    if(!choices.length)return '';
    choices=[['','全部'],...choices];
  }
  const narrow=secondary.some(([field])=>field!=='sort' && state[field]);
  const buttons=choices.map(([v,name])=>{
    const total=narrow?matchingRecords(switchPrimary(key,v,secondary)).length:(v?(counts.get(v)||0):items.length);
    const count=isSort||!v?'':`<span class="facet-count">${total}</span>`;
    return `<button type="button" id="facet-${key}-${e(encodeURIComponent(v))}" data-action="filter" data-field="${key}" value="${e(v)}" aria-pressed="${v===selected}">${e(name)}${count}</button>`;
  });
  return `<div class="facet-row" role="group" aria-label="${label}"><span class="facet-label" aria-hidden="true">${label}</span><div class="facet-options">${buttons.join('')}</div></div>`;
}
function renderFilters(){
  const [[primary,label],...secondary]=filterDimensions(state.view);
  const primaryRows=matchingRecords({...state,...facetDefaults});
  if(!primaryRows.length && !state.query && !Object.entries(facetDefaults).some(([key,v])=>state[key]!==v)){
    document.querySelector('.filter-control').innerHTML='';
    document.querySelector('#filter-panel').innerHTML='';
    return;
  }
  const first=facetRow(primary,label,primaryRows,secondary);
  const renderSecondary=([key,name])=>facetRow(key,name,matchingRecords({...state,[key]:facetDefaults[key]}));
  const showYear=state.view==='paper';
  const year=showYear?renderSecondary(secondary[0]):'';
  const extra=showYear?secondary.slice(1):secondary;
  const rows=extra.map(renderSecondary).join('');
  const selected=extra.filter(([key])=>state[key]!==facetDefaults[key]).map(([key])=>key==='sort'?sortChoices(state.view).find(([v])=>v===state.sort)?.[1]:state[key]).filter(Boolean);
  const applied=Object.entries(facetDefaults).some(([key,v])=>state[key]!==v);
  const count=selected.length
    ? `<span class="filter-count" aria-label="已选 ${selected.length} 项">${selected.length}</span>`
    : '';
  const toggleLabel=extra.some(([key])=>key==='sort')?'筛选与排序':moreFiltersOpen?'收起筛选':'更多筛选';
  document.querySelector('.filter-control').innerHTML=rows
    ? `<button class="facet-disclosure" id="facet-toggle" type="button" data-action="toggle-filters" aria-expanded="${moreFiltersOpen}" aria-controls="facet-extra">${toggleLabel}${count}<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg></button>`
    : '';
  const reset=applied?'<button class="facet-reset" data-action="clear-facets" type="button">清除筛选</button>':'';
  const criteria=selected.length && !moreFiltersOpen ? `<span>${e(selected.join('　/　'))}</span>`:'';
  const status=reset||criteria ? `<div class="filter-status">${criteria}${reset}</div>`:'';
  document.querySelector('#filter-panel').innerHTML=`<div class="facet-bar">${first}${year}${rows?`<div class="facet-extra" id="facet-extra" ${moreFiltersOpen?'':'hidden'}>${rows}</div>`:''}${status}</div>`;
}
function changeFacet(key,value){
  const [[primary],...secondary]=filterDimensions(state.view);
  if(!Object.hasOwn(facetDefaults,key))return;
  if(key===primary)state=switchPrimary(key,value,secondary);
  else state[key]=value;
  rememberFilters();renderResults();
  document.getElementById('facet-'+key+'-'+encodeURIComponent(value))?.focus({preventScroll:true});
}
function renderLibrary(){
  if(state.view==='type'){
    const demos={contacts:{title:'浏览商品',src:'forced-action-demo.html'},subscription:{title:'会员退订',src:'linear-oecd-demo.html'},interface:{title:'阅读新闻',src:'pattern-experiences.html',kind:'interface'},nagging:{title:'试学课程',src:'pattern-experiences.html',kind:'nagging'},sneaking:{title:'购买门票',src:'pattern-experiences.html',kind:'sneaking'},social:{title:'预订酒店',src:'pattern-experiences.html',kind:'social'},urgency:{title:'挑选床垫',src:'pattern-experiences.html',kind:'urgency'}};
    const demo=demos[state.demo]||demos.contacts;
    main.innerHTML=state.demo
      ? `<div class="demo-page-heading"><a href="#type" class="demo-return">← 暗黑模式类型</a><h1>${demo.title}</h1></div><iframe class="demo-frame" title="${demo.title}模拟体验" src="${demo.src}?embedded=1${demo.kind?`&kind=${demo.kind}`:''}&v=experiences-20261126r"></iframe>`
      : oecdIndex();
    return;
  }
  const create={issue:'新建问题',example:'新建实例',concept:'新建概念'}[state.view]||'收录';
  main.innerHTML=`<div class="page-heading"><h1>${meta[state.view][0]} <span id="result-count" class="result-count" role="status" aria-label="结果条数"></span></h1></div>
    <div class="list-tools">${searchBar()}<div class="filter-control"></div></div>
    <section id="filter-panel" aria-label="筛选"></section><div id="results"></div>`;
  renderResults();
}
function patternNames(){return [...new Set(active().flatMap(r=>r.kind==='type'?[r.title,...r.patterns]:r.patterns))]}
const redundantCaseSentences={
  'case-ding-northwest':'丁文注④所引的裁判作于 2004 年。',
  'case-xue-wechat-mini-program':'薛军据此说明，判断平台能采取哪些措施，需要查明具体服务的技术架构。',
  'case-xue-shansong':'薛军援引本案讨论平台用工和排他性；判决处理的具体争议是第三人受伤后的侵权赔偿。'
};
function caseSummary(r){
  const sentence=redundantCaseSentences[r.id];
  return sentence ? r.summary.replace(sentence,'').trim() : r.summary;
}
function recordCard(r){
  const showKind=['all','saved'].includes(state.view);
  const conciseCase=state.view==='case'&&r.kind==='case';
  const title=r.kind==='paper'&&r.en?r.en:r.title;
  const facts=[showKind?(isQuestion(r)?'研究问题':isExample(r)?'实例':isConcept(r)?'概念':labels[r.kind]):'',r.region!=='通用'&&r.region!=='未标注'?r.region:'',r.source].filter(Boolean);
  return `<article class="record-card"><a id="row-${e(r.id)}" class="entry-open ${state.entry===r.id?'selected-entry':''}" ${state.entry===r.id?'aria-current="true"':''} href="${entryURL(r.id)}"><span class="entry-mark" aria-hidden="true">${icon(r.kind)}</span><div class="entry-copy"><h2 ${r.kind==='paper'&&/[a-zA-Z]/.test(title.charAt(0))?'lang="en"':''}>${e(title)}</h2>${!conciseCase?`<div class="entry-meta">${facts.map(v=>`<span>${e(v)}</span>`).join('')}</div>${r.summary?`<p>${e(r.kind==='case'?caseSummary(r):r.summary)}</p>`:''}`:''}</div></a><div class="record-side"><span class="record-date">${e(r.kind==='case'?caseDisplayDate(r):r.date)}</span><button class="save-button ${r.saved?'saved':''}" data-action="save" data-id="${e(r.id)}" aria-label="${r.saved?'取消收藏':'收藏'}：${e(r.title)}" aria-pressed="${r.saved}">${icon('saved')}</button></div></article>`;
}
function conceptTitle(r){
  return `${e(r.title)}${r.aliases?`（${e(r.aliases)}）`:''}${r.english?` <span class="concept-title-en" lang="en">（${e(r.english)}）</span>`:''}`;
}
function questionCard(r,count){
  return `<article class="question-row"><a id="row-${e(r.id)}" class="question-open ${state.entry===r.id?'selected-entry':''}" ${state.entry===r.id?'aria-current="true"':''} href="${entryURL(r.id)}"><h2>${e(r.title)}</h2><span class="question-discussion-count">${count} 条论述 <span aria-hidden="true">→</span></span></a></article>`;
}
function conceptCard(r){
  const tags=[...new Set([r.discipline,...r.tags].filter(t=>t&&t!=='概念'))];
  return `<article class="question-row"><a id="row-${e(r.id)}" class="knowledge-open concept-open ${state.entry===r.id?'selected-entry':''}" ${state.entry===r.id?'aria-current="true"':''} href="${entryURL(r.id)}"><h3>${conceptTitle(r)}</h3>${tags.length?`<p>${e(tags.join(' · '))}</p>`:''}</a></article>`;
}
function exampleCard(r){
  return `<article class="question-row"><a id="row-${e(r.id)}" class="knowledge-open ${state.entry===r.id?'selected-entry':''}" ${state.entry===r.id?'aria-current="true"':''} href="${entryURL(r.id)}"><h2>${e(r.title)}</h2>${exampleListMeta(r)}</a></article>`;
}
function exampleListMeta(r){
  const items=[exampleTypeFor(r)];
  const eventDate=(r.en||r.date||'').trim();
  if(eventDate)items.push('时间：'+eventDate);
  const source=(r.source || (reading.citations[r.id] || []).map(item=>item.short).join('、')).trim();
  if(source){
    const year=source.match(/(?:19|20)\d{2}/)?.[0]||'';
    const author=source.startsWith('杨菲')?'杨菲':source.startsWith('程啸')?'程啸':source.startsWith('丁晓东')?'丁晓东':source.startsWith('Mathur')?'Mathur 等':source.startsWith('Timms')?'Timms':source.startsWith('Mildner')?'Mildner 等':'';
    items.push('文献：'+(author?(author+(year?'（'+year+'）':'')):source));
  }
  return `<p class="example-list-meta">${items.map(item=>`<span>${e(item)}</span>`).join('')}</p>`;
}
const lawLevels={
  ...reading.lawLevels,
  ...window.ATLAS_DING_XUE.lawLevels,
  ...window.ATLAS_YANG.lawLevels,
  ...window.ATLAS_CHENG.lawLevels,
  'law-n24-danishcookies':'监管指南',
  'law-n25-isoolder':'技术标准',
  'law-n25-dsainvestigation':'欧盟法规',
  'law-n25-epaddictive':'政策文件',
  'law-n25-cmaico2023':'监管指南',
  'law-n25-precautionary2000':'政策文件',
  'law-n25-restatement177':'其他资料',
  'law-n24-clickcancel':'联邦法规',
  'law-n25-crc25':'国际文件',
  'law-d25-professionalcodes':'行业规范',
  'law-a25-appledeletion':'平台规则',
  'law-e25-dmagdprdraftd':'征求意见稿',
  'law-f25-indiadraft9':'征求意见稿',
  'law-n23-s0619-wwgxj3cc':'监管资料',
  'law-d25-consumeragenda2020':'政策文件',
  'law-d25-cpccovid2020':'监管资料',
  'law-cn-food-safety-labels':'法律',
  'law-cn-civil-code-496':'法律','law-cn-consumer-protection-26':'法律',
  'report-eu-behavioural-dark-patterns-2022':'机构报告','report-ftc-bringing-dark-patterns-2022':'机构报告',
  'law-us-truth-in-lending':'联邦法律',
  'law-ecommerce':'法律','law-renewal':'部门规章','law-dsa':'欧盟法规',
  'law-us-fosta-2018':'联邦法律','law-us-take-it-down-2025':'联邦法律',"law-ucpd-2005":"欧盟指令","law-gdpr-2016":"欧盟法规","law-california-ccpa":"州法律与规章","law-ftc-section5":"联邦法律","law-eu-dma-2022":"欧盟法规","guide-edpb-deceptive-2023":"监管指南","guide-ftc-endorsement-2023":"监管指南","bill-detour-2019":"立法提案","bill-data-care-2018":"立法提案","report-cnil-shaping-2019":"机构报告","report-ncc-deceived-2018":"机构报告"
};
function lawJurisdiction(r){
  if(r.id==='law-d25-aepdaddictive2024')return '西班牙';
  if(r.id==='law-dsa'||r.tags.includes('欧盟法')||r.region==='欧盟')return '欧盟';
  return ['通用','未标注',''].includes(r.region)?'其他或待归类':r.region;
}
function lawGroups(items){
  const names=[...new Set(items.map(lawJurisdiction))];
  const order=['中国','美国','欧盟'];
  names.sort((a,b)=>{const ia=order.indexOf(a),ib=order.indexOf(b);return (ia<0?99:ia)-(ib<0?99:ib)||a.localeCompare(b,'zh-CN')});
  return names.map((name,index)=>({name,index,items:items.filter(r=>lawJurisdiction(r)===name)}));
}
const legalQuestionThemes=[
  ['规则设计与法律定性',['research-question-ucpd-classification','research-question-adaptive-regulation','research-question-empirical-legal-translation','question-d25-legalpatchwork','question-d25-dfareform','question-d25-outcomesandprofit']],
  ['信息披露与合同效力',['research-question-standard-terms-notice','research-question-standard-terms-fairness','research-question-consumer-reconsideration','research-question-privacy-policy-contract','research-question-privacy-disclosure-audience','research-question-disclosure-authority','research-question-disclosure-cost-proportionality','research-question-disclosure-enforcement']],
  ['同意、退出与数据权利',['research-question-n23-cancellation','question-n23-s0762-ndyj9j3m','question-n24-baseline','question-n24-childconsent','question-n24-automatedconsent','research-question-n24-legitimate-objection','question-d25-fairnesstransparency','question-a25-deletionmodality','question-a25-payorconsent']],
  ['平台义务与责任',['research-question-platform-duty-liability','research-question-platform-transaction-functions','question-n23-c032-qec75wsu']],
  ['取证、执法与救济',['research-question-interface-evidence','question-f25-platformproof9','question-n23-s0678-zpjhwsqp','question-d25-publicprivateenforce','question-d25-regcoordination','question-d25-compliancefollowup','question-d25-technicalproofcost','question-d25-doubleenforcement','question-d25-collectiverisk']]
];
function renderLegalQuestionGroups(items,renderCard){
  const classified=new Set(legalQuestionThemes.flatMap(([,ids])=>ids));
  const groups=legalQuestionThemes.map(([label,ids])=>({label,items:items.filter(r=>ids.includes(r.id))}));
  groups.push({label:'其他法律问题',items:items.filter(r=>!classified.has(r.id))});
  return groups.filter(group=>group.items.length).map(group=>`<section class="question-subgroup"><h3>${e(group.label)}</h3><div class="question-list">${group.items.map(renderCard).join('')}</div></section>`).join('');
}
function renderResults(){
  const box=document.querySelector('#results');if(!box)return;
  const filtered=matchingRecords(state);
  renderFilters();
  const back=document.querySelector('.detail-pane .reading-toolbar a.text-link');
  if(back)back.href=listURL().replace(/&amp;/g,'&');
  document.querySelector('#result-count').textContent=filtered.length;
  document.querySelector('.search-clear').hidden=!state.query;
  if(!filtered.length){const hasFilter=state.query||state.lang||state.category||state.topic||state.exampleType||state.pattern||state.region;box.innerHTML=hasFilter?`<div class="empty"><p>没有匹配的资料</p><button class="button" data-action="${state.query?'clear-search':'clear-facets'}">${state.query?'清除搜索词':'清除筛选'}</button></div>`:empty(state.view);return;}
  if(state.view==='example'){
    box.innerHTML=`<div class="question-list">${filtered.map(exampleCard).join('')}</div>`;
    return;
  }
  if(state.view==='issue'||state.view==='concept'){
    const concept=state.view==='concept';
    const counts=concept ? null : new Map(filtered.map(r=>[r.id,discussionCount(r.body)]));
    if(!concept && state.sort==='discussions')filtered.sort((a,b)=>counts.get(b.id)-counts.get(a.id));
    const renderCard=concept ? conceptCard : r=>questionCard(r,counts.get(r.id));
    const categories=concept?conceptGroups:questionGroups;
    const categoryOf=concept?conceptGroup:questionGroup;
    const prefix=concept?'concept-group':'question-group';
    const groups=categories.map(([key,label])=>({key,label,items:filtered.filter(r=>categoryOf(r)===key)})).filter(group=>group.items.length);
    box.innerHTML=`<div class="question-groups">${groups.map(({key,label,items})=>`<section class="question-group" id="${prefix}-${key}"><h2 tabindex="-1">${label}</h2>${!concept&&key==='law'?renderLegalQuestionGroups(items,renderCard):`<div class="question-list">${items.map(renderCard).join('')}</div>`}</section>`).join('')}</div>`;
    return;
  }
  if(state.view==='law'){
    const groups=lawGroups(filtered);
    box.innerHTML=`<div class="law-groups">${groups.map(group=>{
      const levels=[...new Set(group.items.map(r=>lawLevels[r.id]||'其他或待归类'))].sort((a,b)=>{const order=['法律','行政法规','部门规章','行政规范性文件','司法解释','联邦法律','联邦法规','州法律与规章','欧盟法规','欧盟指令','立法资料','征求意见稿','立法提案','监管指南','监管资料','政策文件','国际文件','技术标准','行业规范','平台规则','机构报告','研究报告','其他资料','其他或待归类'];return order.indexOf(a)-order.indexOf(b)});
      return `<section class="law-group" id="law-group-${group.index}"><h2>${e(group.name)}</h2>${levels.map(level=>`<section class="law-level"><h3>${e(level)}</h3><div class="records-grid">${group.items.filter(r=>(lawLevels[r.id]||'其他或待归类')===level).map(recordCard).join('')}</div></section>`).join('')}</section>`;
    }).join('')}</div>`;
    return;
  }
  box.innerHTML=`<div class="records-grid">${filtered.map(recordCard).join('')}</div>`;
}
function render(){
  main.dataset.view=state.view;
  const oldPane=document.querySelector('.library-pane');
  const oldScroll=oldPane?.scrollTop||0;
  renderNav();main.classList.toggle('reading',!!state.entry);main.classList.toggle('with-detail',!!state.entry);
  if(state.entry){
    renderLibrary();const list=main.innerHTML;
    renderArticle(state.entry);const detail=main.innerHTML;
    main.innerHTML=`<div class="workspace-split"><section class="library-pane" aria-label="条目列表">${list}</section><aside class="detail-pane"${oldPane ? '' : ' data-opening'} aria-label="条目详情">${detail}</aside></div>`;
    const pane=document.querySelector('.library-pane');
    if(pane)pane.scrollTop=oldScroll;
    if(!oldPane && window.matchMedia('(min-width:621px)').matches){
      pane?.querySelector('.selected-entry')?.scrollIntoView({block:'center'});
    }
  }else renderLibrary();
  if(storageError)main.insertAdjacentHTML('afterbegin',`<div class="data-banner" role="alert">${e(storageError)}</div>`);
  const r=state.entry&&records.find(x=>x.id===state.entry&&!x.deleted);
  document.title=r?`${r.title} · 暗黑模式`:['all','issue'].includes(state.view)?'暗黑模式':`${meta[state.view][0]} · 暗黑模式`;
}
function modalHead(label){return `<div class="dialog-head"><span>${e(label)}</span><button type="button" class="close-button" data-action="close" aria-label="关闭">×</button></div>`}
function showModal(dialog){opener=document.activeElement;if(!dialog.open)dialog.showModal()}
function filterParams(){return {q:state.query,lang:state.lang,category:state.category,topic:state.topic,exampleType:state.exampleType,pattern:state.pattern,region:state.region,sort:state.sort==='newest'?'':state.sort};}
function entryURL(id){const p=new URLSearchParams(Object.entries({...filterParams(),entry:id}).filter(([,v])=>v));return '#'+state.view+'?'+e(p.toString());}
function listURL(){const p=new URLSearchParams(Object.entries(filterParams()).filter(([,v])=>v));return '#'+state.view+(p.size?'?'+e(p.toString()):'');}
function openDetail(id){
  if(!records.some(r=>r.id===id&&!r.deleted))return;
  const target=entryURL(id).replace(/&amp;/g,'&');
  if(location.hash===target)readRoute();else location.hash=target;
}
function linkedProse(value){
  const text=String(value||'');let html='',last=0;
  const urls=/\[([^\]\n]+)\]\((https?:\/\/[^\s<>()]+)\)|https?:\/\/[^\s<>"'，。；）》】]+/g;
  for(const match of text.matchAll(urls)){
    html+=e(text.slice(last,match.index));
    const u=safeURL(match[2]||match[0]);
    html+=u?`<a href="${e(u)}" target="_blank" rel="noopener noreferrer">${e(match[1]||match[0])}</a>`:e(match[0]);
    last=match.index+match[0].length;
  }
  return html+e(text.slice(last));
}
function archiveForRecord(r){return paperArchives.find(p=>p.id===r.id||(r.kind==='paper'&&(r.title===p.title||r.en===p.title)));}
let indexedPaperRecords, activePaperIds;
function activePaperID(id){
  if (indexedPaperRecords !== records) {
    const papers = records.filter(r => r.kind === 'paper' && !r.deleted);
    activePaperIds = new Map(paperArchives.map(p => [p.id, papers.find(r => r.id === p.id || r.title === p.title || r.en === p.title)?.id]));
    indexedPaperRecords = records;
  }
  return activePaperIds.get(id);
}
function paperIDsForText(value){
  const text=String(value||'').toLocaleLowerCase(),found=[];
  for (const p of reading.papers) {
    if (text.includes(p.title.toLocaleLowerCase()) || (p.doi && text.includes(p.doi.toLowerCase()))) found.push(p.id);
  }
  for(const p of window.ATLAS_DING_XUE.papers){
    if(text.includes(p.title.toLocaleLowerCase())||text.includes(p.doi))found.push(p.id);
  }
  const yang=window.ATLAS_YANG.paper;
  if(text.includes(yang.title)||text.includes(yang.doi))found.push(yang.id);
  const cheng=window.ATLAS_CHENG.paper;
  if(text.includes(cheng.title)||text.includes(cheng.doi))found.push(cheng.id);
  if(text.includes('强制信息披露的权力滥用与法律约束'))found.push('paper-zhu-compelled-disclosure-2021');
  if(text.includes('平台格式条款的强制披露规制完善研究'))found.push('paper-ning-disclosure-2020');
  if(text.includes('10.1145/3563703.3596635')||text.includes('mapping the landscape of dark patterns scholarship'))found.push('paper-gray-mapping-2023');
  if(text.includes('10.1093/jrls/jlu017')||text.includes('defending (smart) disclosure'))found.push('paper-bargill-smart-disclosure-2015');
  if(text.includes('10.1016/j.clsr.2025.106169')||text.includes('a systematic literature review on dark patterns for the legal community'))found.push('paper-isola-esposito-2025');
  if(text.includes('数字权力的法律规制')||text.includes('7203129012'))found.push('paper-ding-digital-power-2026');
  if(text.includes('what makes a dark pattern')||text.includes('10.1145/3411764.3445610')||text.includes('mathur、mayer 与 kshirsagar，chi 2021'))found.push('paper-mathur-dark-2021');
  if(text.includes('10.1145/3563657.3595964')||text.includes('defending against the dark arts'))found.push('paper-mildner-social-2023');
  if(text.includes('10.1007/s10676-025-09856-z')||text.includes('a hostility framework for understanding problematic digital interfaces'))found.push('paper-timms-hostility-2025');
  return found.map(activePaperID).filter(Boolean);
}
const paperReferences={
  ...reading.references,
  ...window.ATLAS_DING_XUE.references,
  [window.ATLAS_YANG.paper.id]:window.ATLAS_YANG.references,
  [window.ATLAS_CHENG.paper.id]:window.ATLAS_CHENG.references,
  'paper-zhu-compelled-disclosure-2021':["research-question-disclosure-authority", "research-question-disclosure-cost-proportionality", "research-question-disclosure-enforcement", "example-us-fuel-label-consultation", "example-california-chemical-warning", "example-corrective-advertising-disclosure", "case-central-hudson-advertising", "case-zauderer-attorney-disclosure", "case-american-meat-country-label", "case-amestoy-dairy-label", "case-taiwan-interpretation-577", "law-cn-food-safety-labels", "research-question-usable-disclosure"],
  'paper-ning-disclosure-2020':["research-question-standard-terms-notice", "research-question-standard-terms-fairness", "example-ning-highlight-taobao-jd", "study-hillman-online-contract-reading", "study-plaut-bartlett-blind-consent", "study-mann-siebeneicher-retail-contracts", "study-marotta-wurgler-eula-scores", "study-jin-leslie-la-restaurant-grades", "case-eachnet-liu-2001", "case-gaochunmei-taobao-2017", "case-huang-pinduoduo-jurisdiction-2018", "case-berkson-gogo-2015", "case-specht-netscape-2002", "law-cn-civil-code-496", "law-cn-consumer-protection-26", "research-question-usable-disclosure", "example-restaurant-hygiene-ratings", "law-ecommerce"],
  'paper-gray-mapping-2023':[
  "research-question-dark-pattern-measurement",
  "research-question-dark-pattern-definitions",
  "research-question-dark-pattern-classification",
  "research-question-empirical-legal-translation",
  "study-gray-mapping-review",
  "survey-gray-research-context",
  "survey-gray-research-methods",
  "report-eu-behavioural-dark-patterns-2022",
  "report-ftc-bringing-dark-patterns-2022",
  "law-gdpr-2016"
],
  'paper-bargill-smart-disclosure-2015':['research-question-usable-disclosure','study-stango-zinman-tila','survey-hogarth-lee-refinance','survey-lee-hogarth-apr','example-restaurant-hygiene-ratings','proposal-cell-plan-intermediary','law-us-truth-in-lending'],
  'paper-isola-esposito-2025':['law-ucpd-2005','guide-edpb-deceptive-2023','law-dsa','research-question-dark-pattern-definitions','research-question-dark-pattern-classification','research-question-designer-intention','research-question-dark-patterns-vs-antipatterns','research-question-beneficial-design','research-question-ucpd-classification','study-isola-systematic-review','case-easyjet-insurance-ps7488'],
  'paper-mildner-social-2023':['law-california-ccpa','law-dsa','research-question-dark-pattern-classification', 'research-question-dark-pattern-measurement', 'research-question-user-recognition', 'research-question-adaptive-regulation', 'example-mildner-facebook-signup', 'example-mildner-instagram-contacts', 'example-mildner-tiktok-ads', 'example-mildner-twitter-profile', 'example-mildner-facebook-skip', 'example-mildner-twitter-follow', 'study-mildner-cognitive-walkthrough', 'study-mildner-user-survey'],
  'paper-timms-hostility-2025':["research-question-noncognitive-dark-patterns", "research-question-dark-patterns-vs-antipatterns", "research-question-designer-intention", "research-question-individual-public-harm", "research-question-dark-pattern-harm-types", "research-question-local-overall-interests", "example-mcafee-accept-risk", "example-trump-recurring-donations", "example-messenger-contact-sharing", "example-hover-and-hide-antipattern", "example-psn-recurring-subscription", "example-sports-direct-magazine", "example-figma-edit-sharing", "example-nyt-call-to-cancel"],
  'paper-ding-digital-power-2026':['law-eu-dma-2022','research-question-digital-power-regulation','research-question-multidimensional-digital-power','example-state-social-media-laws','example-facebook-privacy-vote','example-facebook-oversight-board','law-us-fosta-2018','law-us-take-it-down-2025'],
  'paper-mathur-dark-2021':['law-gdpr-2016','law-california-ccpa','law-ftc-section5','guide-ftc-endorsement-2023','bill-detour-2019','report-cnil-shaping-2019','report-ncc-deceived-2018','research-question-dark-pattern-measurement','research-question-dark-pattern-definitions','research-question-dark-pattern-classification','research-question-dark-pattern-normative-grounds','research-question-marketing-vs-dark-patterns','example-savage-fenty-cancellation','example-huffpost-cookie-refusal','example-virgin-active-checkboxes','example-shopping-deceptive-countdowns']
};
function conceptPaperID(fields){
  const archive=paperArchives.find(p=>p.doi && p.doi.toLowerCase()===fields.DOI?.toLowerCase());
  if(archive)return activePaperID(archive.id);
  return active().find(r=>r.kind==='paper' && (r.en===fields['文献'] || r.title===fields['文献']))?.id;
}
function conceptPassages(r){
  if(!r.body.startsWith('【文献】'))return [];
  return r.body.split(/\n+(?=【文献】)/).map(block=>{
    const fields={};
    let key='';
    for(const line of block.trim().split('\n')){
      const part=line.match(/^【(文献|作者|释义|划线|页码|DOI|批注)】(.*)$/);
      if(part){key=part[1];fields[key]=part[2].trim();}
      else if(key && line.trim())fields[key]+='\n'+line.trim();
    }
    return fields;
  });
}
window.AtlasContentReview.references(paperReferences,(paper,id)=>{
  const row=records.find(r=>r.id===id&&!r.deleted), activeID=activePaperID(paper);
  return !!(row&&activeID&&paperIDsForText(row.body).includes(activeID));
});
const citedByRecord = new Map();
for (const [paper, entries] of Object.entries(paperReferences)) {
  for (const id of entries) {
    if (!citedByRecord.has(id)) citedByRecord.set(id, []);
    citedByRecord.get(id).push(paper);
  }
}
function paperIDsForRecord(r){
  const explicit=(citedByRecord.get(r.id)||[]).map(activePaperID).filter(Boolean);
  if(isConcept(r)){
    const ids=conceptPassages(r).map(conceptPaperID).filter(Boolean);
    return [...new Set([...explicit,...ids,...paperIDsForText([r.source,r.url].join(' '))])];
  }

  return [...new Set([...explicit,...paperIDsForText([r.title,r.en,r.source,r.url,r.body].join(' '))])].filter(id=>id!==r.id);
}
const regulatoryRelations={
  ...window.ATLAS_DING_XUE.relations,
  ...window.ATLAS_YANG.relations,
  ...window.ATLAS_CHENG.relations,
  'law-cn-food-safety-labels':['research-question-disclosure-enforcement'],
  'law-cn-civil-code-496':['research-question-standard-terms-notice','research-question-standard-terms-fairness'],
  'law-cn-consumer-protection-26':['research-question-standard-terms-notice','research-question-standard-terms-fairness'],
  'report-ftc-bringing-dark-patterns-2022':['law-ftc-section5'],
  'report-eu-behavioural-dark-patterns-2022':['law-ucpd-2005'],
  'law-us-truth-in-lending':['research-question-usable-disclosure','study-stango-zinman-tila','survey-hogarth-lee-refinance','survey-lee-hogarth-apr'],
  'law-ucpd-2005':['research-question-ucpd-classification','research-question-dark-pattern-classification','case-easyjet-insurance-ps7488'],
  'law-gdpr-2016':['research-question-dark-pattern-normative-grounds'],
  'law-ftc-section5':['research-question-dark-pattern-normative-grounds'],
  'law-california-ccpa':['research-question-dark-pattern-definitions','research-question-designer-intention'],
  'law-dsa':['research-question-adaptive-regulation'],
  'bill-detour-2019':['research-question-dark-pattern-definitions']
};
function regulatoryLinks(r){
  const ids=new Set([...(regulatoryRelations[r.id]||[]),...Object.entries(regulatoryRelations).filter(([,values])=>values.includes(r.id)).map(([id])=>id)]);
  const related=active().filter(item=>ids.has(item.id));
  return related.length?`<section class="detail-section"><h2>相关条目</h2><div class="archive-links">${related.map(item=>`<button type="button" class="archive-link" data-action="peek" data-id="${e(item.id)}">${e(item.title)} ↗</button>`).join('')}</div></section>`:'';
}
function pdfPageLinks(paper, pages) {
  if (!paper?.pdf || !pages.length) return '';
  return [...new Set(pages)].filter(n=>Number.isSafeInteger(n) && n>0).map(n=>
    `<a class="question-source-link" href="${e(paper.pdf)}#page=${n}" target="_blank" rel="noopener noreferrer">PDF 第 ${n} 页 ↗</a>`).join(' ');
}
function readingLocation(value) {
  const [id, pages] = (value || '').trim().split('/');
  return pdfPageLinks(readingPapers.get(id), (pages || '').split(',').map(Number));
}
function readingCitations(r) {
  const entries=reading.citations[r.id];
  if (!entries) return '';
  return '<section class="detail-section"><h2>文献出处</h2>'+entries.map(item=>{
    const p=readingPapers.get(item.paper), id=activePaperID(item.paper);
    if (!p) return '';
    const title=e(p.authors+'（'+p.year+'）｜'+p.title);
    const link=id?`<button type="button" class="archive-link" data-action="peek" data-id="${e(id)}">${title} ↗</button>`:title;
    const excerpt=item.excerpt?`<details class="source-details"><summary>原文摘录</summary><blockquote>${e(item.excerpt)}</blockquote></details>`:'';
    const external=item.urls.filter(safeURL).map(u=>`<a class="question-source-link" href="${e(safeURL(u))}" target="_blank" rel="noopener noreferrer">原始材料 ↗</a>`).join(' ');
    return `<div class="archive-links">${link}${item.text?`<p class="prose">${e(item.text)}</p>`:''}${excerpt}<div class="concept-source-links">${pdfPageLinks(p,item.pages)}${external}</div></div>`;
  }).join('')+'</section>';
}
function paperButtons(ids){
  return [...new Set(ids)].map(id=>{
    const row=active().find(v=>v.id===id);
    if(!row)return '';
    const p=archiveForRecord(row);
    return peekLink(id,p?paperCitation(p):row.title,'inline-reference');
  }).join(' ');
}
function peekLink(id, label, css='archive-link') {
  return id ? `<button type="button" class="${css}" data-action="peek" data-id="${e(id)}">${e(label)} ↗</button>` : e(label);
}
function externalLink(url,label){
  return safeURL(url)?`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">${e(label)} ↗</a>`:'';
}
function section(title,content,css=''){
  return content ? `<section class="detail-section ${css}"><h2>${e(title)}</h2>${content}</section>` : '';
}
function prose(text){return text ? `<div class="prose">${linkedProse(text)}</div>` : '';}
function metadata(items){
  const fields=[...new Set(items.filter(Boolean))];
  return fields.length ? `<div class="reader-meta">${fields.map(t=>`<span>${e(t)}</span>`).join('')}</div>` : '';
}
function paperCitation(p){
  const authors=(p.authors||'').split('、').filter(Boolean);
  const name=s=>/[a-z]/i.test(s) ? s.split(/\s+/).at(-1) : s;
  const by=authors.length>2 ? name(authors[0])+' 等' : authors.map(name).join(' 与 ');
  return [by,/^[\u3400-\u9fff]/.test(p.title)?'《'+p.title+'》':p.title].filter(Boolean).join('｜');
}
function sourceCitations(r,label,extraDiscussion=''){
  const citations=reading.citations[r.id]||[];
  const papers=new Map();
  for(const item of citations){
    const p=readingPapers.get(item.paper);
    if(!p)continue;
    if(!papers.has(p.id))papers.set(p.id,{p,id:activePaperID(p.id),items:[]});
    papers.get(p.id).items.push(item);
  }
  for(const id of paperIDsForRecord(r)){
    const row=active().find(v=>v.id===id);
    const p=row && (archiveForRecord(row)||{title:row.en||row.title,authors:row.source,year:row.date});
    if(p&&!papers.has(p.id||id))papers.set(p.id||id,{p,id,items:[]});
  }
  const list=[...papers.values()];
  if(r.kind==='law'){
    const links=list.map(({p,id,items})=>{
      const pages=[...new Set(items.flatMap(item=>item.pages||[]))].filter(page=>Number.isSafeInteger(page)&&page>0);
      const location=[[p.year,p.venue].filter(Boolean).join('，'),pages.length?`PDF 第 ${pages.join('、')} 页`:''].filter(Boolean).join('，');
      return `<div class="cited-paper">${peekLink(id,paperCitation(p))}${location?`<p class="citation-place">${e(location)}</p>`:''}</div>`;
    }).join('');
    return section(label,links,'citation-section');
  }

  const sourceURL=safeURL(r.url);
  const example=isExample(r);
  const original=r.source||'';
  const same=example && list.length===1 && (sourceURL===list[0].p.url || (list[0].p.title&&original.includes(list[0].p.title)));
  const pinpoint=same && original.match(/第\s*[\d、，,—–\-\s]+页(?:，图\s*\d+)?/);
  const rows=list.map(({p,id,items})=>{
    const locator=same && original.match(/(?:CHI|DIS)\s+(?:19|20)\d{2}/);
    const loc=[locator?.[0] || [p.year,p.venue].filter(Boolean).join('，'),pinpoint?.[0]].filter(Boolean).join('，');
    return `<div class="cited-paper">${peekLink(id,paperCitation(p))}${loc?`<p class="citation-place">${e(loc)}</p>`:''}${items.map(item=>{
      const excerpt=item.excerpt?`<div class="question-excerpt"><h3>原文摘录</h3><blockquote>${e(item.excerpt)}</blockquote></div>`:'';
      const links=pdfPageLinks(p,item.pages||[])+(item.urls||[]).map(url=>externalLink(url,'原始材料')).join(' ');
      return excerpt+prose(item.text)+(links?`<div class="source-tools">${links}</div>`:'');
    }).join('')}</div>`;
  }).join('');
  const additional=example && original && !same ? prose(original) : '';
  const url=example && sourceURL ? `<div class="source-tools">${externalLink(sourceURL,sourceURL.includes('doi.org/')?'DOI':'查看来源')}</div>`:'';
  return section(label,rows+additional+prose(extraDiscussion)+url,'citation-section');
}
function outlineMarkup(items){
  return `<ol class="paper-outline">${items.map(([level,title])=>{
    const depth=Math.max(1,Number(level)||1);
    const prefix=title.match(/^(\s*(?:[一二三四五六七八九十]+、|[（(][一二三四五六七八九十\d]+[）)]|\d+(?:\.\d+)*[.)]?\s+))(.+)$/);
    return `<li class="outline-level-${depth}" style="--level:${depth-1}" aria-label="${e(title)}">${prefix?`<span class="outline-number">${e(prefix[1])}</span><span>${e(prefix[2])}</span>`:`<span class="outline-unnum">${e(title)}</span>`}</li>`;
  }).join('')}</ol>`;
}

function conceptBacklinks(p){
  if(p.kind!=='paper')return '';
  const concepts=active().filter(r=>isConcept(r) && paperIDsForRecord(r).includes(p.id));
  if(!concepts.length)return '';
  return '<section class="archive-section"><h2>概念</h2><div class="archive-links">'+concepts.map(r=>`<button type="button" class="archive-link" data-action="peek" data-id="${e(r.id)}">${e(r.title)} ↗</button>`).join('')+'</div></section>';
}
function archiveContent(p){
  const id=activePaperID(p.id);
  const links=active().filter(r=>r.id!==id&&paperIDsForRecord(r).includes(id));
  const groups=[['研究问题',isQuestion],['概念',isConcept],['实例',isExample],['案例',r=>r.kind==='case'],['法律规范',r=>r.kind==='law']];
  const backlinks=groups.map(([name,matches])=>{
    const items=links.filter(matches);
    return items.length?`<div class="reference-group"><h3>${name}</h3><div class="reference-list">${items.map(r=>peekLink(r.id,r.title)).join('')}</div></div>`:'';
  }).join('');
  const doi=p.doi?externalLink(p.url,(p.doiLabel||'DOI')+' · '+p.doi):externalLink(p.url,'文献来源');
  const pdf=p.pdf?`<a href="${e(p.pdf)}" target="_blank" rel="noopener noreferrer">${e(p.pdfLabel||'原文 PDF')} ↗</a>`:'';
  let venue=p.venue||'';
  const journal=venue.match(/^([^·]+?)\s*·\s*\((\d+)\)\s*·\s*(\d+)-(\d+)$/);
  if(journal && /[\u3400-\u9fff]/.test(journal[1]))venue=`《${journal[1].trim()}》${p.year} 年第 ${journal[2]} 期，第 ${journal[3]}—${journal[4]} 页`;
  const info=prose(venue)+((doi||pdf)?`<div class="source-tools">${doi}${pdf}</div>`:'');
  return `<article class="archive-article reader-paper"><header class="archive-header"><h1>${e(p.title)}</h1>${metadata([p.authors,p.year])}</header>${section('文献信息',info)}${section('原文摘要',p.abstract?`<p class="archive-abstract">${e(p.abstract)}</p>`:'')}${section('目录',p.outline?.length?outlineMarkup(p.outline):'')}${section('知识库中的引用',backlinks)}</article>`;
}

function paperDisplayRecord(r){
  if(r.kind!=='paper'||r.id!=='paper-scale')return r;
  return {...r,
    body:r.body.replace('阅读线索：分类标准、识别方法，以及“发现某种设计”与“证明违法”之间的区别。','阅读线索：分类标准、识别方法。'),
    note:r.note.replace('；法律评价仍需独立论证。','。').replace('法律评价仍需独立论证。','').trim()
  };
}
function peekContent(r){
  r=paperDisplayRecord(r);
  const reading=readingEntry(r);
  if(reading)return reading;
  const heading=`<header class="archive-header"><h1>${e(r.title)}</h1></header>`;
  const source=r.source?`<section class="archive-section"><h2>${r.kind==='law'?'原始材料':'文献出处'}</h2>${safeURL(r.url)?`<p><a href="${e(safeURL(r.url))}" target="_blank" rel="noopener noreferrer">${e(r.source)} ↗</a></p>`:`<p>${e(r.source)}</p>`}${paperButtons(paperIDsForRecord(r))}</section>`:'';
  const body=r.body?`<section class="archive-section"><div class="prose">${linkedProse(r.body)}</div></section>`:'';
  return `<article class="archive-article">${heading}${body}${(isExample(r)||r.kind==='law')?renderResearchFigure(r.id):''}${r.kind==='law'?regulatoryLinks(r):''}${conceptBacklinks(r)}${source}${readingCitations(r)}</article>`;
}
function showPeekEntry(id,push=true){
  id=window.AtlasContentReview.redirect(id);
  const r=active().find(x=>x.id===id);if(!r)return;
  if(!peek.open)peekStack=[];
  if(push){if(peekStack.length)peekStack[peekStack.length-1].scroll=peek.scrollTop;peekStack.push({id,scroll:0});}
  const previous=peekStack.length>1?'<button class="plain peek-back" data-action="peek-back">← 返回</button>':'<span></span>';
  peek.innerHTML=`<div class="peek-toolbar">${previous}<button type="button" class="close-button" data-action="close" aria-label="关闭预览">×</button></div><div class="peek-content">${peekContent(r)}</div>`;
  if(!peek.open)peek.showModal();peek.scrollTop=peekStack[peekStack.length-1]?.scroll||0;
}
function backPeek(){if(peekStack.length<2)return;peekStack.pop();showPeekEntry(peekStack[peekStack.length-1].id,false);}
function renderResearchFigure(key){
  const sources=[(window.ATLAS_MATHUR_FIGURES||{})[key], reading.figures[key]].filter(Boolean);
  return sources.flatMap(f=>[f,...(f.extra||[])]).filter(item=>/^assets\/(?:reading-20261123\/[a-z0-9-]+\.jpg|reading-20261124\/[a-z0-9-]+\.jpg|reading-ten-20261124\/[a-z0-9-]+\.jpg|reading-d25\/[a-z0-9-]+\.jpg|reading-a25\/[a-z0-9-]+\.jpg|reading-b25\/[a-z0-9-]+\.jpg|reading-c25\/[a-z0-9-]+\.jpg|reading-e25\/[a-z0-9-]+\.jpg|reading-f25\/[a-z0-9-]+\.jpg|mathur\/[a-z0-9-]+\.png|timms\/[a-z0-9-]+\.avif|mildner\/[a-z0-9-]+\.png|references\/[a-z0-9-]+\.(?:png|jpg)|isola\/[a-z0-9-]+\.png)$/.test(item.path)).map(item=>`<figure class="research-figure" data-figure="${e(key)}"><a href="${e(item.path)}" target="_blank" rel="noopener noreferrer"><img src="${e(item.path)}" alt="${e(item.alt)}" loading="lazy"></a><figcaption>${e(key==='research-question-user-recognition-s0782'?'图 2　识别调查的提问顺序。Di Geronimo 等，PDF 第 7 页。':item.caption)}</figcaption></figure>`).join('');
}
function questionParts(body){
  const text=body.trim().replace(/\r\n?/g,'\n');
  if(!text)return [];
  return text.split(/\n(?=【文献】)/).map(chunk=>{
    if(!chunk.startsWith('【文献】'))return {text:chunk};
    const fields={};let current='';
    for(const line of chunk.split('\n')){
      const m=line.match(/^【(文献|出处|原文|整理|图表|链接|页位)】(.*)$/);
      if(m){current=m[1];fields[current]=m[2];}
      else if(current==='链接'&&line.trim()){current='整理';fields[current]=(fields[current]||'')+'\n'+line;}
      else if(current&&current!=='链接')fields[current]+='\n'+line;
    }
    return fields;
  });
}
function discussionCount(body){
  return questionParts(body).filter(part=>part.text || part['原文']?.trim() || part['整理']?.trim() || part['图表']?.trim()).length;
}
function renderQuestionBody(body){
  const parts=questionParts(body);
  if(!parts.length)return '<div class="question-empty">暂无内容</div>';
  const entries=parts.map(fields=>{
    if(fields.text)return `<div class="prose question-content">${linkedProse(fields.text)}</div>`;
    const url=safeURL((fields['链接']||'').trim());
    const heading=(fields['文献']||'').trim();
    const ids=[...new Set(paperIDsForText([heading,url].join(' ')))];
    const source=ids.length===1?peekLink(ids[0],heading,'paper-heading-link'):e(heading);
    const tools=readingLocation(fields['页位'])+(url?externalLink(url,url.includes('doi.org/')?'DOI':'查看来源'):'')+(ids.length>1?paperButtons(ids):'');
    return `<section class="question-source"><header class="question-source-header"><h2>${source}</h2>${fields['出处']?`<p>${e(fields['出处'].trim())}</p>`:''}</header>${fields['原文']?`<div class="question-excerpt"><h3>原文摘录</h3><blockquote>${e(fields['原文'].trim())}</blockquote></div>`:''}${fields['图表']?renderResearchFigure(fields['图表'].trim()):''}${fields['整理']?`<div class="question-summary"><h3>AI 整理</h3>${prose(fields['整理'].trim())}</div>`:''}${tools?`<div class="source-tools">${tools}</div>`:''}</section>`;
  });
  if(parts.length===1 && parts[0].text)return entries[0];
  return `<div class="question-sources">${entries.join('')}</div>`;
}

const CASE_EXAMPLES={
  'case-vonage':{
    facts:'Vonage 向消费者和小企业提供网络电话服务，并按月自动收费。根据 FTC 起诉书，消费者可以通过网站、电话等方式开通服务；2017 年起，取消服务则需要致电专门的挽留人员。\n\nFTC 指出，取消电话号码在网站上较难找到，普通客服并不总会将用户转接至取消专线；专线服务时间有限，承诺的回电也未必兑现。部分消费者联系到工作人员后，还被告知需要支付开通时未清晰披露的提前终止费，有的人提出取消后仍被继续扣费。',
    result:'2022 年，FTC 向美国新泽西州联邦地区法院起诉 Vonage。双方同意的法院命令要求 Vonage 支付 1 亿美元，用于消费者退款；公司须提供容易找到、容易使用的取消方式，并通过消费者开通服务所使用的渠道提供取消途径。命令还要求公司在收费前取得消费者明确知情同意。\n\n2023 年 10 月，FTC 向 389,106 名消费者发放合计超过 9,940 万美元的退款。',
    legal:'FTC 在起诉书中援引《恢复在线购物者信心法》（ROSCA）第 4 条，主张 Vonage 未提供简便机制，使消费者停止定期收费。详见起诉书第 20—21 页。'
  },
  'case-epic':{
    facts:'Epic Games 运营游戏《堡垒之夜》，玩家可以购买游戏内的虚拟物品。根据 FTC 的指控，游戏中的按钮配置容易使玩家误触购买：例如在手机界面上，预览商品与购买按钮相邻；部分玩家在唤醒游戏或等待加载时也产生了意外消费。\n\nFTC 还指出，Epic 保存的支付信息使儿童可以在没有父母参与的情况下购买；部分消费者就未经授权的扣款向信用卡公司提出争议后，Epic 限制了其游戏账户。',
    result:'2022 年 12 月，FTC 公布针对 Epic Games 游戏内收费行为的指控与和解方案。2023 年 3 月，FTC 作出最终命令，要求 Epic 支付 2.45 亿美元用于消费者退款。\n\n命令禁止 Epic 利用暗黑模式收费，要求在扣费前取得消费者的明确同意，并禁止因消费者对未经授权的收费提出争议而限制其账户。',
    legal:''
  }
};
function cleanCaseText(value){
  return String(value||'').replaceAll('此条目记录该历史节点，不承担案件后续退款进展的自动更新。','').replaceAll('此条目不是法院争议事实的独立认定。','').trim();
}
function isUnchangedCase(r,seed){
  return Boolean(CASE_EXAMPLES[r.id]&&seed&&cleanCaseText(r.body)===cleanCaseText(seed.body)&&r.summary===seed.summary);
}
function splitCaseBody(value){
  const body=String(value||'');
  if(body.startsWith('法律依据：'))return {body:'',legal:body.slice('法律依据：'.length).trim()};
  const marker='\n法律依据：';const i=body.lastIndexOf(marker);
  return i<0?{body,legal:''}:{body:body.slice(0,i),legal:body.slice(i+marker.length).trim()};
}
function caseContent(r){
  const seed=window.ATLAS_SEED.find(x=>x.id===r.id);
  const example=isUnchangedCase(r,seed)?CASE_EXAMPLES[r.id]:null;
  const parts=splitCaseBody(cleanCaseText(r.body));
  let facts=example?example.facts:parts.body.replace(/^材料事实：/,'').replace(/\n程序性质：/g,'\n\n');
  const easy=r.id==='case-easyjet-insurance-ps7488';
  let discussion='';
  if(easy){
    const paragraphs=facts.split('\n\n');
    const last=paragraphs.at(-1);
    if(last.startsWith('Isola 与 Esposito 在讨论')){discussion=paragraphs.pop();facts=paragraphs.join('\n\n');}
  }
  const documents=[];
  const relatedMaterials=[];
  const audit=window.ATLAS_CASE_SOURCE_AUDIT?.[r.id];
  const addition=window.ATLAS_CASE_PRIMARY_20261126?.[r.id];
  const useAddition=addition && (r.url||'')===(addition.previousUrl||'');
  const addedUrls=new Set(useAddition?(addition.primary||[]).map(item=>item.url):[]);
  // Preserve a separately edited source supplied by the user.
  const useAudit=audit && (r.url||'')===(audit.previousUrl||'');
  if(useAudit){
    (audit.primary||[]).forEach(item=>documents.push(externalLink(item.url,item.label)));
    (audit.related||[]).filter(item=>!addedUrls.has(item.url)).forEach(item=>relatedMaterials.push(externalLink(item.url,item.label)));
  }else if(r.url && !addedUrls.has(r.url))documents.push(externalLink(r.url,r.source||'原始来源'));
  else if(!r.url && r.source)relatedMaterials.push(e(r.source));
  if(useAddition)(addition.primary||[]).filter(item=>!(useAudit&&(audit.primary||[]).some(existing=>existing.url===item.url))).forEach(item=>documents.push(externalLink(item.url,item.label)));
  if(easy)documents.push(externalLink('https://en.agcm.it/en/media/press-releases/2014/2/alias-2105','意大利竞争与市场管理局｜旅行保险执法公告（2014 年 2 月）'));
  if(r.id==='case-vonage')documents.push(externalLink('https://www.ftc.gov/system/files/ftc_gov/pdf/Vonage-Complaint.pdf','FTC 起诉书（PDF）'),externalLink('https://www.ftc.gov/system/files/ftc_gov/pdf/Vonage-Stipulated-Final-Order.pdf','FTC 和解命令（PDF）'));
  if(r.id==='case-epic')documents.push(externalLink('https://www.ftc.gov/legal-library/browse/cases-proceedings/1923203-epic-games-matter','FTC 案件材料'));
  let legal=example?example.legal:parts.legal;
  const originalCase=easy && window.ATLAS_QUESTION_DEFAULTS.find(v=>v.id===r.id);
  if(originalCase && r.body===originalCase.body){
    facts=facts.replace('该文件收取额外管理费','该文件收取 12 欧元管理费');
    legal='意大利《消费者法典》第 20、22、24、25 条。监管机关同时考察了购买保险时的信息遗漏，以及旅客申请退款时须承担的费用和手续。';
  }
  const quote=easy?`<div class="question-excerpt"><h3>决定书原文</h3><blockquote>“[…] setting onerous and disproportionate hindrances for the exercise of the consumer’s right to be refunded […]”</blockquote><p class="citation-place">意大利竞争与市场管理局，PS7488 号决定，第 93 段</p></div>`:'';
  return section('案件事实',prose(facts)+renderResearchFigure(r.id))+section('处理结果',prose(example?example.result:caseSummary(r)))+section('法律依据与理由',prose(legal)+quote)+section('分析',r.note&&r.note!==seed?.note?prose(r.note):'')+section('原始材料',documents.some(Boolean)?`<div class="source-links">${documents.join('')}</div>`:'')+section('相关资料',relatedMaterials.some(Boolean)?`<div class="source-links">${relatedMaterials.join('')}</div>`:'')+sourceCitations(r,'引用本案的文献',discussion)+regulatoryLinks(r);
}
function studyDistribution(r){
  if(r.id!=='study-mildner-user-survey'||!r.body.includes('426 次回答“有”，408 次“可能有”，710 次“没有”'))return '';
  const rows=[['有',426],['可能有',408],['没有',710]];
  return `<figure class="study-distribution"><figcaption>对含暗黑模式截图的 1,544 次评价</figcaption>${rows.map(([label,n])=>{
    const pct=(n/1544*100).toFixed(1);
    return `<div class="distribution-row"><span>${label}</span><span class="distribution-track" aria-hidden="true"><i style="width:${pct}%"></i></span><span>${n} 次</span><span>${pct}%</span></div>`;
  }).join('')}</figure>`;
}
function lawContent(r){
  const ecommerce=r.id==='law-ecommerce';
  const paragraphs=r.body.split(/\n\s*\n/);
  const commentary=ecommerce?paragraphs.filter(v=>v.startsWith('杨菲以')):[];
  const seed=window.ATLAS_SEED.find(v=>v.id===r.id);
  const body=paragraphs.filter(v=>!commentary.includes(v) && !(ecommerce && seed?.body===v)).join('\n\n');
  const originals=window.ATLAS_LAW_PRIMARY_20261126?.[r.id]||[];
  const originalUrls=new Set(originals.map(item=>item.url));
  const obsoleteFtc='https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title15-section45&num=0&edition=prelim';
  const official=r.url&&!originalUrls.has(r.url)&&!(r.id==='law-ftc-section5'&&r.url===obsoleteFtc)?externalLink(r.url,r.source||'官方文本'):(!r.url&&r.source?e(r.source):'');
  const quote=ecommerce?'电子商务经营者搭售商品或者服务，应当以显著方式提请消费者注意，不得将搭售商品或者服务作为默认同意的选项。':'';
  const materials=originals.length?originals.map(item=>`<div class="question-excerpt"><h3>${e(item.label)}</h3><blockquote>${e(item.quote).replace(/\n/g,'<br>')}</blockquote><div class="source-tools">${externalLink(item.url,item.linkLabel||'官方文本')}</div></div>`).join(''):(quote?`<blockquote>${e(quote)}</blockquote>`:'');
  const extraOfficial=(batchA25.lawSources?.[r.id]||[]).filter(item=>!originalUrls.has(item.url)).map(item=>externalLink(item.url,item.label)).join(' ');
  const headingText=[r.title,r.en,lawLevels[r.id],...originals.map(item=>item.label)].filter(Boolean).join(' ');
  const materialHeading=originals.length&&originals.every(item=>/摘要/.test(item.label))?'材料摘要'
    :originals.some(item=>/公告|委员会分析|项目介绍|法院引述/.test(item.label))?'材料原文'
    :/提案|草案|征求意见稿/.test(r.title)?'提案原文'
    :/报告|指南|指导|标准|声明|通报|规范守则|职业守则|立场文件|工作文件|项目介绍|研究报告|意见|报告|\b(?:report|guidelines?|standard)\b/i.test(headingText)?'材料原文'
    :'条文原文';
  const primary=section(materialHeading,materials+((official||extraOfficial)?`<div class="source-tools">${official} ${extraOfficial}</div>`:''),'law-material');
  const declared=new Set([...(regulatoryRelations[r.id]||[]),...Object.keys(regulatoryRelations).filter(id=>regulatoryRelations[id].includes(r.id))]);
  const related=active().filter(v=>v.id!==r.id && (declared.has(v.id)||v.patterns.some(name=>r.patterns.includes(name))));
  const conceptNames=new Set(r.patterns);
  const conceptTargets=active().filter(v=>isConcept(v)&&conceptNames.has(v.title));
  const all=[...new Map([...conceptTargets,...related].map(v=>[v.id,v])).values()];
  const types=[['研究问题',isQuestion],['概念',isConcept],['实例',isExample],['案例',v=>v.kind==='case'],['法律规范',v=>v.kind==='law'],['模式类型',v=>v.kind==='type']];
  const grouped=types.map(([name,match])=>{
    const items=all.filter(match);
    return items.length?`<div class="reference-group"><h3>${name}</h3><div class="reference-list">${items.map(v=>peekLink(v.id,v.title)).join('')}</div></div>`:'';
  }).join('');
  const patterns=r.patterns.filter(name=>!conceptTargets.some(v=>v.title===name)).map(name=>{
    return `<a class="pattern-link" href="#all?pattern=${encodeURIComponent(name)}">${e(name)} ↗</a>`;
  }).join('');
  return primary+renderResearchFigure(r.id)+sourceCitations(r,'文献讨论')+section('相关条目',grouped+(patterns?`<div class="reference-group"><h3>模式索引</h3><div class="reference-list">${patterns}</div></div>`:''));

}
function readingEntry(r,withActions=false){
  const p=archiveForRecord(r);
  if(p)return archiveContent(p);
  let content,metaValues=[],css;
  if(isQuestion(r)){
    css='question-article';metaValues=[questionGroups.find(([k])=>k===questionGroup(r))?.[1],discussionCount(r.body)+' 条论述'];
    content=renderQuestionBody(r.body)+regulatoryLinks(r);
  }else if(isConcept(r)){
    css='knowledge-article';metaValues=[r.discipline];content=conceptContent(r);
  }else if(isExample(r)){
    css='knowledge-article';const type=exampleTypeFor(r);
    const topics=r.tags.filter(t=>!['实例','概念',...exampleTypes].includes(t));
    metaValues=[type,r.en||r.date,...topics];
    const fig=renderResearchFigure(r.id),interfaceFirst=type==='界面与平台做法';
    const chart=studyDistribution(r);
    const split=chart?r.body.lastIndexOf('\n\n'):-1;
    const body=split>=0?prose(r.body.slice(0,split))+chart+prose(r.body.slice(split+2)):prose(r.body)+chart;
    content=(interfaceFirst?fig:'')+body+(interfaceFirst?'':fig)+sourceCitations(r,'来源文献');
  }else if(r.kind==='case'){
    css='case-article';metaValues=[r.region==='未标注'?'':r.region,caseDisplayDate(r)];
    if(r.id==='case-easyjet-insurance-ps7488')metaValues.push('意大利竞争与市场管理局','PS7488');
    content=caseContent(r);
  }else if(r.kind==='law'){
    css='law-article';metaValues=[lawJurisdiction(r),lawLevels[r.id],r.date,r.en];
    content=lawContent(r);
  }else{return '';}
  const trash='';
  return `<article class="article reader-article ${css}"><header class="article-header"><h1>${isConcept(r)?conceptTitle(r):e(r.title)}</h1>${metadata(metaValues)}</header><div class="article-body">${content}${trash}</div></article>`;
}

function reviseConceptExcerpts(record){
  const revisions=window.ATLAS_CONCEPT_EXCERPTS?.[record.id];
  if(!revisions)return record;
  const body=record.body.split(/\n\n(?=【文献】)/).map(block=>{
    const key=block.match(/^【批注】atlas-annotation:\/\/open-pdf\/library\/items\/[A-Z0-9]{8}\?page=\d+&annotation=([A-Z0-9]{8})$/m)?.[1];
    const revision=revisions[key];
    if(!revision?.excerpt)return block;
    return block.replace(/((?:^|\n)【划线】)([\s\S]*?)(?=\n【|$)/,(whole,label,quote)=>{
      return revision.previous.includes(quote)?label+revision.excerpt:whole;
    });
  }).join('\n\n');
  return body===record.body?record:{...record,body};
}
function highlightConcept(quote,record,sourceTerms){
  const names=[record.title,...[record.aliases,record.english].filter(Boolean).flatMap(s=>[s,...s.split(/[;；、()（）]/)]),...sourceTerms];
  const terms=[...new Set(names.map(t=>t.trim()).filter(Boolean))].sort((a,b)=>b.length-a.length);
  if(!terms.length)return e(quote);
  const patterns=terms.map(term=>{
    const literal=term.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/\s+/g,'\\s+');
    return (/^[a-z]/i.test(term)?'(?<![a-z])':'')+literal+(/[a-z]$/i.test(term)?'(?![a-z])':'');
  });
  const matches=new RegExp(patterns.join('|'),'giu');
  let html='',end=0;
  for(const match of quote.matchAll(matches)){
    html+=e(quote.slice(end,match.index))+'<mark>'+e(match[0])+'</mark>';
    end=match.index+match[0].length;
  }
  return html+e(quote.slice(end));
}
function conceptContent(r){
  const sources=new Map();
  for(const fields of conceptPassages(r)){
    const key=JSON.stringify([fields['文献'],fields['作者'],fields['批注'],fields['划线'],fields['页码'],fields.DOI]);
    if(!sources.has(key))sources.set(key,{fields,summaries:new Set()});
    if(fields['释义'])sources.get(key).summaries.add(fields['释义']);
  }
  const figure=reading.figures[r.id];
  const pdf=figure?.path.replace(/-p\d+(?:-[a-z0-9-]+)?\.jpg$/,'.pdf');
  const figurePaper=pdf && reading.papers.find(p=>p.pdf===pdf);
  let remainingFigure=renderResearchFigure(r.id);
  const sections=Array.from(sources.values(),({fields,summaries})=>{
    const paperID=conceptPaperID(fields);
    let illustration='';
    if(remainingFigure && (figurePaper?.title===fields['文献'] || (sources.size===1 && !figurePaper))){
      illustration=remainingFigure;remainingFigure='';
    }
    const doi=fields.DOI || '';
    const doiURL=/^10\.\d{4,9}\/[^\s]+$/i.test(doi)?safeURL('https://doi.org/'+doi):'';
    const annotation=fields['批注'] || '';
    const jump=annotation.match(/^atlas-annotation:\/\/open-pdf\/library\/items\/[A-Z0-9]{8}\?page=([1-9]\d*)&annotation=([A-Z0-9]{8})$/);
    const evidence=jump && window.ATLAS_CONCEPT_EXCERPTS?.[r.id]?.[jump[2]];
    const audited=jump && window.ATLAS_CONTENT_REVIEW.concepts.find(item=>item.id===r.id&&item.annotation===jump[2]&&item.quote===fields['划线']);
    const pages=audited?.pages||(evidence?.excerpt===fields['划线']?evidence?.pdfPages:null);
    const sourceTerms=[...(evidence?.terms||[]),...(window.ATLAS_CONTENT_REVIEW.terms[r.id]?.[jump?.[2]]||[]),...(audited?.terms||[])];
    const author=(fields['作者']||'').trim();
    const year=author.match(/[（(](\d{4}[a-z]?)[）)]$/i);
    const heading=[year?author.slice(0,year.index).trim():author,fields['文献']].filter(Boolean).join('｜');
    const pageLabel=pages?'PDF 第 '+pages.join('、')+' 页':fields['页码'];
    const location=[year?.[1],pageLabel].filter(Boolean).join(' · ');
    const excerpt=fields['划线']?`<div class="question-excerpt concept-excerpt"><h3>原文摘录</h3><blockquote>${highlightConcept(fields['划线'],r,sourceTerms)}</blockquote></div>`:'';
    const summary=summaries.size?`<div class="question-summary"><h3>AI 整理</h3>${Array.from(summaries,s=>`<div class="prose">${linkedProse(s)}</div>`).join('')}</div>`:'';
    return `<section class="question-source"><header class="question-source-header"><h2>${peekLink(paperID,heading,'paper-heading-link')}</h2>${location?`<p>${e(location)}</p>`:''}</header>${excerpt}${illustration}${summary}<div class="concept-source-links">${jump?pdfPageLinks(readingPapers.get(paperID),pages||[Number(jump[1])]):''}${doiURL?`<a href="${e(doiURL)}" target="_blank" rel="noopener noreferrer">DOI ↗</a>`:''}</div></section>`;
  });
  const body=sections.length?sections.join(''):`<div class="prose">${linkedProse(r.body)}</div>`;
  const url=safeURL(r.url), wiki=safeURL(r.wikiURL);
  const extraSource=r.source||url?`<section class="detail-section"><h2>文献出处</h2><p>${e(r.source)}</p>${url?`<a href="${e(url)}" target="_blank" rel="noopener noreferrer">查看来源 ↗</a>`:''}${paperButtons(paperIDsForText([r.source,r.url].join(' ')))}</section>`:'';
  const topics=r.tags.filter(t=>t!=='概念'&&t!==r.discipline);
  return `<div class="question-sources">${body}</div>${remainingFigure}${topics.length?`<section class="detail-section"><h2>关联话题</h2><p class="prose">${topics.map(e).join('、')}</p></section>`:''}${extraSource}${wiki?`<section class="detail-section concept-reference"><h2>参考链接</h2><a href="${e(wiki)}" target="_blank" rel="noopener noreferrer">维基百科 ↗</a></section>`:''}`;
}

function renderArticle(id){
  let r=records.find(x=>x.id===id&&!x.deleted);
  if(!r){main.innerHTML=`<div class="reading-toolbar"><a class="text-link" href="${listURL()}">关闭</a></div><div class="empty"><p>这条资料已移入回收站。</p><button class="button" data-action="backup">查看回收站</button></div>`;return;}
  r=paperDisplayRecord(r);
  const entry=readingEntry(r,true);
  if(entry){
    const archived=Boolean(archiveForRecord(r));
    const copy=r.kind==='law'?`<button class="plain" data-action="copy" data-id="${e(id)}">复制引文</button>`:'';
    const edit='';
    main.innerHTML=`<div class="reading-toolbar"><a class="text-link" href="${listURL()}">关闭</a><div class="reading-actions"><button class="plain" data-action="save" data-id="${e(id)}">${r.saved?'已收藏':'收藏'}</button>${copy}${edit}</div></div>${entry}`;return;
  }
  const linked=active().filter(x=>x.id!==id&&x.patterns.some(p=>r.patterns.includes(p)));
  const title=r.kind==='paper'&&r.en?r.en:r.title;
  const en=r.kind==='paper'?r.title:r.en;
  const heading={type:'识别要点',case:'事实与处理',paper:'文献线索',law:'条文与适用',note:'正文'};
  main.innerHTML=`<div class="reading-toolbar"><a class="text-link" href="${listURL()}">关闭</a><div class="reading-actions"><button class="plain" data-action="save" data-id="${e(id)}">${r.saved?'已收藏':'收藏'}</button><button class="plain" data-action="copy" data-id="${e(id)}">复制引文</button></div></div><article class="article"><header class="article-header"><div class="entry-meta"><span>${labels[r.kind]}</span>${r.region!=='通用'?`<span>${e(r.region)}</span>`:''}${r.date?`<span>${e(r.date)}</span>`:''}</div><h1 ${r.kind==='paper'&&/[a-zA-Z]/.test(title.charAt(0))?'lang="en"':''}>${e(title)}</h1>${en?`<p class="detail-en">${e(en)}</p>`:''}${r.summary?`<p class="detail-summary">${e(r.summary)}</p>`:''}</header><div class="article-body">${r.body?`<section class="detail-section"><h2>${heading[r.kind]}</h2><div class="prose">${linkedProse(r.body)}</div></section>`:''}${r.kind==='law'?regulatoryLinks(r)+renderResearchFigure(r.id):''}${conceptBacklinks(r)}${readingCitations(r)}${r.source||r.url?`<section class="detail-section source-box"><h2>来源</h2>${safeURL(r.url)?`<a href="${e(safeURL(r.url))}" target="_blank" rel="noopener noreferrer">${e(r.source||'原始来源')} ↗</a>`:`<p>${e(r.source)}</p>`}${paperButtons(paperIDsForRecord(r))}</section>`:''}${r.note?`<section class="detail-section note-box"><h2>${r.kind==='paper'?'对论文的启发':'研究笔记'}</h2><div class="prose">${e(r.note)}</div></section>`:''}${r.patterns.length&&r.kind!=='type'?`<section class="detail-section"><h2>相关模式</h2><div class="pattern-links">${r.patterns.map(p=>`<a class="pattern-link" href="#all?pattern=${encodeURIComponent(p)}">${e(p)}</a>`).join('')}</div></section>`:''}${linked.length?`<section class="detail-section related-section"><h2>相关资料</h2>${['type','case','paper','law','note'].map(kind=>{const group=linked.filter(x=>x.kind===kind);return group.length?`<div class="related-group"><h3>${labels[kind]}</h3>${group.map(x=>`<a class="related-link" href="${entryURL(x.id)}">${e(x.kind==='paper'&&x.en?x.en:x.title)}<span aria-hidden="true">→</span></a>`).join('')}</div>`:''}).join('')}</section>`:''}</div></article>`;
}
function field(name,label,value='',extra=''){return `<label class="field">${label}<input name="${name}" value="${e(value)}" ${extra}></label>`}
function openQuestionEditor(id){
  const r=records.find(x=>x.id===id)||{title:'',body:''};dirty=false;
  editor.innerHTML=`${modalHead('')}<div class="dialog-body"><h2 class="form-title" id="editor-title">${id?'编辑研究问题':'新建研究问题'}</h2><form id="question-form" data-id="${e(id||'')}">${field('title','问题名称',r.title,'required maxlength="500"')}<label class="field">问题分类<select name="questionCategory">${questionGroups.map(([key,label])=>`<option value="${e(key)}" ${questionGroup(r)===key?'selected':''}>${e(label)}</option>`).join('')}</select></label><label class="field">内容<textarea name="body" rows="14">${e(r.body||'')}</textarea></label><p class="form-error" id="form-error" role="alert"></p><div class="dialog-actions"><button type="submit" class="button primary">保存</button><button type="button" class="button" data-action="close">取消</button></div></form></div>`;
  showModal(editor);
}
function saveQuestion(form){
  const f=new FormData(form),id=form.dataset.id,old=records.find(r=>r.id===id);
  try{
    const r=normalize({...old,id:id||'question-'+crypto.randomUUID(),kind:'note',title:String(f.get('title')||''),body:String(f.get('body')||''),questionCategory:String(f.get('questionCategory')||old?.questionCategory||questionGroup(old||{})),region:old?.region||'通用',tags:[...new Set([...(old?.tags||[]),'研究问题'])],questionTidyVersion:1,saved:old?.saved||false,deleted:false,updated:new Date().toISOString()});
    if(commit(old?records.map(x=>x.id===id?r:x):[...records,r])){dirty=false;editor.close();openDetail(r.id);toast('已保存')}
  }catch(err){document.querySelector('#form-error').textContent=err.message}
}
function openCaseEditor(id){
  const r=records.find(x=>x.id===id)||{title:'',region:'',date:'',body:'',summary:'',source:'',url:'',note:'',sourceNote:''};
  const seed=window.ATLAS_SEED.find(x=>x.id===r.id);
  const example=isUnchangedCase(r,seed)?CASE_EXAMPLES[r.id]:null;
  const parts=splitCaseBody(cleanCaseText(r.body));
  parts.body=parts.body.replace(/^材料事实：/,'').replace(/\n程序性质：/g,'\n\n');dirty=false;
  editor.innerHTML=`${modalHead('')}<div class="dialog-body"><h2 class="form-title" id="editor-title">${id?'编辑案例':'收录案例'}</h2><form id="case-form" data-id="${e(id||'')}">${field('title','案例名称',r.title,'required maxlength="500"')}<div class="form-grid">${field('region','地区',r.region,'maxlength="200"')}${field('date','日期',r.date,'type="date"')}</div><label class="field">案件事实<textarea name="body" rows="5">${e(example?example.facts:parts.body)}</textarea></label><label class="field">处理结果<textarea name="summary" rows="4" maxlength="3000">${e(example?example.result:r.summary)}</textarea></label><label class="field">法律依据<textarea name="legal" rows="4">${e(example?example.legal:parts.legal)}</textarea></label>${field('source','来源名称',r.source,'maxlength="1000"')}${field('url','原始材料链接',r.url,'type="url" placeholder="https://…"')}<label class="field">分析<textarea name="note" rows="4">${e(r.note||'')}</textarea></label><p class="form-error" id="form-error" role="alert"></p><div class="dialog-actions"><button type="submit" class="button primary">保存</button><button type="button" class="button" data-action="close">取消</button></div></form></div>`;
  showModal(editor);
}
function saveCase(form){
  const f=new FormData(form),id=form.dataset.id,old=records.find(r=>r.id===id);
  try{
    const facts=String(f.get('body')||'').trim(),legal=String(f.get('legal')||'').trim();
    const body=facts+(legal?(facts?'\n':'')+'法律依据：'+legal:'');
    const r=normalize({...old,id:id||'case-'+crypto.randomUUID(),kind:'case',title:String(f.get('title')||''),region:String(f.get('region')||''),date:String(f.get('date')||''),body,summary:String(f.get('summary')||''),source:String(f.get('source')||''),url:String(f.get('url')||''),sourceNote:old?.sourceNote||'',note:String(f.get('note')||''),patterns:old?.patterns||[],tags:old?.tags||[],saved:old?.saved||false,deleted:false,updated:new Date().toISOString()});
    if(commit(old?records.map(x=>x.id===id?r:x):[...records,r])){dirty=false;editor.close();openDetail(r.id);toast('已保存')}
  }catch(err){document.querySelector('#form-error').textContent=err.message}
}
function openKnowledgeEditor(id){
  const r=records.find(x=>x.id===id)||{title:'',body:'',en:'',tags:[],source:'',url:''};
  const example=id?isExample(r):state.view==='example',label=example?'实例':'概念';dirty=false;
  editor.innerHTML=`${modalHead('')}<div class="dialog-body"><h2 class="form-title" id="editor-title">${id?'编辑':'新建'}${label}</h2><form id="knowledge-form" data-id="${e(id||'')}" data-kind="${label}">${field('title','标题',r.title,'required maxlength="500"')}<label class="field">${example?'具体内容':'定义'}<textarea name="body" rows="7">${e(r.body||'')}</textarea></label>${example?`<label class="field">类型<select name="exampleType" class="select">${exampleTypes.map(t=>`<option value="${e(t)}" ${exampleTypeFor(r)===t?'selected':''}>${e(t)}</option>`).join('')}</select></label>${field('en','发生时间',r.en,'maxlength="200"')}`:`<label class="field">概念分类<select name="conceptCategory">${conceptGroups.map(([key,label])=>`<option value="${key}" ${conceptGroup(r)===key?'selected':''}>${label}</option>`).join('')}</select></label>${field('aliases','中文同义名称',r.aliases||'','maxlength="1500"')}${field('english','英文名称',r.english||'','maxlength="1500"')}${field('discipline','所属领域',r.discipline||'','maxlength="500"')}${field('wikiURL','维基百科链接',r.wikiURL||'','type="url"')}`}${example?`<fieldset class="field"><legend>所属话题</legend><div class="pattern-options">${exampleTopicGroups.map(t=>`<label><input type="checkbox" name="exampleTopics" value="${e(t)}" ${(r.exampleTopics||[]).includes(t)?'checked':''}>${e(t)}</label>`).join('')}</div></fieldset>`:''}${field('tags',example?'详细标签（用逗号分隔）':'关联话题（用逗号分隔）',r.tags.filter(t=>!['实例','概念',...exampleTypes].includes(t)).join('，'),'maxlength="1500"')}${field('source','文献出处',r.source,'maxlength="1000"')}${field('url','相关链接',r.url,'type="url" placeholder="https://…"')}<p class="form-error" id="form-error" role="alert"></p><div class="dialog-actions"><button type="submit" class="button primary">保存</button><button type="button" class="button" data-action="close">取消</button></div></form></div>`;showModal(editor);
}
function saveKnowledge(form){
  const f=new FormData(form),id=form.dataset.id,old=records.find(r=>r.id===id),label=form.dataset.kind==='实例'?'实例':'概念';
  try{const tags=String(f.get('tags')||'').split(/[,，、]/).map(t=>t.trim()).filter(Boolean);
    const r=normalize({...old,id:id||'knowledge-'+crypto.randomUUID(),kind:'note',title:String(f.get('title')||''),body:String(f.get('body')||''),en:label==='实例'?String(f.get('en')||''):old?.en||'',aliases:label==='概念'?String(f.get('aliases')||''):old?.aliases||'',english:label==='概念'?String(f.get('english')||''):old?.english||'',discipline:label==='概念'?String(f.get('discipline')||''):old?.discipline||'',wikiURL:label==='概念'?String(f.get('wikiURL')||''):old?.wikiURL||'',conceptCategory:label==='概念'?String(f.get('conceptCategory')||conceptGroup(old||{})):'',conceptEdition:label==='概念'?1:0,conceptMetaVersion:old?.conceptMetaVersion||(label==='概念'?1:0),exampleTopics:label==='实例'?f.getAll('exampleTopics').filter(t=>exampleTopicGroups.includes(t)):old?.exampleTopics||null,tags:[label,...(label==='实例'?[exampleTypes.includes(f.get('exampleType'))?f.get('exampleType'):old?exampleTypeFor(old):exampleTypes[0]]:[]),...tags.filter(t=>!exampleTypes.includes(t))],source:String(f.get('source')||''),url:String(f.get('url')||''),saved:old?.saved||false,deleted:false,updated:new Date().toISOString()});
    if(commit(old?records.map(x=>x.id===id?r:x):[...records,r])){dirty=false;editor.close();openDetail(r.id);toast('已保存')}
  }catch(err){document.querySelector('#form-error').textContent=err.message}
}
function openEditor(id){const r=records.find(x=>x.id===id)||{kind:kinds.includes(state.view)?state.view:'case',date:today(),patterns:[],region:'中国'};dirty=false;editor.innerHTML=`${modalHead('')}<div class="dialog-body"><h2 class="form-title" id="editor-title">${id?'编辑资料':'收录资料'}</h2><form id="entry-form" data-id="${e(id||'')}"><label class="field">条目类别<select name="kind">${kinds.filter(k=>!['note','type'].includes(k)||k===r.kind).map(k=>`<option value="${k}" ${r.kind===k?'selected':''}>${labels[k]}</option>`).join('')}</select></label>${field('title','标题 *',r.title,'required maxlength="500"')}${field('en','英文标题 / 副标题',r.en,'maxlength="1500"')}<label class="field">一句话摘要<textarea name="summary" maxlength="3000">${e(r.summary||'')}</textarea></label><label class="field">正文 / 事实与程序状态<textarea name="body" rows="5">${e(r.body||'')}</textarea></label><div class="field">关联模式<div class="pattern-options">${patternNames().map(p=>`<label><input type="checkbox" name="patterns" value="${e(p)}" ${r.patterns.includes(p)?'checked':''}>${e(p)}</label>`).join('')}</div></div><div class="form-grid">${field('region','法域 / 地区',r.region,'maxlength="200"')}${field('date','材料日期',r.date,'type="date"')}</div>${field('tags','研究标签（用逗号分隔）',(r.tags||[]).join('，'),'maxlength="1500"')}${field('source','来源名称 / 作者与出处',r.source,'maxlength="1000"')}${field('url','原始来源链接',r.url,'type="url" placeholder="https://…"')}<label class="field">自己的分析 / 对论文的启发<textarea name="note" rows="4">${e(r.note||'')}</textarea></label><p class="form-error" id="form-error" role="alert"></p><div class="dialog-actions"><button type="submit" class="button primary">保存条目</button><button type="button" class="button" data-action="close">取消</button></div></form></div>`;showModal(editor)}
function saveEntry(form){const f=new FormData(form),id=form.dataset.id,old=records.find(r=>r.id===id);try{const values=Object.fromEntries(f.entries());const r=normalize({...old,...values,id:id||'entry-'+crypto.randomUUID(),patterns:f.getAll('patterns'),tags:String(f.get('tags')||'').split(/[,，、]/),saved:old?.saved||false,deleted:false,updated:new Date().toISOString()});if(r.kind==='type'&&!r.patterns.includes(r.title))r.patterns.unshift(r.title);let next=old?records.map(x=>x.id===id?r:x):[...records,r];if(old?.kind==='type'&&r.kind==='type'&&old.title!==r.title){next=next.map(x=>({...x,patterns:[...new Set(x.patterns.map(p=>p===old.title?r.title:p))]}))}if(commit(next)){dirty=false;editor.close();openDetail(r.id);toast('已保存')}}catch(err){document.querySelector('#form-error').textContent=err.message}}
function openUtility(title,content){utility.innerHTML=`${modalHead('')}<div class="dialog-body"><h2 id="utility-title" class="form-title">${e(title)}</h2>${content}</div>`;showModal(utility)}
function openBackup(){
  openUtility('数据与备份',`<div class="utility-text"><p>资料保存在当前浏览器。换设备或网址前，请导出备份。</p></div><div class="backup-actions"><button class="button primary" data-action="export">导出 JSON</button><button class="button" data-action="import">导入备份</button>${storageError?'<button class="button" data-action="export-raw">导出原始数据</button>':''}</div><h3 class="utility-subtitle">回收站 <span>${records.filter(r=>r.deleted).length}</span></h3>${records.some(r=>r.deleted)?records.filter(r=>r.deleted).map(r=>`<div class="trash-row"><span>${e(r.title)}</span><button class="button small" data-action="restore" data-id="${e(r.id)}">恢复</button></div>`).join(''):'<p class="utility-text">暂无内容</p>'}`);
}
function exportFile(content,filename){const blob=new Blob([content],{type:'application/json;charset=utf-8'});const link=document.createElement('a');const u=URL.createObjectURL(blob);link.href=u;link.download=filename;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function exportAll(){if(storageError){try{exportFile(localStorage.getItem(KEY)||'',`暗黑模式_原始数据_${today()}.json`);toast('已导出原始数据，请保留文件后再恢复。')}catch{toast('浏览器拒绝读取原始数据，无法导出。')}return}exportFile(backupData(),`暗黑模式_知识库备份_${today()}.json`);toast('已生成备份')}
async function readImport(file){if(!file)return;try{if(file.size>5*1024*1024)throw new Error('文件超过 5 MB，请拆分后导入。');const parsed=parseBackup(await file.text());pendingImport=parsed;const replacing=storageError?0:parsed.filter(r=>records.some(x=>x.id===r.id)).length;openUtility('预览导入',`<div class="utility-text"><p>备份包含 <strong>${parsed.length}</strong> 条记录，其中 ${parsed.length-replacing} 条为新增，${replacing} 条会替换同 id 的本地记录。本地其他记录继续保留。</p><p>${storageError?"当前数据无法解析，恢复导入将用此备份替换原始数据；请先导出原始数据留存。":"如备份较旧，请先导出当前数据。"}</p></div><ul class="import-preview">${parsed.map(r=>`<li>${e(labels[r.kind])} · ${e(r.title)}${r.deleted?'（回收站）':''}</li>`).join('')}</ul><div class="backup-actions"><button class="button" data-action="export">先导出当前备份</button><button class="button primary" data-action="confirm-import">${storageError?"恢复备份":"合并导入"} ${parsed.length} 条</button><button class="button" data-action="close">取消</button></div>`)}catch(err){toast('未导入：'+err.message)}finally{document.querySelector('#import-file').value=''}}
function closeDialog(dialog){if(dialog===editor&&dirty){openUtility('保留尚未保存的编辑',`<p class="utility-text">条目还有未保存的改动。你可以返回继续编辑，或放弃本次改动。</p><div class="backup-actions"><button class="button primary" data-action="continue-edit">继续编辑</button><button class="button" data-action="discard-edit">放弃改动</button></div>`);return}dialog.close()}
async function action(button){const act=button.dataset.action,id=button.dataset.id,r=records.find(x=>x.id===id);switch(act){case'filter':changeFacet(button.dataset.field,button.value);break;
  case'toggle-filters':moreFiltersOpen=!moreFiltersOpen;renderFilters();document.getElementById('facet-toggle')?.focus({preventScroll:true});break;
  case'clear-facets':Object.assign(state,facetDefaults);rememberFilters();renderResults();document.querySelector('.facet-options button')?.focus({preventScroll:true});break;
  case'peek':showPeekEntry(id);break;case'peek-back':backPeek();break;case'new':if(state.view==='example'||state.view==='concept')openKnowledgeEditor();else if(state.view==='issue')openQuestionEditor();else if(state.view==='case')openCaseEditor();else openEditor();break;case'detail':openDetail(id);break;case'edit':if(isExample(r)||isConcept(r))openKnowledgeEditor(id);else if(isQuestion(r))openQuestionEditor(id);else if(r?.kind==='case')openCaseEditor(id);else openEditor(id);break;case'close':closeDialog(button.closest('dialog'));break;case'continue-edit':utility.close();break;case'discard-edit':dirty=false;utility.close();editor.close();break;case'clear-search':state.query='';document.querySelector('#search').value='';rememberFilters();renderResults();document.querySelector('#search').focus();break;case'pattern':state.pattern=button.dataset.pattern||'';rememberFilters();renderLibrary();break;case'save':if(!r)break;if(commit(records.map(x=>x.id===id?{...x,saved:!x.saved}:x))){toast(r.saved?'已取消收藏':'已收藏')}break;case'trash':if(!r)break;if(commit(records.map(x=>x.id===id?{...x,deleted:true}:x))){route(state.view,filterParams());toast('已移入回收站')}break;case'restore':if(commit(records.map(x=>x.id===id?{...x,deleted:false}:x))){openBackup();toast('条目已恢复。')}break;case'backup':openBackup();break;case'export':exportAll();break;case'export-raw':try{exportFile(localStorage.getItem(KEY)||'',`暗黑模式_原始数据_${today()}.json`)}catch{toast('浏览器不允许读取原始数据。')}break;case'import':document.querySelector('#import-file').click();break;case'confirm-import':if(!pendingImport)break;{const map=new Map((storageError?[]:records).map(x=>[x.id,x]));pendingImport.forEach(x=>map.set(x.id,x));if(commit(includeQuestionDefaults([...map.values()]),!!storageError)){pendingImport=null;utility.close();toast('备份已合并导入。')}}break;case'copy':if(!r)break;{const citation=[r.source,r.en||r.title,r.date,r.url].filter(Boolean).join('. ');try{await navigator.clipboard.writeText(citation);toast('已复制引文')}catch{openUtility('复制引文',`<p class="utility-text">浏览器未授予剪贴板权限，可手动选择下方文字复制。</p><textarea aria-label="引文" class="copy-citation">${e(citation)}</textarea>`)}}break;case'about':openUtility('关于',`<div class="utility-text"><p>暗黑模式：案例、文献与法律规范。</p><p>栏目结构参考 <a href="https://deceptive.design/" target="_blank" rel="noopener noreferrer">Deceptive Patterns</a>，中文说明独立编写，材料逐条标注出处。</p></div>`);break}}
document.addEventListener('click',event=>{const b=event.target.closest('[data-action]');if(b){event.preventDefault();if(['new','edit','trash','backup','about','restore','export','export-raw','import','confirm-import'].includes(b.dataset.action))return;action(b)}});
document.addEventListener('submit',event=>{if(event.target.id==='search-form'){event.preventDefault();const q=document.querySelector('#search').value.trim();state.query=q;rememberFilters();renderResults()}if(event.target.id==='entry-form'){event.preventDefault();saveEntry(event.target)}if(event.target.id==='question-form'){event.preventDefault();saveQuestion(event.target)}if(event.target.id==='knowledge-form'){event.preventDefault();saveKnowledge(event.target)}if(event.target.id==='case-form'){event.preventDefault();saveCase(event.target)}});
document.addEventListener('input',event=>{if(event.target.closest('#entry-form')||event.target.closest('#question-form')||event.target.closest('#knowledge-form')||event.target.closest('#case-form'))dirty=true;if(event.target.id==='search'){state.query=event.target.value;rememberFilters();renderResults()}});
document.addEventListener('change',event=>{if(event.target.id==='import-file')readImport(event.target.files[0])});
document.addEventListener('keydown',event=>{const editing=/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)||document.activeElement.isContentEditable;if(event.key==='Escape'&&state.entry&&!document.querySelector('dialog[open]')){event.preventDefault();location.hash=listURL().replace(/&amp;/g,'&');return;}if((event.key==='/'&&!editing)||(event.key.toLowerCase()==='k'&&(event.ctrlKey||event.metaKey))){if(document.querySelector('dialog[open]'))return;event.preventDefault();document.querySelector('#search')?.focus()}});
editor.addEventListener('cancel',event=>{if(dirty){event.preventDefault();closeDialog(editor)}});
for(const dialog of[editor,utility]){dialog.addEventListener('close',()=>{if(!document.querySelector('dialog[open]')&&opener?.isConnected)opener.focus()})}
let listReturn=null;
let demoReturnTop=0, demoReviewReturnTop=null;
let closingPane=null;
window.addEventListener('hashchange',async ()=>{
  closingPane?.cancel();
  closingPane=null;
  if(location.hash==='#main'){main.focus();return;}
  if(editor.open)return;
  const previous=state, previousTop=window.scrollY;
  const previousList=listURL();
  const target=location.hash;
  const [view,query]=target.slice(1).split('?');
  if(previous.entry && view===previous.view && !new URLSearchParams(query).get('entry')){
    const pane=document.querySelector('.detail-pane');
    if(pane?.animate && window.matchMedia('(prefers-reduced-motion: no-preference)').matches){
      const exit=pane.animate({opacity:0,transform:'translateX(16px)'},{duration:150,easing:'ease-in'});
      closingPane=exit;
      pane.inert=true;
      try { await exit.finished; }
      catch { return; }
      finally { pane.inert=false; }
      if(closingPane!==exit)return;
      closingPane=null;
      if(location.hash!==target)return;
    }
  }
  if(previous.view==='type'&&!previous.demo&&view==='type'&&['subscription','contacts','interface','nagging','sneaking','social','urgency'].includes(new URLSearchParams(query).get('demo')))demoReturnTop=previousTop;
  readRoute();
  if(previous.view==='type'&&previous.demo&&state.view==='type'&&!state.demo){
    window.scrollTo({top:demoReturnTop,behavior:'instant'});
    return;
  }
  if(state.entry){
    if(previous.view!==state.view)listReturn=null;
    else if(!previous.entry)listReturn={entry:state.entry,list:previousList,top:previousTop};
    return;
  }
  const row=previous.entry && previous.view===state.view ? document.getElementById('row-'+previous.entry) : null;
  const original=row && listReturn?.entry===previous.entry && listReturn.list===listURL();
  if(row && !original)row.scrollIntoView({block:'center'});
  else window.scrollTo({top:original?listReturn.top:0,behavior:'instant'});
  listReturn=null;
});
window.addEventListener('message',event=>{
  const frame=main.querySelector('.demo-frame');
  if(!frame||event.source!==frame.contentWindow||event.origin!==location.origin)return;
  if(event.data?.type==='atlas-demo-review'){
    demoReviewReturnTop=Number.isFinite(event.data.returnTop)?event.data.returnTop:window.scrollY;
    window.scrollTo({top:window.scrollY+frame.getBoundingClientRect().top-18,behavior:'instant'});
    return;
  }
  if(event.data?.type==='atlas-demo-resume'){
    if(demoReviewReturnTop!==null)window.scrollTo({top:demoReviewReturnTop,behavior:'instant'});
    demoReviewReturnTop=null;
    return;
  }
  if(event.data?.type!=='atlas-demo-height')return;
  const height=Number(event.data.height);
  if(Number.isFinite(height)&&height>=200&&height<=10000)frame.style.height=Math.ceil(height)+'px';
});
window.addEventListener('storage',event=>{if(event.key===KEY){setFavorites(event.newValue);render();}});
window.addEventListener('beforeunload',event=>{if(dirty){event.preventDefault();event.returnValue=''}});
readRoute();
})();

'use strict';
window.ATLAS_KNOWLEDGE_DEFAULTS = [
  {
    id: 'example-state-social-media-laws', kind: 'note', title: '美国两州：社交平台观点歧视禁令',
    tags: ['实例', '平台公法规制', '观点歧视'], status: '研究笔记', region: '美国',
    body: '丁晓东在讨论数字平台公法规制时介绍，美国德克萨斯州与佛罗里达州的社交法案规定，社交平台不得基于用户观点进行歧视性封禁。',
    source: '丁晓东：《数字权力的法律规制》，《比较法研究》2026 年第 1 期，第 21 页。',
    url: 'http://lib.cqvip.com/Qikan/Article/Detail?id=7203129012'
  },
  {
    id: 'example-facebook-privacy-vote', kind: 'note', title: 'Facebook：隐私政策用户投票',
    tags: ['实例', '平台公法规制', '用户参与'], status: '研究笔记', region: '美国',
    body: '丁晓东在讨论平台治理中的民主程序与公众参与时介绍，Facebook 曾就其隐私政策条款发起用户投票。',
    source: '丁晓东：《数字权力的法律规制》，《比较法研究》2026 年第 1 期，第 21 页。',
    url: 'http://lib.cqvip.com/Qikan/Article/Detail?id=7203129012'
  },
  {"kind": "note", "status": "研究笔记", "id": "example-facebook-oversight-board", "title": "Facebook：监督委员会", "tags": ["实例", "平台公法规制", "内容审核", "平台治理"], "region": "美国", "body": "丁晓东在讨论平台争议解决时介绍，Facebook 组建监督委员会，成员包括法律专业人士；该委员会常被类比为平台内部的“最高法院”。", "source": "丁晓东：《数字权力的法律规制》，《比较法研究》2026 年第 1 期，第 21—22 页。监督委员会官网：治理文件。", "url": "https://www.oversightboard.com/governance/"},
  {"id": "law-us-fosta-2018", "kind": "law", "title": "美国《允许各州和受害者打击网络性贩运法》", "en": "Allow States and Victims to Fight Online Sex Trafficking Act of 2017（FOSTA）", "date": "2018-04-11", "region": "美国", "status": "来源已核对", "tags": ["平台责任", "性贩运", "内容治理", "第230条"], "patterns": [], "summary": "2018 年美国联邦法，涉及促进卖淫行为的刑事责任及性贩运相关诉讼与第 230 条豁免的关系。", "body": "第 3 节在《美国法典》第 18 编新增 § 2421A，规定以促进或便利他人卖淫为目的经营互动计算机服务等行为的刑事责任，并规定涉及促进性贩运等加重情形。\n\n第 4 节修改《通信规范法》第 230 条：在满足法定条件时，保留与性贩运有关的民事请求和州刑事追诉的适用空间。\n\n丁晓东在讨论平台内容管理时提到该法（《数字权力的法律规制》，第 28 页）。上述内容根据法案公布文本整理。", "source": "美国国会：Pub. L. No. 115-164, 132 Stat. 1253（2018），第 3—4 节。", "url": "https://www.congress.gov/115/plaws/publ164/PLAW-115publ164.pdf"},
  {"id": "law-us-take-it-down-2025", "kind": "law", "title": "美国《TAKE IT DOWN Act》", "en": "Tools to Address Known Exploitation by Immobilizing Technological Deepfakes on Websites and Networks Act", "date": "2025-05-19", "region": "美国", "status": "来源已核对", "tags": ["平台责任", "私密影像", "通知删除", "内容治理"], "patterns": [], "summary": "2025 年美国联邦法，涉及未经同意发布私密影像的刑事责任及平台通知删除程序。", "body": "第 2 节对符合规定条件的故意发布未经同意的私密影像行为设立联邦刑事规定，涵盖符合条文条件的真实影像与数字伪造影像。\n\n第 3 节要求受规制平台建立通知删除程序；收到有效删除请求后，平台应在 48 小时内删除影像，并合理努力识别和删除已知的相同副本。该程序须在法案生效后一年内建立，FTC 负责执行相关规定。\n\n丁晓东在讨论平台内容管理时提到该法（《数字权力的法律规制》，第 28 页）。上述内容根据法案公布文本整理。", "source": "美国国会：Pub. L. No. 119-12, 139 Stat. 55（2025），第 2—3 节。", "url": "https://www.congress.gov/119/plaws/publ12/PLAW-119publ12.pdf"},
  {"kind": "note", "status": "研究笔记", "id": "example-savage-fenty-cancellation", "title": "Savage X Fenty：网上开通、电话退订", "tags": ["实例", "取消障碍", "订阅服务", "消费者选择"], "body": "Savage X Fenty 的会员可以在线开通。结账页面的会员条款说明，取消会员需要拨打客服热线。\n\n消费者可以在线完成加入，却需要改用电话办理退出。", "source": "Mathur, Mayer & Kshirsagar, “What Makes a Dark Pattern... Dark?”, CHI 2021，第 10 页，图 3。", "url": "https://doi.org/10.1145/3411764.3445610"},
  {"kind": "note", "status": "研究笔记", "id": "example-huffpost-cookie-refusal", "title": "HuffPost：Cookie 同意与拒绝的操作不对称", "tags": ["实例", "Cookie 同意", "拒绝路径", "操作负担"], "body": "HuffPost 的 Cookie 同意弹窗提供醒目的“OK”按钮，用户点击后同意追踪与数据收集。页面同时提供“Manage options”入口；拒绝追踪的选项位于该入口之后的连续七个页面中。\n\n同意只需在首屏点击，拒绝则需要继续查找并经过多步操作。", "source": "Mathur, Mayer & Kshirsagar, “What Makes a Dark Pattern... Dark?”, CHI 2021，第 10 页，图 2。", "url": "https://doi.org/10.1145/3411764.3445610"},
  {"kind": "note", "status": "研究笔记", "id": "example-virgin-active-checkboxes", "title": "Virgin Active：含义相反的两个营销复选框", "tags": ["实例", "误导性提问", "营销同意", "对照实验"], "body": "Virgin Active 的营销联系页面有两个复选框，文字都使用“取消勾选”，但取消勾选产生的效果相反。\n\n第一个框表示同意接收 Virgin Active 的促销信息；不想接收，需要取消勾选。第二个框涉及向其他公司分享信息；不想接收这些公司的营销信息，需要保留勾选。\n\n因此，要拒绝两类营销，用户需要取消第一个勾选，同时保留第二个勾选。", "source": "Mathur, Mayer & Kshirsagar, “What Makes a Dark Pattern... Dark?”, CHI 2021，第 16 页，图 4 及第 5.3 节。", "url": "https://doi.org/10.1145/3411764.3445610"},
  {"kind": "note", "status": "研究笔记", "id": "example-shopping-deceptive-countdowns", "title": "购物网站：虚假倒计时", "tags": ["实例", "虚假紧迫", "倒计时", "经验研究"], "body": "justfab.com 的会员优惠页面显示倒计时，提示优惠即将结束。研究者反复访问并记录页面，发现倒计时到期后，该优惠仍然有效。\n\nMathur 等人 2019 年的购物网站研究共发现 393 个倒计时，其中 157 个在到期后重置且优惠继续有效，或到期后所称即将结束的优惠仍然有效，约占 40%。", "source": "Mathur 等：《Dark Patterns at Scale》，2019，第 81:15 页；Mathur、Mayer 与 Kshirsagar，CHI 2021，第 5 页。", "url": "https://arxiv.org/html/1907.07032"}
];

window.ATLAS_KNOWLEDGE_DEFAULTS.push(...[
  {
    "id": "example-mcafee-accept-risk",
    "kind": "note",
    "title": "McAfee：续订与“接受风险”",
    "tags": [
      "实例",
      "情绪影响",
      "订阅续费"
    ],
    "status": "研究笔记",
    "body": "McAfee 的杀毒软件在订阅或免费试用到期时弹出提示，让用户在“Renew Now（立即续订）”和“Accept Risk（接受风险）”之间选择。后一选项将不续订表述为接受风险，可能引发担忧，促使用户续订。",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 4 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-trump-recurring-donations",
    "kind": "note",
    "title": "特朗普竞选活动：预选每月定期捐款",
    "tags": [
      "实例",
      "默认选项",
      "捐款"
    ],
    "status": "研究笔记",
    "body": "特朗普竞选活动的捐款页面预先勾选“每月定期捐款”。用户如果没有注意到预选项，可能作出超出原本意愿的持续捐款。Timms 将其作为预选默认项与隐匿设计相互交叠的例子。",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 4 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-messenger-contact-sharing",
    "kind": "note",
    "title": "Facebook Messenger：通讯录共享提示",
    "tags": [
      "实例",
      "隐私授权",
      "强制行动"
    ],
    "status": "研究笔记",
    "body": "用户首次打开 Facebook Messenger 时，界面提示共享手机通讯录，并使“OK”看起来像唯一有效选项。用户可能因此同意应用访问整个联系人列表，没有意识到共享范围或其他选择。",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 4 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-hover-and-hide-antipattern",
    "kind": "note",
    "title": "悬停后隐藏：难以点击的操作链接",
    "tags": [
      "实例",
      "反模式",
      "界面障碍"
    ],
    "status": "研究笔记",
    "body": "网页应用的“编辑”或“删除”等链接只有鼠标悬停后才显示。用户需要移动鼠标寻找操作入口；有时指针移向链接的过程中，链接又消失，导致操作难以完成。\n\nTimms 将其作为反模式的对比例，说明造成用户困扰的设计还需要结合平台利益判断是否具有敌意。",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 6 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-psn-recurring-subscription",
    "kind": "note",
    "title": "PlayStation Network：默认续订与取消障碍",
    "tags": [
      "实例",
      "自动续费",
      "取消障碍"
    ],
    "status": "研究笔记",
    "body": "PlayStation Network 的订阅采用默认重复续订。用户要阻止后续付款，需要再经过一系列菜单操作。Timms 用这个例子说明：退出流程中的额外步骤可能使用户推迟或忘记取消，进而产生不想要的扣费。",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 7 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-sports-direct-magazine",
    "kind": "note",
    "title": "Sports Direct：购物车自动加入杂志",
    "tags": [
      "实例",
      "购物车",
      "隐匿商品"
    ],
    "status": "研究笔记",
    "body": "用户在 Sports Direct 网站购物时，购物车中被加入一份售价 1 英镑的杂志。用户可能在没有察觉的情况下连同原选商品一起付款。\n\nTimms 用它说明一种绕过购买决策的设计：平台依靠用户没有发现额外商品获益。Deceptive Patterns 的记录展示了 2015 年的购物页面与结账截图，并记述该杂志附带赠送马克杯。\n\n界面记录：https://deceptive.design/book/contents/chapter-14/",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 3、7 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-figma-edit-sharing",
    "kind": "note",
    "title": "Figma：共享编辑权限与额外费用",
    "tags": [
      "实例",
      "隐藏费用",
      "协作权限"
    ],
    "status": "研究笔记",
    "body": "用户分享项目时选择“can edit（可编辑）”，被邀请者因获得编辑权限加入付费服务，费用由现有用户承担。Timms 记述，这一费用后果没有在分享操作中向双方说明。\n\n界面记录：https://deceptive.design/book/contents/chapter-14/",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 7 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "example-nyt-call-to-cancel",
    "kind": "note",
    "title": "《纽约时报》：电话取消订阅",
    "tags": [
      "实例",
      "订阅",
      "取消障碍"
    ],
    "status": "研究笔记",
    "body": "《纽约时报》的订阅宣传“cancel anytime（随时取消）”，但用户决定退订时需要拨打客服热线。Timms 将其作为进入订阅容易、退出时需要额外操作的例子。",
    "source": "Timms, “All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces”, 2025，第 7 页。",
    "url": "https://doi.org/10.1007/s10676-025-09856-z"
  }
]);

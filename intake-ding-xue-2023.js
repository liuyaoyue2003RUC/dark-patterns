'use strict';

(() => {
  const ding = {
    "id": "paper-ding-privacy-2023",
    "title": "隐私政策的多维解读：告知同意性质的反思与制度重构",
    "authors": "丁晓东",
    "year": "2023",
    "venue": "《现代法学》2023 年第 45 卷第 1 期，第 34—48 页",
    "doi": "10.3969/j.issn.1001-2397.2023.01.03",
    "url": "https://qks.swupl.edu.cn/docs/2023-03/b3a5391571a1472cacb6798245dee203.pdf",
    "pdf": "https://qks.swupl.edu.cn/docs/2023-03/b3a5391571a1472cacb6798245dee203.pdf",
    "abstract": "基于隐私政策的告知同意是个人信息保护的核心制度，但对其性质应当进行反思，对其制度应进行重构。告知同意在不同国家和地区具有合同、声明、基本权利合规等多重特征，在我国也应被视为多维制度工具。仅从意思自治角度看，告知同意面临信息过载、决策过频等难题，即使进行制度改进，也无法实现个体的充分知情和明确同意。但隐私政策的阅读对象不仅是即时交互场景下的个人，也包括企业内部人员、市场评级者、执法司法者和非交互场景下的个体。隐私政策可能充当信息处理者的合规章程、市场声誉信息机制的媒介、司法诉讼与行政执法的依据、赢取个体信任与进行隐私教育的工具。应解绑告知与同意，适度放松同意要求，但应强化对隐私政策的告知要求。隐私政策对外可以采取不同提醒方式与分层架构，对内应成为内嵌到不同部门与产品的合规指引，在形式上采取基于风险的模块化披露。",
    "outline": [
      [
        1,
        "一、问题的提出"
      ],
      [
        1,
        "二、告知同意性质的反思"
      ],
      [
        2,
        "（一）美国：作为合同与声明"
      ],
      [
        2,
        "（二）欧盟：作为基本权利的合规措施"
      ],
      [
        2,
        "（三）我国告知同意制度的性质"
      ],
      [
        1,
        "三、告知同意的实施困境"
      ],
      [
        2,
        "（一）告知的困境"
      ],
      [
        2,
        "（二）同意的困境"
      ],
      [
        2,
        "（三）强化告知同意的困境"
      ],
      [
        1,
        "四、隐私政策的另类用途"
      ],
      [
        2,
        "（一）自我规制的章程"
      ],
      [
        2,
        "（二）声誉机制的媒介"
      ],
      [
        2,
        "（三）法律实施的依据"
      ],
      [
        2,
        "（四）沟通教育的工具"
      ],
      [
        1,
        "五、告知同意制度的重构"
      ],
      [
        2,
        "（一）告知与同意的适度解绑"
      ],
      [
        2,
        "（二）多样分层的沟通机制"
      ],
      [
        2,
        "（三）隐私政策的合规内嵌"
      ],
      [
        2,
        "（四）隐私政策的风险与模块化设计"
      ],
      [
        1,
        "六、结语"
      ]
    ]
  };
  const xue = {
    "id": "paper-xue-platform-2023",
    "title": "《电子商务法》平台责任的内涵及其适用模式",
    "authors": "薛军",
    "year": "2023",
    "venue": "《法律科学（西北政法大学学报）》2023 年第 41 卷第 1 期，第 57—68 页",
    "doi": "10.16290/j.cnki.1674-5205.2023.01.004",
    "url": "https://doi.org/10.16290/j.cnki.1674-5205.2023.01.004",
    "pdf": "",
    "abstract": "《电子商务法》所规定的平台责任，主要针对电商平台，但现实生活中存在各种类型的平台，它们与电商平台既有相似性也有较大差别。将《电子商务法》上关于平台责任的规定，适用于其他类型的平台，需要根据平台所从事的具体行为，所采用的商业模式，平台运行的技术特征，平台对于平台上的信息的控制力等因素，来决定其承担平台责任的合理边界。平台是一种新类型组织体，在确定平台责任边界的时候，需要遵循平台自身的逻辑，特别需要注意平台责任与相关联法律制度之间的差别。",
    "outline": [
      [
        1,
        "一、导言"
      ],
      [
        1,
        "二、《电子商务法》作为实质上的“电商平台责任法”"
      ],
      [
        1,
        "三、何种平台？——《电子商务法》引发的平台定性之争"
      ],
      [
        1,
        "四、何种责任？——《电子商务法》的规则适用之惑"
      ],
      [
        1,
        "五、平台责任形态的多元化以及平台责任构造的复合性"
      ],
      [
        1,
        "六、结论"
      ]
    ]
  };
  window.ATLAS_PAPER_ARCHIVES.push(ding, xue);

  const references = {[ding.id]: [], [xue.id]: []};
  const additions = {}, lawLevels = {}, relations = {};
  const cite = (p, pages) => p.authors + '（2023），〈' + p.title + '〉，第 ' + pages + ' 页';
  const sourceBlock = (p, pages, quote, summary) => [
    '【文献】' + p.authors + '｜' + p.title, '【出处】' + p.venue.split('，第')[0] + '，第 ' + pages + ' 页',
    '【原文】' + quote, '【整理】' + summary, '【链接】' + p.url
  ].join('\n');
  function append(p, id, body) {
    additions[id] = [additions[id], body].filter(Boolean).join('\n\n');
    references[p.id].push(id);
  }
  function question(p, id, title, pages, quote, summary) {
    let body = sourceBlock(p, pages, quote, summary);
    if (p === ding && id === notice) body += '\n【图表】ding-uber-registration-comparison';
    if (!title) {
      append(p, id, body);
      return;
    }
    window.ATLAS_QUESTION_DEFAULTS.push({id, kind:'note', title, body, questionCategory:'law',
      region:'通用', status:'研究笔记', tags:['研究问题']});
    references[p.id].push(id);
  }
  function record(p, r, pages, related = []) {
    r.source = cite(p, pages) + '。' + (r.source || '');
    r.url ||= p.url;
    r.status = r.kind === 'note' ? '研究笔记' : '来源已核对';
    window.ATLAS_KNOWLEDGE_DEFAULTS.push(r);
    references[p.id].push(r.id);
    if (related.length) relations[r.id] = related;
  }
  const privacy = '个人信息与隐私', governance = '平台治理与竞争', design = '界面选项与用户选择';
  const contract = 'research-question-privacy-policy-contract';
  const audience = 'research-question-privacy-disclosure-audience';
  const scope = 'research-question-platform-transaction-functions';
  const notice = 'research-question-standard-terms-notice', disclosure = 'research-question-usable-disclosure';
  const grounds = 'research-question-dark-pattern-normative-grounds', governanceQ = 'research-question-digital-power-regulation';
  const liability = 'research-question-platform-duty-liability', pipl = 'law-cn-pipl-consent';
  const gdpr = 'law-gdpr-2016', ec = 'law-cn-ecommerce-platform-governance';
  question(ding, contract, '用户同意隐私政策后，哪些承诺可以按合同主张？', '35—38',
    '美国有时将告知同意视为传统合同，但更多情况下将其视为类似产品说明书的企业声明；而欧盟整体将其视为公法基本权利的合规要求，但也具有一定的消费者合同的特征。……无论是我国还是欧美，隐私政策都呈现公私法融合特征，是一种多维法律制度工具。',
    '丁晓东从义务的来源解释同一份政策为何会产生不同后果。企业承诺只为特定目的使用数据，用户据此主张违约，法院要判断承诺是否进入合同，以及违反承诺造成了什么损失。企业公开说明数据用途，也为监管机构核查误导性陈述提供了依据。目的限制、数据最小化等义务则直接来自法律。即使用户接受了整份政策，企业也须分别满足这些要求。');
  question(ding, audience, '用户很少阅读隐私政策，法律为何仍要求企业披露？', '41—46',
    '从消费者或用户的角度看，隐私政策艰深晦涩且无足轻重，但从专业人员的角度看，隐私政策却是理解企业处理个人信息的重要参照，帮助信息处理者建立良性的合规流程与制度。……隐私政策还可能成为个人信息申诉、司法与执法的重要依据。……首先，告知与同意应当进行适度解绑。',
    '用户注册时可能急于使用服务，到准备投诉、删除信息或比较产品时，才会主动查阅政策。企业内部的产品、技术和法务人员要共同核对数据流向，才能写出准确的政策。评级机构可以比较不同企业，执法者和诉讼当事人可以将公开承诺与实际处理方式对照。由此，丁晓东主张分别设计两项制度：哪些信息应长期公开、便于查询，以及哪些处理行为需要在发生时单独征求同意。');
  question(ding, notice, '', '36',
    '当然，只有在点击协议（clickwrap）或引起用户反复注意的浏览协议（browsewrap）中，美国法院才有可能将其视为合同。根据美国法院的主流看法，用户在这类协议中有机会浏览隐私政策，因此，可以将其视为合同。',
    '丁晓东在注⑧并列两起 Uber 仲裁条款案。Meyer 案中，支付页面在注册、支付选项下方写明创建账户即同意条款，条款以蓝色下划线链接呈现。Cullinane 案中的条款入口看似普通按钮，页面上还有多处同样或更为显眼的信息。两案分别考察用户在点击的那个时刻，能否看见条款，以及能否理解这次点击意味着同意。');
  question(ding, disclosure, '', '45—47',
    '在呈现警示度方面，告知可以采取链接、弹窗、警示等不同程度的呈现形式。……隐私政策还应基于风险，对相关风险点进行模块化设计。……此外，此类清单一旦模块化，特别是形成机器可读的模块，监督者与执法者就能对隐私政策进行批量化监督，实现监管的智能化与高效化。',
    '第一步是决定何时提醒。普通浏览时可在页底保留入口，涉及较高风险的处理时则应把提示放到用户当下操作的位置。第二步是决定披露什么。将是否去标识化、是否与第三方共享、如何防止泄漏等事项按统一项目列出，用户才能逐项比较，监管者也可以批量检查。这里的风险清单是丁晓东提出的制度方案。');
  question(ding, grounds, '', '39—40',
    '其次，个体同意可能具有被诱导性或胁迫性。其中原因可能有多种，例如，市场可能被一两家头部平台所垄断，用户没有太多选项；或者即使用户有比较多的选项，但面对用户黏性和路径依赖，个体也可能很难说不。',
    '丁晓东把点击放回用户可选的服务和数据用途之中考察。没有可替代服务时，拒绝可能意味着放弃一项必要服务。即使有替代者，迁移既有数据和使用关系也有成本。界面诱导、将多项用途打包征求同意，以及跨场景汇集数据，又使“同意”按钮难以说明用户具体接受了哪种处理。');
  question(xue, scope, '平台参与交易到什么程度，应承担电商平台义务？', '60—61、65—67',
    '换言之，在平台责任的适用上不应该存在一种全有/全无的二元化的状态，而是应该根据具体类型的平台与典型电商平台的相似性与差异性，基于类推或参照法律适用原理，结合具体平台所为之事，来配置与之相适应的平台责任。',
    '同样是直播卖货，有的平台仅提供跳转链接，有的平台允许商家入驻、生成订单并收款，还有的平台参与选品、运营或佣金分配。薛军主张逐项追问平台能控制什么，以及争议中的义务需要什么控制能力。例如，提供付费推广可能涉及广告义务，开放交易场所则可能产生商家身份核验义务。他以“类电商平台”概括这些介于典型电商和单纯技术服务之间的情形。');
  question(xue, governanceQ, '', '58—59、63—64',
    '平台型企业是一种不同于传统企业的新的组织形态，兼具市场主体与市场组织者、管理者的二元属性。……如果不带任何偏见地看待这一法条的体系定位，就可以发现，其主要目的在于保护在平台经济时代中处于结构性弱势地位的平台内的中小商家，并且保护的路径恰恰是通过设立一种在定性和运作方式上都颇为特殊的平台责任的方式。',
    '平台既经营自己的业务，也能通过排序、账号和交易规则决定其他经营者怎样进入市场、获得流量。薛军据此解释《电子商务法》第 35 条为何可以独立约束平台对商家施加的不合理限制。他认为，商家援引该条时，无须先证明平台具有反垄断法意义上的市场支配地位。同一做法触及竞争法时，可以另依该法的要件审查。');
  question(xue, liability, '', '62—65',
    '《电子商务法》针对电商平台责任问题，制定了一系列具体规则。但其中相当多涉及平台责任的法律规则，在具体适用时，如何理解其内涵，特别是如何处理其与相关联领域的法律规则在适用上的关系，同样引发了理论和实务界的困惑。',
    '薛军比较了三种争议。消费者受损时，要依第 38 条区分平台知道或应当知道侵权后未采取必要措施，与关系生命健康的交易中未尽资质审核或安全保障义务。商家对规则变更提出异议时，第 34 条要求查明平台是否公开征求意见并提前公示。平台向售假商家索赔时，则要解释约定违约金兼有的市场管理功能，以及法院如何判断是否应当调减。');

  function example(p, id, title, type, topics, when, region, pages, body, source, url, related) {
    record(p, {id, kind:'note', title, tags:['实例',type], exampleTopics:topics, en:when, region, body, source, url}, pages, related);
  }
  example(ding, 'study-ding-privacy-case-coding', '两组学者重读美国判例，对法院是否通常按合同审查隐私政策得出不同结论',
    '实验与实证研究', [privacy], '2017、2019 年', '美国', '36',
    'Bar-Gill、Ben-Shahar 和 Marotta-Wurgler 逐案统计法院是否用一般合同成立规则审查隐私政策。Klass 回到判决和诉状，追问哪些案件真正裁判了合同是否成立：法院假定合同成立、随后以没有可赔偿损失为由驳回请求，与法院明确认定政策构成合同，是两种不同的裁判理由。对同一案件作何种编码，会改变对判例总体倾向的判断。[Bar-Gill 等的研究](https://lawreview.uchicago.edu/print-archive/searching-common-law-quantitative-approach-restatement-consumer-contracts)',
    '注③；Gregory Klass，Empiricism and Privacy Policies in the Restatement of Consumer Contract Law。','https://papers.ssrn.com/sol3/papers.cfm?abstract_id=3001212',[contract]);
  example(ding, 'survey-ding-reading-hours', '如果逐一通读所访问网站的隐私政策，一项美国研究估算每人每年约需 244 小时',
    '调查与统计数据', [privacy], '2008 年估算，2012 年文中重述','美国','38',
    'McDonald 与 Cranor 根据网站隐私政策的篇幅、阅读速度和个人访问不同网站的数量，估算把每份政策完整读一次需要多少时间。Cranor 在 2012 年总结这项研究时给出的年估计值是 244 小时。丁晓东用这一假设情景说明，即使每个网站都提供完整文本，逐站通读也有很高的时间成本。',
    '注⑤；Cranor，Necessary but Not Sufficient，第 274 页。','https://www.law.nyu.edu/sites/default/files/upload_documents/Cranor%20-%20Necessary%20but%20Not%20Sufficient.pdf',[audience,disclosure]);
  example(ding, 'study-ding-privacy-intentions', '参与者实际交出的个人信息，多于他们先前表示愿意提供的信息',
    '实验与实证研究', [privacy], '2007 年发表','美国','39',
    'Norberg、Horne 和 Horne 先记录参与者对个人信息披露的意愿，再观察实际索取信息时他们交出了什么。研究比较两次回答之间的落差，并分别考察对风险的判断和对索取方的信任。丁晓东以此引入“隐私悖论”；同一脚注还列出 Solove 对从这种落差推断个人隐私偏好的批评。',
    '注①；Norberg 等，The Privacy Paradox。','https://doi.org/10.1111/j.1745-6606.2006.00070.x',[grounds,audience]);
  example(ding, 'example-ding-online-privacy-alliance', '在线隐私联盟要求成员公开隐私政策，外部读者可以逐项核对企业承诺',
    '界面与平台做法',[privacy],'1998 年成立','美国','41',
    '在线隐私联盟要求成员在自己的网站公布政策，说清收集哪些信息、如何使用、向谁披露，以及用户可以作何选择。企业分别作出公开承诺，行业组织和其他观察者便可以比较这些政策，并将政策与实际做法对照。丁晓东以此解释，专业读者怎样把面向公众的披露转化为企业的声誉约束。',
    '注⑤；Online Privacy Alliance，Guidelines for Online Privacy Policies。','https://www.privacyalliance.org/resources/ppguidelines/',[audience]);
  example(ding, 'example-ding-search-footer', '谷歌、百度等搜索引擎把隐私政策放在页面边角，用户可自行打开',
    '界面与平台做法',[privacy,design],'2023 年文中举例','跨国','45',
    '丁晓东列举谷歌、百度、必应和搜狗的搜索页面。持续可见的政策入口占用空间少，搜索也不会被弹窗打断，但用户可能从未注意到它。作者借此追问：当处理活动从普通搜索变为可能影响用户权益的数据使用时，是否还应依赖同样的提醒方式？',
    '',ding.url,[disclosure]);
  example(ding, 'example-ding-financial-data-flows', '为写清隐私通知，美国金融机构盘点了部门之间及对外共享的数据',
    '界面与平台做法',[privacy],'2002 年研究','美国','45—46',
    '美国金融隐私规则要求金融机构说明其信息披露政策。Swire 记述，为了准确写出通知，一些机构首次让不同部门共同梳理哪些客户信息在内部流转、哪些会提供给第三方。丁晓东引用的是编写通知对企业内部流程的影响。[美国金融隐私规则发布说明](https://www.federalreserve.gov/BoardDocs/press/boardacts/2000/20000510/default.htm)',
    '第 46 页注③；Peter Swire，The Surprising Virtues of the New Financial Privacy Law，第 1316 页。','https://scholarship.law.umn.edu/mlr/2083/',[audience]);
  example(ding, 'example-ding-risk-disclosure', '丁晓东建议把第三方共享等风险逐项列出，让不同企业的隐私政策可以对照',
    '制度设计方案',[privacy,design],'2023 年提出','中国','46—47',
    '同一张清单可以分别列明企业是否去标识化、是否把信息给第三方、采取什么措施防止泄漏。企业按同一项目回答后，用户可以横向比较，认证机构也能查明差异；若以机器可读格式公布，监管者还能按特定风险批量筛查。作者将这一建议与隐私标识、仿照食品成分标签的披露方式对读。','',ding.url,[disclosure]);
  example(xue, 'example-xue-video-merchandise', '短视频页面搭载商品推广，平台分配内容流量也影响商家获得曝光',
    '界面与平台做法',[governance],'2023 年文中举例','中国','60',
    '薛军以短视频分享平台说明业务怎样跨越行业分类。用户原本为了观看内容打开页面，商家的商品推广随视频出现。平台分配内容流量的方式也就影响哪些商品能被看到。进一步判断其义务，还要考察平台是否提供交易场所、组织推广或参与后续销售。','',xue.url,[scope,governanceQ]);
  example(xue, 'example-xue-live-redirect', '主播介绍商品并给出购买链接，观众跳到另一平台完成下单',
    '界面与平台做法',[governance,design],'2023 年文中举例','中国','60—61',
    '薛军对比两种直播间。一种允许观众在同一平台浏览、下单和付款；另一种只介绍商品并提供购物链接，订单在外部平台生成。以交易能否在站内完成来划分平台身份，会把后一类排除在外，却没有回答它在推广、导流环节做了什么，以及这些活动应承担哪些义务。','',xue.url,[scope,'rule-cn-online-platform-services-2021']);

  function caseEntry(p, id, title, region, pages, facts, result, source, url, related, date='') {
    record(p, {id, kind:'case', title, region, date, body:facts, summary:result, source, url}, pages, related);
  }
  caseEntry(ding,'case-ding-northwest','西北航空向 NASA 提供乘客信息，法院驳回依据网站隐私政策提出的违约请求','美国','36',
    '美国国家航空航天局为研究航空安全，向西北航空索取乘客订座信息。乘客主张，航空公司把资料交给政府机构，违反了网站关于个人信息使用的政策。他们以该政策作为违约请求的合同基础。',
    '明尼苏达联邦地区法院认为，网站公布的一般政策声明不足以构成原告主张的合同。法院还指出，起诉材料没有说明乘客曾阅读并据此作出交易决定，驳回相关请求。',
    'In re Northwest Airlines Privacy Litigation，2004 WL 1278459（D. Minn.）。','https://www.casemine.com/judgement/us/5914b722add7b0493477d356',[contract],'2004-06-06');
  caseEntry(ding,'case-ding-jetblue','捷蓝航空将旅客资料交给研究承包商，乘客未能说明违约造成的经济损失','美国','36',
    '捷蓝航空向承接安全研究项目的 Torch Concepts 提供乘客资料。该公司把乘客记录与从其他来源取得的信息合并分析。乘客称，订票时的隐私承诺限制了资料向外部披露，航空公司因此违约。',
    '纽约东区联邦地区法院审查了合同请求。即使把隐私政策视为运输合同的一部分，原告仍未说明披露使其产生了可以依合同法赔偿的经济损失。法院驳回违约请求。',
    'In re JetBlue Airways Corp. Privacy Litigation，379 F. Supp. 2d 299（E.D.N.Y. 2005）。','https://www.govinfo.gov/content/pkg/USCOURTS-nyed-1_03-cv-05091/pdf/USCOURTS-nyed-1_03-cv-05091-0.pdf',[contract]);
  caseEntry(ding,'case-ding-american-airlines','美国航空披露订座信息，法院要求旅客说明违反隐私承诺造成了何种损失','美国','36',
    '乘客指控美国航空及相关企业将订座资料交给参与政府安全项目的第三方，违反航空公司自己公布的隐私政策。争点之一是联邦航空放松管制立法是否排除了依据州合同法提出的请求。',
    '得克萨斯北区联邦地区法院区分了州法额外施加的义务与航空公司自愿作出的承诺。旅客可以就后一种承诺主张违约，但本次诉状未充分说明违约造成的损失。法院准许驳回动议，并允许原告修改诉状。',
    'In re American Airlines, Inc., Privacy Litigation，370 F. Supp. 2d 552（N.D. Tex. 2005）。','https://app.midpage.ai/document/in-re-american-airlines-inc-2528819',[contract]);
  caseEntry(ding,'case-ding-meyer-uber','Uber 注册按钮下方写明注册即同意条款，第二巡回法院认定提示充分','美国','36',
    'Meyer 注册时在同一屏幕输入支付信息，注册按钮下方说明创建账户即同意服务条款，并以蓝色、带下划线的链接指向条款。后来他提起价格垄断诉讼，被告援引条款中的仲裁约定。双方争执的关键是，用户没有点开条款时，点击注册有何意义。',
    '第二巡回上诉法院认为，该页面布局简洁，提示与注册按钮同屏可见，合理用户可以看到两者的联系。法院撤销拒绝强制仲裁的决定，发回审查被告是否因诉讼行为放弃了仲裁权。',
    'Meyer v. Uber Technologies，868 F.3d 66，判决附注册页面。','https://ww3.ca2.uscourts.gov/decisions/OPN/16-2750a_opn.pdf',[notice,'case-ding-cullinane-uber'],'2017-08-17');
  caseEntry(ding,'case-ding-cullinane-uber','Uber 将条款入口放在灰色方框内，第一巡回法院认定注册提示不够醒目','美国','36',
    '波士顿乘客因额外收费起诉 Uber。Uber 要求按服务条款仲裁。用户绑定支付方式时，条款入口显示为灰色矩形，页面还强调绑卡、完成等操作。乘客无需点开条款，即可继续注册。',
    '第一巡回上诉法院依马萨诸塞州法审查链接外观和页面上其他元素。法院认为 Uber 未能证明用户获得合理、醒目的条款提示，撤销下级法院准许强制仲裁的决定，并发回审理。',
    'Cullinane v. Uber Technologies，893 F.3d 53，判决附争议界面。','https://www.govinfo.gov/app/details/USCOURTS-ca1-16-02023',[notice],'2018-06-25');
  caseEntry(ding,'case-ding-cnil-google','谷歌把数据用途分散在多个页面，法国监管机构就透明度和广告同意问题罚款 5,000 万欧元','法国','42',
    '法国国家信息与自由委员会（CNIL）检查了 Android 手机首次设置并创建谷歌账户的流程。用户要经过多个链接才能拼出处理目的、数据类别和保存期限等信息。个性化广告选项在进一步设置中预先勾选，最后的确认又同时涵盖多种用途。',
    'CNIL 认定谷歌未履行透明、易于理解的告知义务，个性化广告处理也未取得知情、具体且明确的有效同意。委员会于 2019 年 1 月 21 日决定对 Google LLC 罚款 5,000 万欧元并公开决定。',
    'CNIL，SAN-2019-001，处罚决定全文。','https://www.cnil.fr/sites/default/files/atoms/files/san-2019-001.pdf',[gdpr,audience,grounds],'2019-01-21');
  caseEntry(ding,'case-ding-ftc-facebook','Facebook 的隐私设置未能兑现对用户的承诺，公司同意支付 50 亿美元并接受新的监督要求','美国','42',
    '美国联邦贸易委员会（FTC）指控 Facebook 违反此前的隐私命令。用户以为隐私设置能够限制信息共享，但其好友使用第三方应用时，部分信息仍可传给应用开发者。FTC 将 Facebook 面向用户的说明与实际的数据访问安排相对照。',
    '2019 年 7 月 24 日公布的和解协议约定 Facebook 支付 50 亿美元民事罚款，并建立董事会层面的隐私监督、独立评估及管理层合规认证机制。',
    'FTC，Facebook, Inc.，案号 182 3109，起诉与和解文件。','https://www.ftc.gov/legal-library/browse/cases-proceedings/092-3184-182-3109-c-4365-facebook-inc-matter',[audience,'law-ftc-section5'],'2019-07-24');
  caseEntry(xue,'case-xue-wechat-mini-program','商家小程序擅自播放影视作品，法院按实际控制能力判断微信应采取什么措施','中国','61',
    '刀豆公司发现百赞公司通过微信小程序提供涉案作品的在线播放，要求百赞删除作品，并要求腾讯删除小程序、承担赔偿责任。小程序由开发者运营，作品存储和播放服务由开发者控制。争点在于微信收到通知后能否直接处理侵权内容，以及关闭整个小程序是否必要。',
    '杭州互联网法院认定百赞侵害信息网络传播权，腾讯在本案中不承担帮助侵权责任。二审维持裁判结论。',
    '杭州互联网法院（2018）浙0192民初7184号；浙江法院公布的典型案例。','https://www.thepaper.cn/newsDetail_forward_7101933',[scope,liability]);
  caseEntry(xue,'case-xue-jd-counterfeit','京东向售假商家索赔，法院支持平台规则约定的百万元违约金','中国','63',
    '入驻京东的商家被查出售假。京东依据平台服务协议及治理规则，要求商家支付 100 万元违约金。商家认为金额过高。法院审查了条款适用的条件，以及售假对平台信誉、其他守约商家和消费者造成的影响。',
    '北京市大兴区人民法院支持 100 万元违约金，北京市第二中级人民法院维持原判。薛军以此追问：当违约金同时承担平台治理功能时，法院应依据哪些因素判断是否调减。',
    '（2019）京0115民初5190号、（2020）京02民终4582号。','https://www.cqn.com.cn/ms/content/2020-07/30/content_8621219.htm',[liability,ec]);
  caseEntry(xue,'case-xue-huajiao','吴永宁高空攀爬坠亡，二审维持花椒直播赔偿 3 万元的判决','中国','67',
    '吴永宁长期在花椒等平台发布徒手攀爬高楼的视频，并从打赏中获益。他在一次攀爬中坠亡后，其母起诉花椒直播运营方，主张平台一直传播高风险视频，未尽审核和管理义务。北京互联网法院认定吴永宁本人负主要责任，平台负次要责任。',
    '北京四中院维持 3 万元赔偿。与一审从公共场所经营者的安全保障义务出发不同，二审着重审查网络服务提供者对危险内容的注意和管理义务。薛军以两审理由的差别说明，裁判结果相同，对平台义务的法律解释仍可能不同。',
    '北京互联网法院（2018）京0491民初2386号；北京四中院二审裁判报道。','https://www.sdcourt.gov.cn/dzzy/392143/392145/5775361/index.html',[liability]);
  caseEntry(xue,'case-xue-shansong','闪送员取件途中撞伤他人，法院判令平台赔偿 18 万余元','中国','67',
    '金某接单取件时骑电动自行车撞伤陈某。平台主张骑手可以自主决定何时接单、接多少单，双方只是合作关系。法院审查了另一方面的事实：平台向客户收取服务费、确定服务流程和时限、核准骑手资格，骑手实际履行平台向客户承接的配送业务。',
    '法院据实际履行认定平台与金某存在劳务关系，判令平台赔偿陈某 18 万余元。北京二中院驳回上诉，维持原判。',
    '北京市第二中级人民法院（2021）京02民终3703号，二审判决书。','https://www.gzlszx.com/post/9995.html',[liability]);

  function law(p, id, title, region, level, pages, summary, body, source, url, related) {
    record(p,{id,kind:'law',title,region,tags:[level],summary,body,source,url},pages,related);
    lawLevels[id] = level;
  }
  function extendLaw(p, id, pages, text) {
    append(p, id, text + '\n\n' + cite(p, pages) + '。');
  }
  extendLaw(ding, pipl, '37—38、40、42', '第 13 条列出处理个人信息的依据，同意是其中之一。丁晓东将第 14 条的有效同意条件、第 17 条的告知要求，与企业在政策中自愿承担的合同义务分别讨论。对于权利救济，第 50 条第 2 款允许个人在行使权利的请求被拒绝后起诉，第 69 条涉及损害赔偿与过错证明，第 70 条规定侵害众多个人权益时哪些主体可以提起公益诉讼。');
  extendLaw(ding, gdpr, '37、40、42', '第 4 条第 11 项以自由、具体、知情和明确的意思表示界定同意。第 5 条要求目的限定和数据最小化。丁晓东据此区分用户表示同意与处理者履行法定义务。第 80 条另规定符合条件的组织受数据主体委托代为行使权利；成员国还可在规定条件下允许组织独立行动。');
  law(ding,'guide-edpb-consent-2020','欧洲数据保护委员会《同意指南》：电子界面上的肯定行为','欧盟','监管指南','44',
    '2020 年指南第 82 段讨论同意请求应当多大程度打断用户正在使用的服务。',
    '电子界面应避免不必要地干扰服务。较轻的提醒若会使用户的意图含糊，要求用户作出明确动作就有必要。紧随其后的滑动示例说明，动作对应哪一种处理目的，应当在操作前说清楚；普通滚屏无法与继续浏览的动作区分。丁晓东据此讨论界面提醒与反复打断之间的取舍。','EDPB，Guidelines 05/2020 on consent，版本 1.1，2020 年 5 月 4 日。','https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en',[gdpr,grounds,disclosure]);
  law(ding,'bill-us-adppa-2022','美国《数据隐私与保护法》提案第 403 节：个人提起民事诉讼','美国','立法提案','42',
    '第 117 届国会 H.R. 8152 在联邦和州执法之外提出个人民事诉讼机制。',
    '2022 年提案第四编分别规定联邦贸易委员会、州执法机关和个人的实施途径。第 403 节为个人因法定权利受到侵害而起诉规定了生效等待期、可请求的救济和通知程序。丁晓东援引的是该届国会的草案，用来比较隐私制度如何调动个人参与执法。','美国国会 H.R. 8152，2022 年众议院提出文本。','https://www.govinfo.gov/app/details/BILLS-117hr8152ih',[audience,pipl,gdpr]);
  extendLaw(xue, ec, '59、62—65', '薛军依治理环节梳理平台义务。第 27 条要求核验、登记入驻经营者信息；第 29 条涉及平台发现有关商品或服务信息违法后的处置和报告。第 34 条要求修改平台规则时公开征求意见、至少提前七日公示。第 35 条约束平台施加不合理限制、条件或费用，第 38 条分别规定明知或应知侵权后未采取必要措施的责任，以及生命健康类交易中的资质审核和安全保障义务。');
  extendLaw(xue, 'law-cn-pipl-gatekeeper', '67—68', '薛军用第 58 条说明，立法可以针对特定业务中的治理风险来确定平台义务。该条同时关注服务的重要性、用户数量和业务复杂性。处理个人信息时要考虑的因素，与食品交易平台或网络游戏平台所面对的风险并不相同。');
  extendLaw(xue, 'law-eu-dma-2022', '64、66—67', '薛军从守门人制度的适用范围讨论平台立法。欧盟围绕核心平台服务及其市场地位设定特别义务，使数字市场保持可竞争性和公平性。作者据此主张，设计平台规则时应先说明所要处理的市场问题和服务类型。');
  law(xue,'law-eu-p2b-2019','欧盟《平台对企业条例》：商业用户的条款、排名与限制说明','欧盟','欧盟法规','64',
    'Regulation (EU) 2019/1150 规定在线中介服务与搜索引擎面向商业用户的透明度要求。',
    '第 3 条规定平台条款的可获得性、清晰程度和变更通知。第 4 条涉及限制、暂停和终止服务时的理由说明。第 5 条要求说明决定排名的主要参数及其相对重要性。薛军用该条例对照中国《电子商务法》第 35 条对平台内经营者的保护。','欧盟官方公报，Regulation (EU) 2019/1150。','https://eur-lex.europa.eu/eli/reg/2019/1150/oj',[ec,governanceQ]);
  law(xue,'rule-cn-online-platform-services-2021','《网络交易监督管理办法》第 7 条：社交、直播服务何时承担交易平台义务','中国','部门规章','60—61',
    '2021 年公布文本第 7 条第 4 款列举网络经营场所、商品浏览、订单生成、在线支付等交易平台服务。',
    '该款要求提供上述交易平台服务的社交、直播等网络服务提供者履行相应平台义务。薛军指出，监管部门在答记者问中用“交易闭环”解释适用范围。对于把人导向站外成交的平台，他主张继续审查其实际参与推广、撮合等活动的程度。','国家市场监督管理总局令第 37 号，2021 年公布文本。','https://www.samr.gov.cn/cms_files/filemanager/samr/www/samrnew/samrgkml/nsjg/fgs/202103/W020211127408192099852.pdf',[scope,ec]);
  law(xue,'guide-cn-livestream-marketing-2020','市场监管总局《关于加强网络直播营销活动监管的指导意见》','中国','行政规范性文件','65—66',
    '2020 年指导意见依直播平台提供的具体服务区分电商平台、广告和销售环节的责任。',
    '平台为经营者提供网络经营场所、交易撮合或信息发布等电商平台服务时，要履行电商平台经营者义务；付费导流、推广构成商业广告时，要承担相应广告责任。平台参与运营或分佣时，须结合参与程度判断责任。薛军以此说明，同样提供直播技术，商业安排不同，所适用的义务也会变化。','国家市场监督管理总局，国市监广〔2020〕175 号。','https://www.samr.gov.cn/zw/zfxxgk/zc/xzgfxwj/art/2020/art_a78e4be914524f1cb5c5d5eaf8357e52.html',[scope,'rule-cn-online-platform-services-2021','example-xue-live-redirect']);
  const drafts = 'https://www.elawcn.com/rule/2021/1030/963.html';
  law(xue,'draft-cn-platform-classification-2021','《互联网平台分类分级指南》征求意见稿（2021 年）','中国','征求意见稿','67',
    '草案从主要功能和规模两个维度确定平台类别。',
    '草案按连接对象和主要功能分为网络销售、生活服务、社交娱乐、信息资讯、金融服务和计算应用六类，再结合用户规模、业务种类、经济体量以及限制商户接触消费者的能力，区分超级平台、大型平台和中小平台。薛军借此讨论规模划分能在多大程度上反映具体行业的治理任务。','市场监管总局 2021 年 10 月 29 日征求意见公告及附件一。',drafts,[scope,'draft-cn-platform-duties-2021']);
  law(xue,'draft-cn-platform-duties-2021','《互联网平台落实主体责任指南》征求意见稿（2021 年）','中国','征求意见稿','67—68',
    '与分类分级草案同期公布，依平台规模和活动设置不同责任要求。',
    '草案对超大型平台提出特别要求，并为中小平台在特定条件下调整部分要求预留空间。薛军关注规模指标与监管目标的关系：同样规模的平台，经营食品、网络游戏或处理个人信息时，所能控制的风险和对应义务仍有差别。','市场监管总局 2021 年 10 月 29 日征求意见公告及附件二。',drafts,[scope,'law-cn-pipl-gatekeeper']);
  const meyer = {path:'assets/references/meyer-uber-registration.png',
    alt:'Meyer 案支付页面，注册及支付按钮下方是蓝色下划线条款链接。',
    caption:'Meyer 案，第二巡回上诉法院判决所附截图（PDF 第 33 页）。注册及支付选项下方显示同意条款的说明。'};
  const cullinane = {path:'assets/references/cullinane-uber-link-card.png',
    alt:'Cullinane 案绑卡页面，条款位于灰色矩形框内。',
    caption:'Cullinane 案，第一巡回上诉法院判决第 7 页。部分乘客看到的绑卡页面。'};
  Object.assign(window.ATLAS_MATHUR_FIGURES, {
    'case-ding-meyer-uber':meyer, 'case-ding-cullinane-uber':cullinane,
    'ding-uber-registration-comparison':{...meyer, extra:[cullinane]}
  });
  window.ATLAS_DING_XUE = {papers:[ding,xue], references, additions, lawLevels, relations};
})();

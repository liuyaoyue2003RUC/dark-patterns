'use strict';
// 示例以现有记录格式保存，原有数据和 JSON 备份继续适用。
window.ATLAS_LEGACY_QUESTION_BODIES = {
  'research-question-classification': 'Gray 等（2024）\n作者将暗黑模式组织为高层、中层和低层三个层次。高层概括设计策略，中层围绕用户预期和实际效果，低层描述具体界面或用户体验中的实施方式。\n来源：An Ontology of Dark Patterns Knowledge，PDF 第 8、11 页。\nhttps://doi.org/10.1145/3613904.3642436',
  'research-question-digital-power-regulation': '丁晓东：三种规制路径\n\n丁晓东根据数字平台权力的不同性质，概括了三种规制路径：\n\n纵向性的准公权力规制：将平台视为准公权力主体，引入公法规制。\n\n横向性的市场竞争规制：将平台视为垄断者，运用竞争法规制。\n\n倾斜性的用户操控规制：将平台视为用户操控者，运用倾斜性规则保护用户。\n\n作者指出，简单沿用上述路径限制数字平台权力可能存在困境。\n\n来源：丁晓东：《数字权力的法律规制》，《比较法研究》2026 年第 1 期，第 18—19 页。\nhttp://lib.cqvip.com/Qikan/Article/Detail?id=7203129012'
};
window.ATLAS_QUESTION_DEFAULTS = [
  {
    id: 'research-question-digital-power-regulation', kind: 'note',
    title: '数字平台权力有哪些规制路径？', region: '通用', tags: ['研究问题'],
    status: '研究笔记', date: '',
    body: '【文献】丁晓东｜《数字权力的法律规制》\n【出处】《比较法研究》2026 年第 1 期，第 18—19 页\n【原文】但对数字平台进行简单限权，将其视为准公权力并进行纵向性公法规制，或者将其视为垄断者而进行横向性竞争法规制，或者将其视为用户操控者而进行倾斜性规制，都可能存在困境。\n【整理】丁晓东根据数字平台权力的不同性质，概括了三种规制路径：\n\n纵向性的准公权力规制：将平台视为准公权力主体，引入公法规制。\n\n横向性的市场竞争规制：将平台视为垄断者，运用竞争法规制。\n\n倾斜性的用户操控规制：将平台视为用户操控者，运用倾斜性规则保护用户。\n\n作者指出，简单沿用上述路径限制数字平台权力可能存在困境。\n【链接】http://lib.cqvip.com/Qikan/Article/Detail?id=7203129012',
    sourceNote: '根据 Zotero 中标记为“知识库”的第 18 页内容整理，并核对第 18—19 页原文。'
  },
  {"id": "research-question-multidimensional-digital-power", "kind": "note", "title": "数字权力的规制构想", "region": "通用", "tags": ["研究问题"], "status": "研究笔记", "date": "", "body": "【文献】丁晓东｜《数字权力的法律规制》\n【出处】《比较法研究》2026 年第 1 期，第 27—31 页\n【原文】数字平台所带来的权力影响大概可以归纳为纵向性的内容管理权力、横向性的市场竞争权力与倾斜性的用户影响权力。\n【整理】作者根据平台权力发生的不同场景，讨论与之相应的制度框架。\n\n一、内容管理权力。平台可能对违法内容管理不足，也可能过度删除或限制合法内容。作者将内容管理放在言论表达、代表制、侵权与合同、行政规制等框架中讨论；第三方侵权内容还涉及通知—删除等规则。（第 28—29 页）\n\n二、市场竞争权力。作者讨论平台限制和排他行为，主张结合竞争法、合同法与规制法分析；判断市场权力时，应考虑替代性、时间因素和数字市场的动态竞争，并依据行为类型选择相应分析方法。（第 29—30 页）\n\n三、影响与操控用户的权力。作者讨论个性化推荐、定价与暗黑模式，主张结合个人信息保护法、消费者权益保护法、劳动法及公私法工具分析；同时关注平台与用户的长期信任关系，以及市场、社会和监管机制的作用。（第 30—31 页）\n【链接】http://lib.cqvip.com/Qikan/Article/Detail?id=7203129012"},
  {"id": "research-question-dark-pattern-measurement", "kind": "note", "title": "暗黑模式的量化研究方法", "region": "通用", "tags": ["研究问题"], "status": "研究笔记", "date": "", "body": "【文献】Mathur、Mayer 与 Kshirsagar｜What Makes a Dark Pattern... Dark?\n【出处】CHI 2021，第 13—15 页\n【原文】In this section, we describe how HCI researchers can use established empirical methods to analyze dark patterns through these four normative lenses. […] If the individual welfare of concern is financial value, then a study should measure the financial loss suffered by users. […] Some of the measurements described in the previous section can be established on their own—without needing a baseline design to compare against. […] Setting the threshold requires careful normative justification.\n【整理】一、测什么：从具体保护利益选择指标。个体福利可以观察金钱损失、隐私偏好是否得到满足或认知负担；集体福利可以观察市场竞争或信任；监管目标可以看用户能否作出符合法律要求的选择；自主性可以看用户是否理解可选项、能否表达并实现自己的偏好。（第 14 页）\n\n二、和什么比：对照基准可以依据法规、用户合理偏好或预期设定；也可以选用删除疑似暗黑要素的界面变体，或其他服务中完成类似选择的界面。部分研究可以直接对照明确规则；也可以比较一组相似设计，观察目标设计是否为异常值。（第 15 页）\n\n三、变化多大才算问题：作者转述 Luguri 和 Strahilevitz 的一个候选阈值，即相关界面的接受率超过对照界面的两倍。作者还列举绝对比例、百分点差异和相对比例等选择，强调阈值需要规范论证。（第 15 页）\n\n研究例子：文章讨论 Luguri 和 Strahilevitz 的对照实验，以及 Utz 等人的 Cookie 同意研究。\n【链接】https://doi.org/10.1145/3411764.3445610"},
  {"id": "research-question-dark-pattern-definitions", "kind": "note", "title": "暗黑模式的定义如何比较？", "region": "通用", "tags": ["研究问题"], "status": "研究笔记", "date": "", "body": "【文献】Mathur、Mayer 与 Kshirsagar｜What Makes a Dark Pattern... Dark?\n【出处】CHI 2021，第 2—4 页\n【原文】The first facet describes characteristics of the user interface that can affect users. […] The second facet of definitions is the mechanism of effect for influencing users. […] The third facet of dark pattern definitions is the role of the user interface designer. […] The fourth facet of dark pattern definitions is the benefits and harms resulting from a user interface design.\n【整理】作者比较学术文献、法律与政策材料中的 19 个定义，并归纳四个比较维度：界面具有何种特征；通过什么机制影响用户；设计者的知识或意图扮演什么角色；设计者利益与用户损害是否进入定义。（第 2—3 页）\n\n同一要素在不同定义中有时是必备条件，有时是多个可选条件之一。例如作者比较 Gray 等人与 Mathur 等人的定义时指出，两者都涉及欺骗性，但在各自定义中的地位不同。（第 4 页）\n\n表 1 按作者及材料逐项标示这些要素。\n【图表】table-definitions\n【链接】https://doi.org/10.1145/3411764.3445610"},
  {"id": "research-question-dark-pattern-classification", "kind": "note", "title": "暗黑模式的分类", "region": "通用", "tags": ["研究问题"], "status": "研究笔记", "date": "", "body": "【文献】Mathur、Mayer 与 Kshirsagar｜What Makes a Dark Pattern... Dark?\n【出处】CHI 2021，第 5—6 页\n【原文】Dark patterns that are asymmetric, covert, or restrictive, or that involve disparate treatment, attempt to influence user decisions by modifying the set of choices available to users. Dark patterns that are deceptive or information hiding influence user decisions by manipulating the information that is available to to users. Ultimately, both of these themes reflect how dark patterns modify the underlying choice architecture for users.\n【整理】Mathur、Mayer 和 Kshirsagar 在此前研究的界面属性基础上，补充“差别待遇”，并按选择架构归纳为两组：\n\n一、改变用户的决策空间：不对称（不同选项的操作负担不同）、隐蔽（影响机制不易察觉）、限制（减少可选项）、差别待遇（使不同用户群体处于不同地位）。\n\n二、操纵提供给用户的信息：欺骗（通过错误陈述、误导或遗漏诱发错误认知）、信息隐藏（遮蔽或延迟必要信息）。\n\n作者以这些界面属性和作用机制组织分类。\n【图表】table-attributes\n【链接】https://doi.org/10.1145/3411764.3445610"},
  {"id": "research-question-dark-pattern-normative-grounds", "kind": "note", "title": "为什么某种界面设计有问题？", "region": "通用", "tags": ["研究问题"], "status": "研究笔记", "date": "", "body": "【文献】Mathur、Mayer 与 Kshirsagar｜What Makes a Dark Pattern... Dark?\n【出处】CHI 2021，第 9—13 页\n【原文】The individual welfare normative lens views dark patterns on the basis of whether they diminish individual consumer welfare. […] Under this lens, a dark pattern is any interface that modifies the choice architecture to benefit the designer at the expense of the user’s welfare. […] Under this lens, a dark pattern is any interface that modifies the choice architecture to benefit the designer at the expense of collective welfare. […] Under this lens, a dark pattern is any interface that modifies the choice architecture to interfere with or undermine specific regulatory objectives. […] Under this lens, a dark pattern is a user interface that undermines individual decision-making.\n【整理】个体福利：关注金钱损失、隐私受侵害和认知负担。例如，取消订阅时设置额外阻碍会消耗用户的时间与注意力。作者指出，用户偏好可能变化且难以测量，营销本身也会影响偏好。（第 9—10 页）\n\n集体福利：关注竞争、价格透明、市场信任和社会后果。例如，较高的退出成本可能影响竞争。评价时需要处理不同群体之间的成本与利益。（第 10—11 页）\n\n监管目标：依据具体法律或监管标准审查界面是否妨碍其目标，例如个人信息同意规则。该视角便于将规则转化为研究指标；其判断依赖所适用的制度目标。（第 11—12 页）\n\n个体自主性：关注用户能否根据自己的理由作决定，以及选择是否被剥夺、遮蔽或附加负担。作者指出这一视角可能覆盖过广，并提出如何划清允许的影响与损害自主性的设计、如何测量自主性等问题。（第 12—13 页）\n【链接】https://doi.org/10.1145/3411764.3445610"},
  {"id": "research-question-marketing-vs-dark-patterns", "kind": "note", "title": "如何区分正常营销与暗黑模式？", "region": "通用", "tags": ["研究问题"], "status": "研究笔记", "date": "", "body": "【文献】Mathur、Mayer 与 Kshirsagar｜What Makes a Dark Pattern... Dark?\n【出处】CHI 2021，第 10、13、15—16 页\n【原文】Critics also point out that all marketing involves shaping user preferences to varying degrees and so this lens says little about how we can distinguish benign or tolerable practices from ones that deserve sanction. […] Yet another challenge is line drawing: how do we distinguish between permissible burdens on autonomy (e.g., persuasive advertising that changes behavior) from dark patterns that violate autonomy?\n【整理】问题：一般营销也会塑造消费者偏好，因此需要说明何种影响可以容忍，何种设计应受规制。文章在个体福利与自主性视角下都提出了这一边界问题。（第 10、13 页）\n\n研究方向：作者提出，可从低成本、大规模以及 A/B 测试、机器学习带来的设计与优化能力入手，将在线界面与相近的线下营销做法进行比较，并结合特定规范目标测量其效果。（第 15—16 页）\n\n\n【链接】https://doi.org/10.1145/3411764.3445610"}
];

window.ATLAS_QUESTION_DEFAULTS.push(...[
  {
    "id": "research-question-noncognitive-dark-patterns",
    "kind": "note",
    "title": "未改变用户想法的设计如何构成暗黑模式？",
    "region": "通用",
    "tags": [
      "研究问题"
    ],
    "status": "研究笔记",
    "date": "",
    "body": "【文献】Ryan Gary Timms｜All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces\n【出处】Ethics and Information Technology，2025，第 7 页\n【原文】In these cases, such as the Sports Direct magazine being sneakily placed in your digital basket, the platform is hoping users do not notice the item’s inclusion (rather than influencing them to purchase it). One could argue that there is a cognitive component here, since it increases the cognitive demands of tracking the items in your basket. And yet there still seems to be something distinct happening when I do not notice something, or I am not informed of something.\n【整理】Timms 用“数字扒窃”描述一类绕过用户决策的界面：Sports Direct 将杂志放入购物车，用户可能因没有察觉而付款。作者认为，这与通过改变用户想法促使其购买有所区别；同时，检查购物车内容仍可能增加认知负担。Figma 分享权限与订阅取消障碍也用于讨论信息缺失、未察觉或遗忘造成的后果。\n【链接】https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "research-question-dark-patterns-vs-antipatterns",
    "kind": "note",
    "title": "如何区分暗黑模式与反模式？",
    "region": "通用",
    "tags": [
      "研究问题"
    ],
    "status": "研究笔记",
    "date": "",
    "body": "【文献】Ryan Gary Timms｜All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces\n【出处】Ethics and Information Technology，2025，第 5—6 页\n【原文】(1) ‘hostility’ makes bidirectionality explicit and necessary, allowing us to distinguish ‘harmful’ patterns—like antipatterns (and other adjacent cases)—from ‘hostile’/dark patterns; and (2) we can decouple dark patterns from other salient concerns, such as ‘intentionality’.\n【整理】Timms 以利益的双向关系区分两类界面：暗黑模式中的用户利益受损，同时平台利益得到满足；反模式也可能给用户造成困扰，但不一定服务于平台利益。\n\n作者以“悬停后隐藏”为例：操作链接只在鼠标悬停时出现，移动鼠标时又消失，使用户难以完成操作。这种设计可能有害，但还需考察平台利益与用户损害之间的关系。\n【链接】https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "research-question-designer-intention",
    "kind": "note",
    "title": "暗黑模式的认定是否需要设计者的主观意图？",
    "region": "通用",
    "tags": [
      "研究问题"
    ],
    "status": "研究笔记",
    "date": "",
    "body": "【文献】Ryan Gary Timms｜All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces\n【出处】Ethics and Information Technology，2025，第 5—6 页\n【原文】The ‘hostility’ account maintains this ‘in the loop’ aspect by replacing ‘intentionality’ with interest ‘bidirectionality’ and causal relevance.\n【整理】Timms 主张，以平台获益和用户利益受损之间的双向关系，以及平台在界面中的因果关联，作为敌意框架的判断重点。设计者是否有意制造损害，可以继续用于伦理评价，但不必成为界面构成暗黑模式的必要条件。\n【链接】https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "research-question-individual-public-harm",
    "kind": "note",
    "title": "个人受到的轻微损害如何转化为公共损害？",
    "region": "通用",
    "tags": [
      "研究问题"
    ],
    "status": "研究笔记",
    "date": "",
    "body": "【文献】Ryan Gary Timms｜All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces\n【出处】Ethics and Information Technology，2025，第 9—10 页\n【原文】To put it more simply, a ‘public harm’ here is when certain behaviors (such as the implementation of dark patterns) result in small harms when taken in isolation but lead to more generalizable harms—such as widespread mistrust—for all users.\n【整理】Timms 援引 Feinberg 的累积性损害：某种做法单独实施时，对个人造成的损害可能轻微；当同类界面被广泛使用，影响会扩散，损害所有用户共享的公共利益。\n\n例如，单个 Cookie 同意界面对一位用户隐私的影响可能有限；如果此类界面普遍存在，就可能影响公众信任。作者也指出，多种暗黑模式可能同时出现，其效果相互叠加。\n【链接】https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "research-question-dark-pattern-harm-types",
    "kind": "note",
    "title": "暗黑模式造成的损害有哪些类型？",
    "region": "通用",
    "tags": [
      "研究问题"
    ],
    "status": "研究笔记",
    "date": "",
    "body": "【文献】Ryan Gary Timms｜All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces\n【出处】Ethics and Information Technology，2025，第 9—10 页\n【原文】Harms of type (a) are done through the setting back or defeating of a welfare interest; type (b) are harms as wrongdoing (undermining user rights); and type (c) consist of accumulative harms.\n【整理】Timms 借助 Feinberg 的利益理论，将损害分为三类：\n\n（一）福利利益受损：例如具有负面情绪效果的“接受风险”提示可能造成心理损害。\n\n（二）作为不当行为的损害：例如同意界面妨碍用户对个人信息的控制；购物车中偷偷加入商品，也被作者类比为窃取。\n\n（三）累积性损害：个别损害可能较小，广泛实施后可能损害公众信任等共同利益。\n\n同一界面可能涉及不止一种损害。\n【链接】https://doi.org/10.1007/s10676-025-09856-z"
  },
  {
    "id": "research-question-local-overall-interests",
    "kind": "note",
    "title": "暗黑模式评价中如何处理短期与长期利益的冲突？",
    "region": "通用",
    "tags": [
      "研究问题"
    ],
    "status": "研究笔记",
    "date": "",
    "body": "【文献】Ryan Gary Timms｜All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces\n【出处】Ethics and Information Technology，2025，第 10 页\n【原文】As a final point on interests, it is necessary to address situations where agents’ interests conflict with one another. In such cases, it is important to differentiate a local (or immediate interest) from an overall interest (a welfare/ulterior interest under Feinberg’s account).\n【整理】Timms 区分与具体任务及其成功条件有关的局部利益，以及关系到个人整体福祉的整体利益。\n\n例如，长时间浏览 Instagram 可能满足即时的情绪调节需求，却与完成工作或维持重要关系发生冲突。作者主张，在这类冲突中，整体利益应当优先，同时指出整体福祉的判断需要结合具体情境。\n【链接】https://doi.org/10.1007/s10676-025-09856-z"
  }
]);

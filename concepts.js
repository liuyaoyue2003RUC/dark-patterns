'use strict';

(() => {
  const papers = {
    "C036": {
      "title": "电子商务中滥用黑暗模式行为的法律规制",
      "author": "杨菲",
      "year": "2022",
      "doi": "10.14089/j.cnki.cn11-3664/f.2022.08.004",
      "attachment": "IB3VW9EW"
    },
    "S0010": {
      "title": "A systematic literature review on dark patterns for the legal community: definitional clarity and a legal classification based on the Unfair Commercial Practices Directive",
      "author": "Isola、Esposito",
      "year": "2025",
      "doi": "10.1016/j.clsr.2025.106169",
      "attachment": "WJQH3CZE"
    },
    "S0417": {
      "title": "All ‘Dark patterns’ Are ‘Hostile patterns’: A Hostility Framework for Understanding Problematic Digital Interfaces",
      "author": "Timms",
      "year": "2025",
      "doi": "10.1007/s10676-025-09856-z",
      "attachment": "C7EDQGEQ"
    },
    "S0697": {
      "title": "What Makes a Dark Pattern... Dark?: Design Attributes, Normative Considerations, and Measurement Methods",
      "author": "Mathur 等",
      "year": "2021",
      "doi": "10.1145/3411764.3445610",
      "attachment": "K8B5M7B9"
    },
    "S0604": {
      "title": "Mapping the Landscape of Dark Patterns Scholarship: A Systematic Literature Review",
      "author": "Gray 等",
      "year": "2023",
      "doi": "10.1145/3563703.3596635",
      "attachment": "NS7QNDYP"
    },
    "S0994": {
      "title": "Cognitive biases, dark patterns, and the ‘privacy paradox’",
      "author": "Waldman",
      "year": "2020",
      "doi": "10.1016/j.copsyc.2019.08.025",
      "attachment": "VFYCP3M4"
    },
    "S0999": {
      "title": "Shining a Light on Dark Patterns",
      "author": "Luguri、Strahilevitz",
      "year": "2021",
      "doi": "10.1093/jla/laaa006",
      "attachment": "KARUJ7KK"
    },
    "C021": {
      "title": "数字经济中黑暗模式的法律规制：基本原理、域外方案与本土路径",
      "author": "刘颖、刘佳璇",
      "year": "2024",
      "doi": "10.16538/j.cnki.jsufe.2024.05.009",
      "attachment": "854XVW83"
    },
    "S0065": {
      "title": "An Ontology of Dark Patterns Knowledge: Foundations, Definitions, and a Pathway for Shared Knowledge-Building",
      "author": "Gray 等",
      "year": "2024",
      "doi": "10.1145/3613904.3642436",
      "attachment": "JNHX38M7"
    },
    "S0038": {
      "title": "No harm no foul: how harms caused by dark patterns are conceptualised and tackled under EU data protection, consumer and competition laws",
      "author": "Santos 等",
      "year": "2025",
      "doi": "10.1080/13600834.2025.2461958",
      "attachment": "SZMEMDYI"
    },
    "C010": {
      "title": "平台自动续期协议的规范回应",
      "author": "王懋祺",
      "year": "2026",
      "doi": "10.16823/j.cnki.10-1281/d.2026.01.004",
      "attachment": "Q9KI2G6R"
    },
    "S0696": {
      "title": "Dark Patterns after the GDPR: Scraping Consent Pop-ups and Demonstrating their Influence",
      "author": "Nouwens 等",
      "year": "2020",
      "doi": "10.1145/3313831.3376321",
      "attachment": "29EX7YC8"
    },
    "S0870": {
      "title": "Conceptualizations of user autonomy within the normative evaluation of dark patterns",
      "author": "Ahuja、Kumar",
      "year": "2022",
      "doi": "10.1007/s10676-022-09672-9",
      "attachment": "UABU78BU"
    }
  };
  const concepts = [
    {
      "id": "concept-design-pattern",
      "conceptCategory": "scope",
      "title": "设计模式",
      "english": "Design Pattern",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "C036",
          "definition": "针对在用户界面中反复出现的设计问题，可以重复采用的解决方案。杨菲先界定上位概念，再解释何种设计模式会诱导消费者偏离自身偏好。",
          "quote": "针对用户界面设计领域普遍存在的问题所提出的解决方案被称为设计模式(Design Pattern)",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "HKUWGNCE"
        }
      ]
    },
    {
      "id": "concept-dark-patterns",
      "conceptCategory": "scope",
      "title": "暗黑模式",
      "english": "dark patterns",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "C036",
          "definition": "杨菲转述 Brignull，将黑暗模式界定为诱导用户作出与自身实际偏好相悖的行为决策的设计模式。",
          "quote": "黑暗模式一词最初由英国用户体验设计师布努 (Brignull H)[ 1 ] 提出,指诱导用户作出与自身实际偏好相悖的行为决策的一种设计模式",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "6ZBZY5MN"
        },
        {
          "paper": "S0010",
          "definition": "Isola 与 Esposito 以设计能否扭曲用户行为为界定依据。商业目的和利用捷思或认知偏差是他们观察到的常见特征。",
          "quote": "a dark pattern is the design of a digital choice environment, normally of commercial nature (4.1.1.), that is capable of distorting user behaviour, often by exploiting heuristics and biases (4.1.2).",
          "location": "PDF 第 9 页",
          "page": 9,
          "annotation": "LZ6VZGQ4"
        },
        {
          "paper": "S0697",
          "definition": "Mathur 等引用 Brignull 的定义：网站或应用使用设计手法，使用户做出原本无意做的事，例如购买商品或注册服务。",
          "quote": "“tricks used in websites and apps that make you do things that you didn’t mean to, like buying or signing up for something.”",
          "location": "PDF 第 2 页",
          "page": 2,
          "annotation": "W58RAQBM"
        },
        {
          "paper": "S0999",
          "definition": "Luguri 与 Strahilevitz 把设计者的明知写入定义。设计者明知界面会迷惑用户、妨碍他们表达真实偏好，或操纵他们采取某种行动。",
          "quote": "Dark patterns are user interfaces whose designers knowingly confuse users, make it difficult for users to express their actual preferences, or manipulate users into taking certain actions.",
          "location": "第 44 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "7D7DJMNG"
        },
        {
          "paper": "S0038",
          "definition": "Santos 等在引言中援引既有界定，关注界面实践是否实质损及用户自主、知情地选择的能力；原文区分设计的目的与效果。",
          "quote": "Dark patterns1 refer to online user interface ‘practices that materially distort or impair, either on purpose or in effect, the ability [of users] to make autonomous and informed choices or decisions.’2",
          "location": "第 329 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "RL362B72"
        }
      ],
      "aliases": "黑暗模式",
      "wikiURL": "https://en.wikipedia.org/wiki/Dark_pattern"
    },
    {
      "id": "concept-bounded-rationality",
      "conceptCategory": "cognition",
      "title": "有限理性",
      "english": "bounded rationality",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "决策者面对复杂、不确定的信息，能够投入的时间、知识和计算能力有限，往往寻求足够满意的选择。文中以经济人假设的“全知理性”作对照。",
          "quote": "有限理性",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "BSEXS3IZ"
        }
      ],
      "aliases": "有界理性",
      "wikiURL": "https://en.wikipedia.org/wiki/Bounded_rationality"
    },
    {
      "id": "concept-heuristics",
      "conceptCategory": "cognition",
      "title": "捷思",
      "english": "heuristics",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "C036",
          "definition": "人在判断时使用的简便规则，例如依赖容易获得的线索作决定。捷思能节省精力，在特定环境中也可能产生有规律的偏误。",
          "quote": "捷思(Heuristics)",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "TETPB4EW"
        }
      ],
      "aliases": "启发式判断",
      "wikiURL": "https://en.wikipedia.org/wiki/Heuristic"
    },
    {
      "id": "concept-rational-ignorance",
      "conceptCategory": "cognition",
      "title": "理性忽略",
      "english": "rational ignorance",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "当了解条款的成本超过预期收益时，用户可能选择不读条款。杨菲用它解释用户迅速点击同意的行为。",
          "quote": "理性忽略（Rational Ignorance）偏误",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "4YMT6VNC"
        }
      ],
      "aliases": "理性无知",
      "wikiURL": "https://en.wikipedia.org/wiki/Rational_ignorance"
    },
    {
      "id": "concept-behavioral-market-failures",
      "conceptCategory": "harm",
      "title": "行为化市场失灵",
      "english": "behavioral market failures",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "消费者的系统性偏误可能使交易偏离其利益；经营者还可能主动利用这些偏误获利。作者据此解释市场竞争为何不一定自行纠正操纵性设计。",
          "quote": "行为化市场失灵(Behavioral Market Failures)",
          "location": "第 43 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "69L8Z5BP"
        }
      ]
    },
    {
      "id": "concept-race-to-the-bottom",
      "conceptCategory": "harm",
      "title": "逐底竞争",
      "english": "race to the bottom",
      "discipline": "经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "在本文场景中，某经营者从操纵性设计中获利，竞争者也有动力仿效，用户友好型设计因此受到排挤。",
          "quote": "逐底竞争",
          "location": "第 43 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "HE6EMBHC"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Race_to_the_bottom"
    },
    {
      "id": "concept-pareto-efficiency",
      "conceptCategory": "harm",
      "title": "帕累托最优",
      "english": "Pareto efficiency",
      "discipline": "经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "指没有办法让一个人变得更好而不使其他人变差的资源配置状态。文中用它指称经济效率目标。",
          "quote": "帕累托最优状态",
          "location": "第 43 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "IDAA9KKL"
        }
      ],
      "aliases": "帕累托效率",
      "wikiURL": "https://en.wikipedia.org/wiki/Pareto_efficiency"
    },
    {
      "id": "concept-hard-paternalism",
      "conceptCategory": "autonomy",
      "title": "硬父爱主义",
      "english": "hard paternalism",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "为保护当事人而限制其所能作的选择。杨菲将此类强制性措施与保留选择空间的干预相比较。",
          "quote": "硬父爱主义(Hard Paternalism)手段",
          "location": "第 44 页（PDF 第 5 页）",
          "page": 5,
          "annotation": "5BVBDLW7"
        }
      ]
    },
    {
      "id": "concept-full-rationality",
      "conceptCategory": "cognition",
      "title": "全知理性",
      "english": "full rationality",
      "discipline": "经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "指决策者能够充分掌握信息、比较各项选择并求得最优结果的理想化假设。杨菲用它与现实决策中的有限理性作对照。",
          "quote": "全知理性",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "LDE4SSLY"
        }
      ]
    },
    {
      "id": "concept-homo-oeconomicus",
      "conceptCategory": "cognition",
      "title": "经济人假设",
      "english": "homo oeconomicus",
      "discipline": "经济学",
      "sources": [
        {
          "paper": "C036",
          "definition": "杨菲以传统经济学中追求自身效用最大化的决策者为起点，接着用有限理性和捷思解释消费者实际如何判断。",
          "quote": "经济人（Homo Oeconomicus）假设认为",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "N3KSLDE5"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Homo_economicus"
    },
    {
      "id": "concept-system-1-and-system-2",
      "conceptCategory": "cognition",
      "title": "直觉思维与审慎思考",
      "english": "System 1 and System 2",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "C036",
          "definition": "文中用系统1、系统2区分快速、依靠直觉的判断与需要投入精力的审慎推理，并以用户阅读或跳过协议为例。",
          "quote": "其原因在于,人的思考和推理过程是由直觉思维系统(系统 1)和理性思维系统(系统 2)两个不同的认知系统支配的。",
          "location": "第 41 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "4PWZB967"
        }
      ],
      "aliases": "系统 1 与系统 2",
      "wikiURL": "https://en.wikipedia.org/wiki/Dual_process_theory"
    },
    {
      "id": "concept-intensional-ostensive-definition",
      "conceptCategory": "scope",
      "title": "内涵定义与指示定义",
      "english": "intensional definition; ostensive definition",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0010",
          "definition": "前者说明哪些属性使一个现象属于该概念；后者通过指出实例或具体类型展示概念指什么。作者对照一般定义和类型清单，借此联系消费者法上的行为类别。",
          "quote": "In philosophy of language and semantics, an intensional definition refers to the conceptual content of a term – that is, the essential properties that determine whether a given phenomenon falls under that concept [26].",
          "location": "PDF 第 3 页",
          "page": 3,
          "annotation": "XPTRMEEU"
        }
      ]
    },
    {
      "id": "concept-preselection",
      "conceptCategory": "interface",
      "title": "默认勾选",
      "english": "preselection",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0010",
          "definition": "系统预先选定一个或多个选项。用户即使没有主动选择，继续操作时也会沿用预选结果。",
          "quote": "‘preselection’",
          "location": "PDF 第 2 页",
          "page": 2,
          "annotation": "YL5ETF23"
        }
      ],
      "aliases": "预选"
    },
    {
      "id": "concept-visual-interference",
      "conceptCategory": "interface",
      "title": "视觉干扰",
      "english": "visual interference",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0010",
          "definition": "界面对选项采用不同的显著程度，使其中一个选项吸引注意，其他选择则容易被忽略。",
          "quote": "Visual Interference",
          "location": "PDF 第 10 页",
          "page": 10,
          "annotation": "33VYP56V"
        }
      ]
    },
    {
      "id": "concept-privacy-zuckering",
      "conceptCategory": "interface",
      "title": "诱导过度披露个人信息",
      "english": "Privacy Zuckering",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0010",
          "definition": "通过界面诱使用户透露比其本意更多的个人信息。文献沿用 Privacy Zuckering 这一早期名称。",
          "quote": "Privacy Zuckering",
          "location": "PDF 第 11 页",
          "page": 11,
          "annotation": "2QX6M6B3"
        }
      ]
    },
    {
      "id": "concept-mandatory-disclosures",
      "conceptCategory": "law",
      "title": "强制披露",
      "english": "mandatory disclosures",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "S0010",
          "definition": "法律要求经营者向消费者说明特定交易事项。作者从误导性遗漏出发，考察经营者怎样在界面中呈现这些信息。",
          "quote": "mandatory disclosures",
          "location": "PDF 第 12 页",
          "page": 12,
          "annotation": "TAD27IU5"
        }
      ]
    },
    {
      "id": "concept-systematic-literature-review-slr",
      "conceptCategory": "methods",
      "title": "系统性文献综述",
      "english": "systematic literature review (SLR)",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0010",
          "definition": "依照明确的检索、筛选和分析规则整理既有研究。本文将“是否提供与概念界定相关的材料”纳入筛选标准。",
          "quote": "systematic literature review (SLR)",
          "location": "PDF 第 3 页",
          "page": 3,
          "annotation": "P5LFFXTG"
        }
      ],
      "aliases": "系统综述",
      "wikiURL": "https://en.wikipedia.org/wiki/Systematic_review"
    },
    {
      "id": "concept-prisma",
      "conceptCategory": "methods",
      "title": "PRISMA报告规范",
      "english": "Preferred Reporting Items for Systematic Reviews and Meta-Analyses (PRISMA)",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0010",
          "definition": "用于报告系统综述和荟萃分析如何开展的规范。可从报告中的检索与筛选流程了解材料如何进入最终样本。",
          "quote": "Preferred Reporting Items for Systematic Reviews and Meta-Analyses Statement (PRISMA)",
          "location": "PDF 第 3 页",
          "page": 3,
          "annotation": "FAHVUF4E"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Preferred_Reporting_Items_for_Systematic_Reviews_and_Meta-Analyses"
    },
    {
      "id": "concept-hostility",
      "conceptCategory": "scope",
      "title": "敌对性",
      "english": "hostility",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0417",
          "definition": "Timms 借用 Sterelny 的关系性用法：环境的一项特征在损及一方利益的同时服务另一方利益。界面使用户受挫，是判断的起点；还须辨明谁从中获益。",
          "quote": "The property of serving and undermining interests (bidirectionality) is central to this characterisation and separates ‘hostile’ from ‘harmful’ environments.",
          "location": "PDF 第 3 页",
          "page": 3,
          "annotation": "IDP96SYJ"
        }
      ]
    },
    {
      "id": "concept-anti-pattern",
      "conceptCategory": "scope",
      "title": "反模式",
      "english": "anti-pattern",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0417",
          "definition": "Timms 援引设计文献，将反模式理解为看似能解决问题、实际产生不良后果的设计。如果用户操作受阻，却没有一方从中获益，设计仍可能构成反模式。",
          "quote": "we can now better distinguish ‘dark patterns’ from other harmful interfaces—such as anti-patterns—as well as those that contain dark patter-like features.",
          "location": "PDF 第 6 页",
          "page": 6,
          "annotation": "TY7U927H"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Anti-pattern"
    },
    {
      "id": "concept-digital-pickpocketing",
      "conceptCategory": "interface",
      "title": "数字扒窃",
      "english": "digital pickpocketing",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0417",
          "definition": "Timms 用这个比喻指绕开用户认知、悄悄取得利益的做法，例如把收费商品暗中加入购物车。重点是用户没有机会作出相应决定。",
          "quote": "digital pickpocketing",
          "location": "PDF 第 7 页",
          "page": 7,
          "annotation": "4L46S88N"
        }
      ]
    },
    {
      "id": "concept-hover-and-hide",
      "conceptCategory": "interface",
      "title": "悬停显隐",
      "english": "hover-and-hide",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0417",
          "definition": "操作链接在鼠标悬停时出现，移动指针去点击时却可能消失。Timms 用它说明界面会妨碍操作，同时可能找不到获益者。",
          "quote": "hover-and-hide",
          "location": "PDF 第 6 页",
          "page": 6,
          "annotation": "ABXBYRXH"
        }
      ]
    },
    {
      "id": "concept-roach-motel",
      "conceptCategory": "interface",
      "title": "易进难退",
      "english": "roach motel",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0417",
          "definition": "进入或注册很容易，退出、取消或注销却设置了更多障碍。Timms 特别关注这些障碍是否有利于留住用户。",
          "quote": "a roach motel system",
          "location": "PDF 第 6 页",
          "page": 6,
          "annotation": "9F4U78Q6"
        },
        {
          "paper": "S0999",
          "definition": "用户容易加入服务，却要付出更多时间或完成更多步骤才能退出。取消订阅是这种出入不对称的一个场景。",
          "quote": "“roach motel”",
          "location": "第 49 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "WIHGXQC2"
        },
        {
          "paper": "S0065",
          "definition": "用户容易进入服务，却在退出时遇到额外障碍。Gray 等把 roach motel 这一早期名称放回分类体系中，追溯具体做法及其名称如何演变。",
          "quote": "Roach Motel",
          "location": "PDF 第 9 页",
          "page": 9,
          "annotation": "JGTMXFZH"
        }
      ]
    },
    {
      "id": "concept-fear-of-missing-out-fomo",
      "conceptCategory": "cognition",
      "title": "错失恐惧",
      "english": "fear of missing out (FoMO)",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "S0417",
          "definition": "担心错过机会或他人正在参与的活动。它可以解释紧迫提示为何起作用；提示本身是否真实是另一项事实判断。",
          "quote": "‘FOMO’ (fear of missing out)",
          "location": "PDF 第 4 页",
          "page": 4,
          "annotation": "W9GTHKYV"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Fear_of_missing_out"
    },
    {
      "id": "concept-default-effect",
      "conceptCategory": "cognition",
      "title": "默认效应",
      "english": "default effect",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "S0417",
          "definition": "选项预先设定后，人往往倾向保留原选项。默认效应说的是人的反应，“默认勾选”说的是界面安排。",
          "quote": "a psychological tendency where people are more likely to stick with a pre-selected option, even when alternative choices are available",
          "location": "PDF 第 4 页",
          "page": 4,
          "annotation": "8ZKFYVKX"
        }
      ],
      "aliases": "默认选项效应"
    },
    {
      "id": "concept-noncognitive-influence",
      "conceptCategory": "autonomy",
      "title": "非认知性影响",
      "english": "noncognitive influence",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0417",
          "definition": "Timms 用来讨论界面绕开用户思考便直接发生作用的情形。数字扒窃是文中用来说明这种影响的一个例子。",
          "quote": "interfaces that involves noncognitive influence.",
          "location": "PDF 第 7 页",
          "page": 7,
          "annotation": "8PTPRBZ5"
        }
      ]
    },
    {
      "id": "concept-nudge",
      "conceptCategory": "autonomy",
      "title": "助推",
      "english": "nudge",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "S0697",
          "definition": "作者转述行为经济学文献：改变选择环境以引导人的决定，同时给人保留采取其他行动的可能。",
          "quote": "During this time, Thaler and Sunstein [54] conceived of “nudges,” which they defined as “private or public initiatives that steer people in particular directions but that also allow them to go their own way.”",
          "location": "PDF 第 6 页",
          "page": 6,
          "annotation": "H698IZC7"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Nudge_theory"
    },
    {
      "id": "concept-sludge",
      "conceptCategory": "autonomy",
      "title": "污泥式阻碍",
      "english": "sludge",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "S0697",
          "definition": "以过多或欠缺正当理由的手续、时间等负担增加行动阻力，例如使人难以取得本可获得的服务。术语来自本文引述的助推文献。",
          "quote": "“sludges”—nudges that induce excessive or unjustified friction and “cost time or money; make life difficult to navigate; may be frustrating, stigmatizing or humiliating; and that might end up depriving people of access to important goods, opportunities and services.”",
          "location": "PDF 第 9 页",
          "page": 9,
          "annotation": "CU3DZ8DJ"
        }
      ]
    },
    {
      "id": "concept-choice-architecture",
      "conceptCategory": "autonomy",
      "title": "选择架构",
      "english": "choice architecture",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "S0697",
          "definition": "组织可选项及相关信息的方式。Mathur 等区分改变用户可选范围与改变信息流两条途径，并以此梳理不对称、限制、隐蔽等设计属性。",
          "quote": "Dark patterns that are asymmetric, covert, or restrictive, or that involve disparate treatment, attempt to influence user decisions by modifying the set of choices available to users. Dark patterns that are deceptive or information hiding influence user decisions by manipulating the information that is available to to users. Ultimately, both of these themes reflect how dark patterns modify the underlying choice architecture for users.",
          "location": "PDF 第 6 页",
          "page": 6,
          "annotation": "95H8XJNI"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Choice_architecture"
    },
    {
      "id": "concept-reasonable-consumer",
      "conceptCategory": "law",
      "title": "合理消费者",
      "english": "reasonable consumer",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "S0697",
          "definition": "在本文讨论的美国消费者保护评价中，考察一种呈现是否可能误导在相应情境下合理行事的消费者。它是规范上的判断基准。",
          "quote": "“reasonable consumer”",
          "location": "PDF 第 12 页",
          "page": 12,
          "annotation": "YTJV2HUF"
        }
      ]
    },
    {
      "id": "concept-social-pyramid-schemes",
      "conceptCategory": "interface",
      "title": "社交金字塔",
      "english": "social pyramid schemes",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0697",
          "definition": "把引入朋友、扩大社交网络与玩家自己的游戏进展或利益相连，使压力从界面延伸到其他人。",
          "quote": "Social Pyramid Schemes",
          "location": "PDF 第 11 页",
          "page": 11,
          "annotation": "2DTYLEVF"
        }
      ]
    },
    {
      "id": "concept-third-parties",
      "conceptCategory": "harm",
      "title": "受影响的第三人",
      "english": "third parties",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "S0697",
          "definition": "没有直接操作界面却受到设计影响的人。例如，游戏鼓励玩家拉朋友加入，被邀请的朋友就是这种设计影响的第三人。",
          "quote": "third parties—users who do not interact with the interface directly.",
          "location": "PDF 第 15 页",
          "page": 15,
          "annotation": "BJFRQ8I4"
        }
      ]
    },
    {
      "id": "concept-individual-welfare",
      "conceptCategory": "harm",
      "title": "个体福利",
      "english": "individual welfare",
      "discipline": "经济学",
      "sources": [
        {
          "paper": "S0697",
          "definition": "以设计对用户个人造成的福利增减为评价对象。作者分别讨论金钱损失、隐私侵扰和认知负担。",
          "quote": "The individual welfare normative lens views dark patterns on the basis of whether they diminish individual consumer welfare.",
          "location": "PDF 第 9 页",
          "page": 9,
          "annotation": "VWWMPGYT"
        }
      ]
    },
    {
      "id": "concept-collective-welfare",
      "conceptCategory": "harm",
      "title": "集体福利",
      "english": "collective welfare",
      "discipline": "经济学",
      "sources": [
        {
          "paper": "S0697",
          "definition": "从更广泛的人群和市场来评价设计的后果，包括个体影响的累积以及其他人承担的成本。",
          "quote": "Under this lens, a dark pattern is any interface that modifies the choice architecture to benefit the designer at the expense of collective welfare.",
          "location": "PDF 第 11 页",
          "page": 11,
          "annotation": "H7ZERMMV"
        },
        {
          "paper": "S0038",
          "definition": "Santos 等发现，既有文献所说的集体损害常涉及集体福利。它为损害分类提供参照，并与竞争法语境下的消费者福利有关。",
          "quote": "‘collective welfare ’",
          "location": "第 334 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "X9HKT78E"
        }
      ]
    },
    {
      "id": "concept-individual-autonomy",
      "conceptCategory": "autonomy",
      "title": "个体自主性",
      "english": "individual autonomy",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0697",
          "definition": "这一视角关注个人能否根据自己的理由作决定。作者指出，如何区分正常说服和损及自主性的干预，是实际判断的难点。",
          "quote": "Yet another challenge is line drawing: how do we distinguish between permissible burdens on autonomy (e.g., persuasive advertising that changes behavior) from dark patterns that violate autonomy? And, relatedly, how can we measure whether and the extent to which a user interface violates individual autonomy?",
          "location": "PDF 第 13 页",
          "page": 13,
          "annotation": "3VEXW9VI"
        }
      ],
      "aliases": "个人自主性"
    },
    {
      "id": "concept-manipulation",
      "conceptCategory": "autonomy",
      "title": "操纵",
      "english": "manipulation",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0697",
          "definition": "Mathur 等比较了学者对操纵的两种理解。Susser 等强调影响方式对当事人隐蔽；其他学者认为，公开施加的诱因也可能干预当事人的决定。",
          "quote": "Susser et al. [51], for example, argue that manipulation is covert influence, meaning that the manner of the influence is not apparent to the individual being influenced. But others, like Wood [61] and Noggle [38], argue that manipulation can be overt, citing examples where “irresistible incentives” lure individuals into selecting certain choices over others [44].",
          "location": "PDF 第 9 页",
          "page": 9,
          "annotation": "SEHFXSHP"
        }
      ]
    },
    {
      "id": "concept-ecological-validity",
      "conceptCategory": "methods",
      "title": "生态效度",
      "english": "ecological validity",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0604",
          "definition": "此处关心实验中的用户、任务和界面在多大程度上反映真实使用环境；过度简化的页面可能改变研究所要观察的影响。",
          "quote": "experimental work should leverage and acknowledge the ecological",
          "location": "第 192 页（PDF 第 5 页）",
          "page": 5,
          "annotation": "PKAIE7CK"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Ecological_validity"
    },
    {
      "id": "concept-dark-patterns-ontology",
      "conceptCategory": "scope",
      "title": "暗黑模式知识本体",
      "english": "ontology of dark patterns",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0604",
          "definition": "Gray 等在 2023 年的综述中提出，用一套共同的概念及其关系连接不同学科的研究，使研究者能够辨认不同名称所指的相同设计。",
          "quote": "a shared ontology to align scholarship across type and discipline.",
          "location": "第 192 页（PDF 第 5 页）",
          "page": 5,
          "annotation": "D2IUPMDR"
        },
        {
          "paper": "S0065",
          "definition": "Gray 等将不同来源的术语、定义及上下位关系编排在一套可对照的结构中，使同一种策略的不同名字和具体实现能够相互检索。",
          "quote": "We seek to support these challenges and ongoing conversations by building the foundation for a common ontology of dark patterns.",
          "location": "PDF 第 2 页",
          "page": 2,
          "annotation": "KGL8KU2C"
        }
      ]
    },
    {
      "id": "concept-content-analysis",
      "conceptCategory": "methods",
      "title": "内容分析",
      "english": "content analysis",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0604",
          "definition": "在该综述的方法编码中，对界面元素作定性或定量分析，例如按统一规则判断某种设计是否出现。",
          "quote": "analysis (n=36), through which scholars evaluated interface",
          "location": "第 190 页（PDF 第 3 页）",
          "page": 3,
          "annotation": "IDZAZNBA"
        }
      ]
    },
    {
      "id": "concept-web-measurement",
      "conceptCategory": "methods",
      "title": "网页测量",
      "english": "web measurement",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0604",
          "definition": "在 Gray 等的综述中，这类研究通过采集网页、检查代码来识别网站实际采用的设计，可以结合自动化工具和人工核查。",
          "quote": "Web Measurement web sources are scraped and code evaluated",
          "location": "第 191 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "GPSEMCZZ"
        }
      ]
    },
    {
      "id": "concept-consent-banners",
      "conceptCategory": "privacy",
      "title": "同意横幅",
      "english": "consent banners",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0604",
          "definition": "网站上用于呈现同意选项的横幅。Gray 等将它列为暗黑模式研究所考察的一种界面场景。",
          "quote": "Consent Banners consent banner components as required by the GDPR or other regulatory statute",
          "location": "第 191 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "NI23FSLA"
        }
      ]
    },
    {
      "id": "concept-privacy-paradox",
      "conceptCategory": "privacy",
      "title": "隐私悖论",
      "english": "privacy paradox",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0994",
          "definition": "人们表示重视隐私，却在具体场景中披露个人信息，二者呈现差距。Waldman 用认知限制和界面设计解释这一观察。",
          "quote": "privacy paradox",
          "location": "第 105 页（PDF 第 1 页）",
          "page": 1,
          "annotation": "2PSA4NBY"
        }
      ]
    },
    {
      "id": "concept-privacy-pragmatists",
      "conceptCategory": "privacy",
      "title": "隐私实用主义者",
      "english": "privacy pragmatists",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0994",
          "definition": "Waldman 转述 Westin：这类人按预期收益和自己的隐私偏好权衡是否披露信息。作者随后检验这一人物假设能解释多少实际选择。",
          "quote": "privacy pragmatists",
          "location": "第 105 页（PDF 第 1 页）",
          "page": 1,
          "annotation": "279HJ3BU"
        }
      ]
    },
    {
      "id": "concept-cognitive-biases",
      "conceptCategory": "cognition",
      "title": "认知偏差",
      "english": "cognitive biases",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "S0994",
          "definition": "在特定判断情境下反复出现、方向较稳定的偏差。作者讨论平台如何利用这些倾向促使用户披露信息。",
          "quote": "cognitive biases",
          "location": "第 105 页（PDF 第 1 页）",
          "page": 1,
          "annotation": "3ZSBFTBR"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Cognitive_bias"
    },
    {
      "id": "concept-anchoring",
      "conceptCategory": "cognition",
      "title": "锚定效应",
      "english": "anchoring",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "S0994",
          "definition": "人对最先接触的信息赋予过大权重；例如看到他人已公开的资料，可能改变自己愿意披露多少的判断。",
          "quote": "The first is what psychologists call anchoring, or the disproportionate reliance on the information first available when we make decisions.",
          "location": "第 106 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "IDCB93NX"
        },
        {
          "paper": "S0999",
          "definition": "人们容易把最先接触的信息当作参照，并据此作出后续判断。Luguri 与 Strahilevitz 将其与框架效应、沉没成本谬误并列，作为解释界面如何影响选择的机制。",
          "quote": "framing effects, the sunk cost fallacy, and anchoring",
          "location": "第 44 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "QBGMWFIA"
        }
      ],
      "aliases": "锚定偏差"
    },
    {
      "id": "concept-framing-effect",
      "conceptCategory": "cognition",
      "title": "框架效应",
      "english": "framing effect",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "S0994",
          "definition": "同一选择的表达方式改变人的判断。例如，平台可以把同意写成获得便利，也可以把拒绝写成失去功能。",
          "quote": "Framing is a second form of bias that technology companies manipulate regularly.",
          "location": "第 106 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "SDM7H9RW"
        },
        {
          "paper": "S0999",
          "definition": "用不同的文字或参照点呈现同一个选择，可能改变用户的判断。作者将其列为解释界面影响的行为机制。",
          "quote": "framing effects, the sunk cost fallacy, and anchoring",
          "location": "第 44 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "QBGMWFIA"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Framing_effect_(psychology)"
    },
    {
      "id": "concept-hyperbolic-discounting",
      "conceptCategory": "cognition",
      "title": "双曲贴现",
      "english": "hyperbolic discounting",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "S0994",
          "definition": "作者用它讨论为什么即时便利在披露决定中可能比未来的隐私风险更有分量。",
          "quote": "Third, hyperbolic discounting, or the tendency to overweight the immediate consequences of a decision and to underweight those that will occur in the future, makes it difficult for consumers to make rational disclosure decisions.",
          "location": "第 106 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "RMNALLVJ"
        }
      ]
    },
    {
      "id": "concept-overchoice",
      "conceptCategory": "cognition",
      "title": "选择过载",
      "english": "overchoice",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "S0994",
          "definition": "可选项过多或需要反复作太多次选择，使人难以逐一判断。文章区分一次面对过多选项与不断被要求处理新的权限请求。",
          "quote": "A fourth common cognitive barrier to rational disclosure decision-making is overchoice.",
          "location": "第 106 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "5C8LMVFI"
        }
      ],
      "aliases": "选择超载",
      "wikiURL": "https://en.wikipedia.org/wiki/Overchoice"
    },
    {
      "id": "concept-information-fiduciary-duty",
      "conceptCategory": "privacy",
      "title": "信息信义义务",
      "english": "information fiduciary duties",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0994",
          "definition": "Waldman 在讨论信息受托人（information fiduciaries）时，将企业对用户资料负有的义务分为注意、保密和忠实三类。注意义务要求企业采取合理的数据安全措施。保密义务约束信息向外披露，忠实义务约束企业利用资料损害用户利益。",
          "quote": "Duties of care would require technology companies to take reasonable steps to secure our data, with ‘reasonable’ defined by centuries of common law. Duties of confidentiality would require those who collect our data to collect only so much as necessary to achieve a particular purpose and limit the use of collected data to specific purposes to which users consent. And duties of loyalty would ensure that companies do not profit by harming us.",
          "location": "第 108 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "LIPT6ZKV"
        }
      ]
    },
    {
      "id": "concept-bait-and-switch",
      "conceptCategory": "interface",
      "title": "诱饵调包",
      "english": "bait and switch",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0999",
          "definition": "用户以为操作会产生一种结果，界面却触发另一种结果；可用来辨认按钮文字与实际行动不符的设计。",
          "quote": "Bait and switch",
          "location": "第 50 页（PDF 第 8 页）",
          "page": 8,
          "annotation": "GVTPNWWX"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Bait-and-switch"
    },
    {
      "id": "concept-nagging",
      "conceptCategory": "interface",
      "title": "反复催促",
      "english": "nagging",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0999",
          "definition": "用户已经表示拒绝或暂不接受，界面仍反复弹出请求，用持续打断促使其改变决定。",
          "quote": "“nagging”",
          "location": "第 50 页（PDF 第 8 页）",
          "page": 8,
          "annotation": "R55Q53TK"
        }
      ],
      "aliases": "反复打扰"
    },
    {
      "id": "concept-sneak-into-the-cart",
      "conceptCategory": "interface",
      "title": "偷偷加购",
      "english": "sneak into the cart",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0999",
          "definition": "商家在用户没有主动选择的情况下将收费商品放进购物车。“数字扒窃”讨论其中绕过决定的机制，这一词指具体的加购手法。",
          "quote": "“sneak into the cart”",
          "location": "第 49 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "I5JVJH7P"
        }
      ]
    },
    {
      "id": "concept-obstruction",
      "conceptCategory": "interface",
      "title": "操作阻碍",
      "english": "obstruction",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0999",
          "definition": "平台在用户想做的事情上增加步骤、时间或其他困难，以改变其行为。退出障碍是它的一种表现。",
          "quote": "obstruction",
          "location": "第 49 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "EXK8V8K4"
        }
      ]
    },
    {
      "id": "concept-confirmshaming",
      "conceptCategory": "interface",
      "title": "羞辱式拒绝选项",
      "english": "confirmshaming",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0999",
          "definition": "把拒绝选项写得让人内疚、尴尬或感到自责，以此诱使用户接受。",
          "quote": "confirmshaming",
          "location": "第 49 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "K2X2F56U"
        }
      ]
    },
    {
      "id": "concept-sunk-cost-fallacy",
      "conceptCategory": "cognition",
      "title": "沉没成本谬误",
      "english": "sunk cost fallacy",
      "discipline": "行为经济学",
      "sources": [
        {
          "paper": "S0999",
          "definition": "作决定时仍受已经付出且无法收回的时间、金钱等影响，例如为了不让先前的投入“白费”而继续交易。",
          "quote": "framing effects, the sunk cost fallacy, and anchoring",
          "location": "第 44 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "QBGMWFIA"
        }
      ]
    },
    {
      "id": "concept-inducement-deception-manipulation",
      "conceptCategory": "scope",
      "title": "诱导型、欺骗型与操纵型黑暗模式",
      "english": "inducing, deceptive and manipulative dark patterns",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "C021",
          "definition": "刘颖、刘佳璇按设计干预决策的方式和程度分三类：诱导型催促用户行动；欺骗型通过隐藏信息、伪装广告等使用户误解；操纵型通过强制或阻碍压缩其选择空间。分类与强弱排序是两位作者的主张。",
          "quote": "暗模式对算法消费者决策产生影响力程度的差异，可以将其分为诱导型黑暗模式、欺骗型黑暗",
          "location": "第 125 页（PDF 第 4 页）",
          "page": 4,
          "annotation": "JV4HHAV5"
        }
      ]
    },
    {
      "id": "concept-urgency-and-scarcity",
      "conceptCategory": "interface",
      "title": "紧迫性与稀缺性",
      "english": "urgency and scarcity",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "C021",
          "definition": "紧迫性提示用户可决定的时间有限，稀缺性提示可取得的商品或机会有限。刘颖、刘佳璇将两种线索都归入催促设计。",
          "quote": "紧迫性和稀缺性实质上是一种催促设计",
          "location": "第 126 页（PDF 第 5 页）",
          "page": 5,
          "annotation": "XTENJXMA"
        }
      ]
    },
    {
      "id": "concept-pattern-levels",
      "conceptCategory": "scope",
      "title": "暗黑模式的高、中、低层级",
      "english": "high-level, meso-level and low-level patterns",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0065",
          "definition": "高层概括能跨场景使用的策略，中层说明干预选择的具体做法，低层描述能在实际界面上辨认的实现。三层表示抽象程度。",
          "quote": "High-level patterns are the most abstracted form",
          "location": "PDF 第 8 页",
          "page": 8,
          "annotation": "FX2AMGF3"
        }
      ]
    },
    {
      "id": "concept-labyrinthine-navigation",
      "conceptCategory": "interface",
      "title": "迷宫式导航",
      "english": "labyrinthine navigation",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0065",
          "definition": "用户必须辗转多个页面才能找到目标功能。这个词描述路径如何绕远，可用于注销、隐私设置等不同任务。",
          "quote": "Labyrinthine Navigation [43]",
          "location": "PDF 第 12 页",
          "page": 12,
          "annotation": "9LXZGQP2"
        }
      ]
    },
    {
      "id": "concept-time-delayed-account-deletion",
      "conceptCategory": "interface",
      "title": "延迟删除账户",
      "english": "time-delayed account deletion",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0065",
          "definition": "用户已经提交删除账户的请求，系统仍将删除操作推迟到以后。障碍发生在提交请求之后。",
          "quote": "“Time-Delayed Account Deletion covers cases where a Roach Motel",
          "location": "PDF 第 12 页",
          "page": 12,
          "annotation": "WJ7E2XA7"
        }
      ]
    },
    {
      "id": "concept-linguistic-dead-end",
      "conceptCategory": "interface",
      "title": "语言死胡同",
      "english": "linguistic dead-end",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0065",
          "definition": "Hidaka 等提出的类型，指界面的语言处理使用户难以了解或完成操作；Gray 等用未翻译和难懂的外语表达说明其下位类型。",
          "quote": "Linguistic Dead-End [30]",
          "location": "PDF 第 12 页",
          "page": 12,
          "annotation": "XIRMM56U"
        }
      ]
    },
    {
      "id": "concept-social-engineering",
      "conceptCategory": "interface",
      "title": "社会工程式影响",
      "english": "social engineering",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0065",
          "definition": "Gray 等将利用社会或心理线索影响用户选择归为一种高层策略。向用户展示他人正在购买商品，是运用社会认同的一种做法。",
          "quote": "Social Engineering",
          "location": "PDF 第 10 页",
          "page": 10,
          "annotation": "6HT5BSRS"
        }
      ]
    },
    {
      "id": "concept-social-proof",
      "conceptCategory": "cognition",
      "title": "社会认同",
      "english": "social proof",
      "discipline": "心理学",
      "sources": [
        {
          "paper": "S0038",
          "definition": "人会参考他人的行为来决定自己怎么做。文中以显示其他人正在购买的提示说明该机制；提示是否属实决定实例应如何分类。",
          "quote": "Social Proof",
          "location": "第 336 页（PDF 第 9 页）",
          "page": 9,
          "annotation": "UR3XZRLI"
        }
      ],
      "aliases": "社会证明",
      "wikiURL": "https://en.wikipedia.org/wiki/Social_proof"
    },
    {
      "id": "concept-loss-of-autonomy",
      "conceptCategory": "harm",
      "title": "自主性损失",
      "english": "loss of autonomy",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0038",
          "definition": "用户按照自身意愿作决定的能力受到削弱。Santos 等将它作为损害类型，并讨论其与具体界面效果的联系。",
          "quote": "Loss of Autonomy refers to the user’s lack of capacity to have meaningful control over their choices and make free, informed, and",
          "location": "第 335 页（PDF 第 8 页）",
          "page": 8,
          "annotation": "RTVQR7ZT"
        }
      ]
    },
    {
      "id": "concept-loss-of-privacy",
      "conceptCategory": "harm",
      "title": "隐私损失",
      "english": "loss of privacy",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0038",
          "definition": "在 Santos 等整理的文献中，隐私损失包括个人信息被用于用户不愿接受的用途，而用户难以阻止其继续被使用。",
          "quote": "Loss of privacy harm, wherein: ‘users may feel powerless to stop the use of their personal information in ways they do not want’ [PR-10, p. 10].",
          "location": "第 336 页（PDF 第 9 页）",
          "page": 9,
          "annotation": "JLBWKADN"
        }
      ]
    },
    {
      "id": "concept-dimensions-of-harm",
      "conceptCategory": "harm",
      "title": "个体损害与集体损害、物质损害与非物质损害",
      "english": "individual and collective harms; material and non-material harms",
      "discipline": "损害与福利",
      "sources": [
        {
          "paper": "S0038",
          "definition": "第一组按谁受影响区分，第二组按损害的性质区分。这是作者整理文献时交叉使用的两个维度。",
          "quote": "Finally, we noticed that the meso-level harms could be reconducted to two fundamental pairs: material and non-material (or tangible and intangible) harms, and individual and collective harms.",
          "location": "第 334 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "VVXSASVB"
        }
      ]
    },
    {
      "id": "concept-snowballing-method",
      "conceptCategory": "methods",
      "title": "滚雪球检索",
      "english": "snowballing method",
      "discipline": "研究方法",
      "sources": [
        {
          "paper": "S0038",
          "definition": "以已找到的文献为起点，沿参考文献或引用关系追查其他相关研究。Santos 等用这一方法补充初次检索得到的文献。",
          "quote": "snowballing method",
          "location": "第 333 页（PDF 第 6 页）",
          "page": 6,
          "annotation": "66D4VGRB"
        }
      ]
    },
    {
      "id": "concept-loss-of-trust",
      "conceptCategory": "harm",
      "title": "信任损失",
      "english": "loss of trust",
      "discipline": "损害与福利",
      "sources": [
        {
          "paper": "S0038",
          "definition": "Santos 等发现，所分析的文献通常把信任下降作为用户遭遇暗黑模式后产生的影响来讨论，很少将其作为一项独立损害。",
          "quote": "Overall, from the analysed sources it appears that Loss of Trust is not treated as a harm in and of itself, but as an effect of dark patterns,",
          "location": "第 337 页（PDF 第 10 页）",
          "page": 10,
          "annotation": "ALXNIRMC"
        }
      ]
    },
    {
      "id": "concept-consumer-welfare",
      "conceptCategory": "harm",
      "title": "消费者福利",
      "english": "consumer welfare",
      "discipline": "竞争法",
      "sources": [
        {
          "paper": "S0038",
          "definition": "在本文讨论的欧盟竞争法语境中，这个概念关注消费者作为群体从市场中获得的利益，用来衡量市场行为对消费者整体的影响。",
          "quote": "‘consumer welfare’",
          "location": "第 334 页（PDF 第 7 页）",
          "page": 7,
          "annotation": "W28MXXT5"
        }
      ]
    },
    {
      "id": "concept-market-related-impacts-societal-impacts",
      "conceptCategory": "harm",
      "title": "市场损害与社会损害",
      "english": "market-related impacts; societal impacts",
      "discipline": "损害与福利",
      "sources": [
        {
          "paper": "S0038",
          "definition": "在集体损害之下，作者另按影响的领域区分与市场运行相关的后果和更广泛的社会后果。",
          "quote": "In the context of collective harms, we could further distinguish between market-related impacts and societal impacts.",
          "location": "第 335 页（PDF 第 8 页）",
          "page": 8,
          "annotation": "KMTTCKJW"
        }
      ]
    },
    {
      "id": "concept-loss-of-trust-in-markets",
      "conceptCategory": "harm",
      "title": "市场信任损失",
      "english": "loss of trust in markets",
      "discipline": "损害与福利",
      "sources": [
        {
          "paper": "S0038",
          "definition": "用户的信任从对某一经营者的怀疑，扩展为对整个市场的不信任。Santos 等发现，不少文献提到了这一后果，较少说明它的具体含义。",
          "quote": "Loss of Trust in (digital) markets is a relatively commonly referred",
          "location": "第 344 页（PDF 第 17 页）",
          "page": 17,
          "annotation": "23MEINU8"
        }
      ]
    },
    {
      "id": "concept-decisional-privacy",
      "conceptCategory": "privacy",
      "title": "决定隐私",
      "english": "decisional privacy",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0038",
          "definition": "决定隐私保护个人形成判断并自主作出决定的空间。Santos 等转述的观点认为，即使个人信息没有泄露，操纵决定的过程仍可能干预这种隐私。",
          "quote": "so-called ‘decisional privacy’, comparable to autonomy",
          "location": "第 336 页（PDF 第 9 页）",
          "page": 9,
          "annotation": "RSRRAWHC"
        }
      ]
    },
    {
      "id": "concept-continuity-renewal-contracts",
      "conceptCategory": "law",
      "title": "连续服务合同与自动更新合同",
      "english": "continuity contracts; automatic renewal contracts",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "C010",
          "definition": "王懋祺按续期机制区分：前者在初始期限后延续，用户可以依约提前通知解除；后者自动延长合同期限。相同的“自动续期”标签可能对应不同订阅结构。",
          "quote": "根据其续期逻辑的不同",
          "location": "第 68 页（PDF 第 1 页）",
          "page": 1,
          "annotation": "CBCYIAGE"
        }
      ]
    },
    {
      "id": "concept-free-trial-offers",
      "conceptCategory": "law",
      "title": "免费试用转换合同",
      "english": "free trial offers",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "C010",
          "definition": "用户先免费试用，试用期满后未作取消等表示，服务随即转入付费。作者另行讨论应如何认定用户对付费的同意。",
          "quote": "即用户于初始期限内免费试用平台提供的服务",
          "location": "第 69 页（PDF 第 2 页）",
          "page": 2,
          "annotation": "ZPBWRZFA"
        }
      ]
    },
    {
      "id": "concept-cooling-off-period",
      "conceptCategory": "law",
      "title": "消费者冷静期",
      "english": "cooling-off period",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "C010",
          "definition": "赋予消费者在缔约后特定期间内重新决定是否维持合同的权利。作者讨论将其应用于自动续期的理由。",
          "quote": "冷静期本质是赋予消费者在缔约后特定期间内决定合同是否存续的权利",
          "location": "第 76 页（PDF 第 9 页）",
          "page": 9,
          "annotation": "NSL8DWHY"
        }
      ],
      "wikiURL": "https://en.wikipedia.org/wiki/Cooling-off_period_(consumer_rights)"
    },
    {
      "id": "concept-automatic-service-termination",
      "conceptCategory": "law",
      "title": "自动终止服务",
      "english": "automatic termination services",
      "discipline": "消费者法",
      "sources": [
        {
          "paper": "C010",
          "definition": "在长期未使用等条件下，平台主动核实用户是否仍需要订阅，并可停止收费。本文以商业实践为例，进而提出制度建议。",
          "quote": "商业实践中逐渐形成了 “自动终止服务”的保护模式",
          "location": "第 84 页（PDF 第 17 页）",
          "page": 17,
          "annotation": "WGCLM86L"
        }
      ]
    },
    {
      "id": "concept-consent-management-platform-cmp",
      "conceptCategory": "privacy",
      "title": "同意管理平台",
      "english": "consent management platform (CMP)",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0696",
          "definition": "为网站提供收集、传递或管理用户同意选择的工具。Nouwens 等研究的是网站实际配置并展示给用户的界面。",
          "quote": "Consent management platforms (CMPs) have gained traction",
          "location": "PDF 第 1 页",
          "page": 1,
          "annotation": "YE42L4PZ"
        }
      ]
    },
    {
      "id": "concept-barrier-banner",
      "conceptCategory": "privacy",
      "title": "阻断式弹窗与横幅",
      "english": "barrier; banner",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0696",
          "definition": "作者区分两种呈现形式：前者盖住网页、要求用户先作回应；后者沿页面边缘展开，允许用户继续浏览。两者都可用于征求同意。",
          "quote": "a barrier in the middle of the screen which prevents the user from interacting with the website until a response is recorded",
          "location": "PDF 第 8 页",
          "page": 8,
          "annotation": "UMS84YIF"
        }
      ]
    },
    {
      "id": "concept-level-of-granularity",
      "conceptCategory": "privacy",
      "title": "同意选项的细分程度",
      "english": "level of granularity",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0696",
          "definition": "在同意管理研究中，指用户能否分别就数据处理目的或服务商作选择，或者只能一次性接受全部安排。",
          "quote": "Level of granularity on the first page",
          "location": "PDF 第 9 页",
          "page": 9,
          "annotation": "LRW48VDR"
        }
      ]
    },
    {
      "id": "concept-implicit-consent",
      "conceptCategory": "privacy",
      "title": "推定同意",
      "english": "implicit consent",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0696",
          "definition": "界面把继续浏览、滚动或关闭横幅等行为当成同意。本文将这些操作与用户主动点击同意分别统计。",
          "quote": "We found that implicit consent is common among these sites",
          "location": "PDF 第 5 页",
          "page": 5,
          "annotation": "2APUSLB5"
        }
      ]
    },
    {
      "id": "concept-consent",
      "conceptCategory": "privacy",
      "title": "数据处理同意",
      "english": "consent",
      "discipline": "数据保护与隐私",
      "sources": [
        {
          "paper": "S0696",
          "definition": "本文转述 GDPR 的同意定义：用户能自由、具体、知情且明确地表达同意。文中的界面研究据此检查用户有无实际表达选择的机会。",
          "quote": "The GDPR defines consent as “any freely given, specific, informed and unambiguous indication of the data subject’s wishes",
          "location": "PDF 第 2 页",
          "page": 2,
          "annotation": "77S39NEE"
        }
      ]
    },
    {
      "id": "concept-cookie-walls",
      "conceptCategory": "privacy",
      "title": "Cookie墙",
      "english": "cookie walls",
      "discipline": "人机交互",
      "sources": [
        {
          "paper": "S0696",
          "definition": "网站把接受 Cookie 或同意相关数据处理设为访问服务的条件。用户拒绝后便无法进入网站。",
          "quote": "cookie walls’, whereby consent is a prerequisite to accessing a website",
          "location": "PDF 第 2 页",
          "page": 2,
          "annotation": "6DQXF3MZ"
        }
      ]
    },
    {
      "id": "concept-agency",
      "conceptCategory": "autonomy",
      "title": "能动性",
      "english": "agency",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0870",
          "definition": "Ahuja 与 Kumar 从用户作决定的能力理解能动性，考察必要信息、判断和思考条件是否充分。",
          "quote": "the conceptualization of agency concerns an individual’s capacity to choose and decide",
          "location": "PDF 第 13 页",
          "page": 13,
          "annotation": "BMLJ3W7K"
        }
      ]
    },
    {
      "id": "concept-freedom-of-choice",
      "conceptCategory": "autonomy",
      "title": "选择自由",
      "english": "freedom of choice",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0870",
          "definition": "在这一框架中，考察用户实际上能选哪些选项、能否作出选择。界面在形式上列出一个选项，并不能说明用户实际上有机会选它。",
          "quote": "the conceptualization of freedom of choice concerns the pragmatic availability of options in a choice environment",
          "location": "PDF 第 14 页",
          "page": 14,
          "annotation": "3JXCE92F"
        }
      ]
    },
    {
      "id": "concept-control",
      "conceptCategory": "autonomy",
      "title": "控制",
      "english": "control",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0870",
          "definition": "用户有机会亲自决定与自己有关的事项，包括决定系统是否执行某项操作。它能解释未经用户决定、系统就代为行动的情形。",
          "quote": "refers to an individual having the opportunity to decide on matters relevant to them, instead of having a",
          "location": "PDF 第 15 页",
          "page": 15,
          "annotation": "2X9S2JFY"
        }
      ]
    },
    {
      "id": "concept-independence",
      "conceptCategory": "autonomy",
      "title": "独立性",
      "english": "independence",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0870",
          "definition": "考察决定是否依赖他人或系统。作者讨论设计如何让用户逐渐依赖系统作选择，以及这种依赖对自主性的影响。",
          "quote": "The notion of independence is concerned with non-reliance",
          "location": "PDF 第 15 页",
          "page": 15,
          "annotation": "9WSVRDJS"
        }
      ]
    },
    {
      "id": "concept-insufficient-deliberation",
      "conceptCategory": "autonomy",
      "title": "思考不足",
      "english": "insufficient deliberation",
      "discipline": "技术伦理",
      "sources": [
        {
          "paper": "S0870",
          "definition": "界面压缩用户在决定前进行考虑的机会，可能削弱自主选择；在这一框架中属于能动性问题。",
          "quote": "3. Insufficient deliberation: This consideration consists of dark patterns which attempt to undermine the",
          "location": "PDF 第 14 页",
          "page": 14,
          "annotation": "65BG7G3V"
        }
      ]
    }
  ];

  for (const {sources, ...concept} of concepts) {
    const blocks = sources.map(s => {
      const p = papers[s.paper];
      return [
        '【文献】' + p.title, '【作者】' + p.author + '（' + p.year + '）',
        '【释义】' + s.definition, '【划线】' + s.quote, '【页码】' + s.location,
        '【DOI】' + p.doi, '【批注】atlas-annotation://open-pdf/library/items/' + p.attachment + '?page=' + s.page + '&annotation=' + s.annotation
      ].join('\n');
    });
    window.ATLAS_KNOWLEDGE_DEFAULTS.push({
      ...concept, kind:'note', status:'研究笔记', region:'通用', conceptEdition:1, conceptMetaVersion:1,
      tags:['概念', concept.discipline], body:blocks.join('\n\n')
    });
  }
})();

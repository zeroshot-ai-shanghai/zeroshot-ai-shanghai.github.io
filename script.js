const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const langButtons = document.querySelectorAll("[data-lang-switch]");

const syncHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 18);
};

syncHeader();
window.addEventListener("scroll", syncHeader, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-label", isOpen ? "关闭导航" : "打开导航");
});

nav.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-label", "打开导航");
  }
});

const commonCopy = {
  zh: {
    nav: ["主页", "平台", "产品", "场景", "方法"],
    demo: "预约演示",
    footerPages: [
      "主页",
      "AI for EDA",
      "LogicPilot",
      "设计场景",
      "方法体系",
      "AnalogMind",
      "Signoff Lens",
      "PPA Copilot",
      "验证回归",
    ],
    footerAbout:
      "LuxEDA 专注于 AI for EDA，以大模型、知识工程和设计自动化技术为核心， 为芯片研发团队提供约束理解、PPA 优化、验证分析和签核辅助能力， 帮助复杂芯片设计流程更快收敛、更可解释、更易协同。",
    contact: [
      "上海总部：上海市浦东新区张江高科技园区",
      "研发中心：北京 · 深圳 · Santa Clara, CA",
      "商务合作：bd@luxeda.example",
      "加入 LuxEDA：hr@luxeda.example",
    ],
    copyright: "Copyright © 2026 LuxEDA Inc. All rights reserved.",
  },
  en: {
    nav: ["Home", "Platform", "Products", "Scenarios", "Method"],
    demo: "Book a Demo",
    footerPages: [
      "Home",
      "AI for EDA",
      "LogicPilot",
      "Design Scenarios",
      "Method",
      "AnalogMind",
      "Signoff Lens",
      "PPA Copilot",
      "Regression Analysis",
    ],
    footerAbout:
      "LuxEDA focuses on AI for EDA, combining large models, knowledge engineering, and design automation to help chip teams improve constraint understanding, PPA optimization, verification analysis, and signoff review.",
    contact: [
      "Shanghai HQ: Zhangjiang Hi-Tech Park, Pudong, Shanghai",
      "R&D Centers: Beijing · Shenzhen · Santa Clara, CA",
      "Business: bd@luxeda.example",
      "Careers: hr@luxeda.example",
    ],
    copyright: "Copyright © 2026 LuxEDA Inc. All rights reserved.",
  },
};

const pageCopy = {
  "/": {
    zh: {
      title: "LuxEDA | AI for EDA",
      hero: [
        "AI FOR EDA",
        "让芯片设计流程进入智能协同的新阶段。",
        "LuxEDA 将大模型推理、约束理解、版图优化和验证闭环融入 EDA 工作流， 为数字芯片、模拟电路和先进封装团队提供更快、更稳、更可解释的设计效率。",
      ],
      heroButtons: ["探索平台", "查看平台"],
      figcaption: ["AI Constraint Engine", "Design Space Intelligence"],
      metrics: [
        ["8.7x", "PPA 探索效率提升"],
        ["37%", "时序收敛迭代减少"],
        ["99.95%", "流程可追溯执行"],
        ["40%", "人工约束检查减少"],
      ],
      platformTitle: ["PLATFORM", "从规格理解到签核验证，一套 AI 原生的 EDA 协同平台。"],
      platformCards: [
        ["Spec-to-Constraint", "从设计规格、接口协议和历史项目中提取约束建议，降低早期遗漏带来的返工风险。"],
        ["PPA Copilot", "围绕性能、功耗和面积目标生成可解释的优化路径，让设计空间探索更有方向。"],
        ["Verification Loop", "自动归因仿真失败、覆盖率缺口和回归波动，把验证问题快速转化为下一步行动。"],
      ],
      productsTitle: ["PRODUCTS", "为芯片研发团队准备的三类智能工作台。"],
      productCards: [
        ["DIGITAL DESIGN", "LogicPilot", "面向 RTL、约束、综合和时序分析的 AI 助手，保留每一次建议的依据。", "了解详情"],
        ["ANALOG DESIGN", "AnalogMind", "辅助拓扑搜索、参数扫描和版图约束管理，让模拟设计经验可复用、可沉淀。", "预约试用"],
        ["SIGNOFF & QA", "Signoff Lens", "聚合 DRC、LVS、STA 和回归数据，提前暴露风险并生成审查摘要。", "查看方案"],
      ],
      solutionsTitle: ["SCENARIOS", "把 AI 放进工程师熟悉的 EDA 节奏，而不是另起一套流程。"],
      solutions: [
        "RTL 与约束协同审查，自动发现规格偏差、时钟域风险和命名不一致。",
        "物理实现调优，结合历史项目与工具日志建议下一轮 PPA 搜索方向。",
        "验证回归分析，把海量失败日志整理成根因线索、优先级和负责人视图。",
      ],
      insight: [
        "METHOD",
        "高级的 EDA AI，不只是会回答问题，而是能理解设计意图。",
        "我们把领域知识、工具链日志、设计约束和企业私有数据放在同一套可信推理框架中， 让 AI 的每一步建议都能被解释、被复核、被纳入真实项目流程。",
      ],
      contact: ["CONTACT", "准备让你的 EDA 流程拥有 AI 原生能力了吗？", "联系解决方案团队"],
    },
    en: {
      title: "LuxEDA | AI for EDA",
      hero: [
        "AI FOR EDA",
        "Bring intelligent collaboration into the chip design flow.",
        "LuxEDA embeds large-model reasoning, constraint understanding, layout optimization, and verification feedback into EDA workflows for faster, steadier, and more explainable chip design.",
      ],
      heroButtons: ["Explore Platform", "View Platform"],
      figcaption: ["AI Constraint Engine", "Design Space Intelligence"],
      metrics: [
        ["8.7x", "PPA exploration efficiency"],
        ["37%", "Fewer timing-closure iterations"],
        ["99.95%", "Traceable workflow execution"],
        ["40%", "Less manual constraint review"],
      ],
      platformTitle: ["PLATFORM", "An AI-native EDA platform from specification understanding to signoff verification."],
      platformCards: [
        ["Spec-to-Constraint", "Extract constraint suggestions from specs, interface protocols, and historical projects to reduce early-stage rework."],
        ["PPA Copilot", "Generate explainable optimization paths around performance, power, and area targets."],
        ["Verification Loop", "Attribute simulation failures, coverage gaps, and regression drift into actionable next steps."],
      ],
      productsTitle: ["PRODUCTS", "Three intelligent workbenches for chip R&D teams."],
      productCards: [
        ["DIGITAL DESIGN", "LogicPilot", "An AI assistant for RTL, constraints, synthesis, and timing analysis with traceable reasoning.", "Learn More"],
        ["ANALOG DESIGN", "AnalogMind", "Support topology exploration, parameter sweeps, and layout constraint management.", "Book Trial"],
        ["SIGNOFF & QA", "Signoff Lens", "Unify DRC, LVS, STA, and regression data to surface risks and generate review summaries.", "View Solution"],
      ],
      solutionsTitle: ["SCENARIOS", "Put AI inside the EDA rhythm engineers already know."],
      solutions: [
        "Review RTL and constraints to find spec gaps, clock-domain risks, and naming inconsistencies.",
        "Guide physical implementation tuning with historical projects and tool logs.",
        "Turn large-scale regression failures into root-cause signals, priorities, and owner views.",
      ],
      insight: [
        "METHOD",
        "Advanced EDA AI does more than answer questions. It understands design intent.",
        "We combine domain knowledge, toolchain logs, design constraints, and private enterprise data in a trusted reasoning framework so every AI suggestion can be explained, reviewed, and adopted.",
      ],
      contact: ["CONTACT", "Ready to make your EDA flow AI-native?", "Contact Solution Team"],
    },
  },
  "/platform.html": {
    zh: {
      title: "平台 | LuxEDA",
      hero: ["PLATFORM", "AI 原生的 EDA 协同平台。", "从规格理解、约束生成、PPA 探索到验证回归，LuxEDA 将 AI 能力嵌入芯片设计主流程。"],
      cards: [
        ["知识底座", "连接规格文档、历史项目、工具日志和专家规则，让模型理解企业自己的设计语境。"],
        ["流程编排", "把综合、布局布线、STA、仿真和回归任务组织为可追踪、可复核的智能工作流。"],
        ["解释闭环", "每一次建议都保留依据、版本和结果反馈，让 AI 不只是生成答案，而是参与工程闭环。"],
      ],
    },
    en: {
      title: "Platform | LuxEDA",
      hero: ["PLATFORM", "An AI-native EDA collaboration platform.", "From specification understanding and constraint generation to PPA exploration and verification regression, LuxEDA embeds AI into the core chip design flow."],
      cards: [
        ["Knowledge Foundation", "Connect specs, historical projects, tool logs, and expert rules so models understand your design context."],
        ["Flow Orchestration", "Organize synthesis, place and route, STA, simulation, and regression into traceable intelligent workflows."],
        ["Explainable Loop", "Keep evidence, versions, and result feedback for every suggestion so AI participates in the engineering loop."],
      ],
    },
  },
  "/products.html": {
    zh: {
      title: "产品 | LuxEDA",
      hero: ["PRODUCTS", "面向设计、验证与签核的智能工作台。", "三类产品覆盖数字设计、模拟设计和签核审查，让 AI 成为工程师身边稳定的协作者。"],
      cards: [
        ["LogicPilot", "辅助 RTL 审查、约束生成、综合结果分析和时序收敛建议。"],
        ["AnalogMind", "支持拓扑探索、参数扫描、版图约束管理和经验复用。"],
        ["Signoff Lens", "聚合 DRC、LVS、STA、仿真回归和审查摘要，提前暴露项目风险。"],
      ],
    },
    en: {
      title: "Products | LuxEDA",
      hero: ["PRODUCTS", "Intelligent workbenches for design, verification, and signoff.", "Three product lines cover digital design, analog design, and signoff review, making AI a steady collaborator for engineers."],
      cards: [
        ["LogicPilot", "Assist RTL review, constraint generation, synthesis analysis, and timing-closure recommendations."],
        ["AnalogMind", "Support topology exploration, parameter sweeps, layout constraint management, and experience reuse."],
        ["Signoff Lens", "Unify DRC, LVS, STA, simulation regression, and review summaries to expose project risks early."],
      ],
    },
  },
  "/solutions.html": {
    zh: {
      title: "场景 | LuxEDA",
      hero: ["SCENARIOS", "让 AI 进入真实芯片项目的关键节点。", "从前端到后端，从设计到验证，LuxEDA 适配工程团队已经熟悉的工具链和协作方式。"],
      cards: [
        ["约束审查", "自动发现时钟域、接口协议、命名规范和规格描述之间的不一致。"],
        ["PPA 搜索", "结合历史实验和工具日志推荐下一轮优化方向，减少盲目试错。"],
        ["验证回归", "从失败日志、覆盖率和版本差异中整理根因线索与优先级。"],
      ],
    },
    en: {
      title: "Scenarios | LuxEDA",
      hero: ["SCENARIOS", "Bring AI into key moments of real chip projects.", "From front end to back end, from design to verification, LuxEDA fits the toolchains and collaboration patterns engineering teams already use."],
      cards: [
        ["Constraint Review", "Find inconsistencies across clock domains, interface protocols, naming rules, and specifications."],
        ["PPA Search", "Recommend the next optimization direction using historical experiments and tool logs."],
        ["Regression Analysis", "Organize root-cause signals and priorities from failure logs, coverage, and version differences."],
      ],
    },
  },
  "/method.html": {
    zh: {
      title: "方法 | LuxEDA",
      hero: ["METHOD", "可解释、可追踪、可落地的 EDA AI。", "我们把领域模型、检索增强、流程编排和工程反馈放在一起，让 AI 建议经得起复核。"],
      cards: [
        ["领域语义", "让模型理解约束、时序、版图和验证上下文，而不是停留在普通文本问答。"],
        ["私有知识", "在企业边界内连接设计资产和项目经验，保持数据安全与团队知识沉淀。"],
        ["结果反馈", "把每轮工具结果反向写入智能体上下文，让下一次建议更贴近真实工程目标。"],
      ],
    },
    en: {
      title: "Method | LuxEDA",
      hero: ["METHOD", "Explainable, traceable, deployable EDA AI.", "We combine domain models, retrieval augmentation, workflow orchestration, and engineering feedback so AI suggestions can stand up to review."],
      cards: [
        ["Domain Semantics", "Let models understand constraints, timing, layout, and verification context beyond generic text Q&A."],
        ["Private Knowledge", "Connect design assets and project experience within enterprise boundaries while protecting data and know-how."],
        ["Result Feedback", "Feed every tool result back into agent context so the next suggestion better matches engineering goals."],
      ],
    },
  },
};

const normalizedPath = () => {
  const path = window.location.pathname.replace(/\\/g, "/");
  if (path.endsWith("/") || path.endsWith("/index.html")) return "/";
  return `/${path.split("/").pop()}`;
};

const setText = (selector, text) => {
  const element = document.querySelector(selector);
  if (element) element.textContent = text;
};

const setTexts = (selector, values) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    if (values[index] !== undefined) element.textContent = values[index];
  });
};

const applyCommonCopy = (lang) => {
  const copy = commonCopy[lang];
  setTexts(".main-nav a", copy.nav);
  setText(".header-action", copy.demo);
  setTexts(".footer-pages a", copy.footerPages);
  setText(".footer-about p", copy.footerAbout);
  setTexts(".footer-contact p", copy.contact);
  setText(".footer-bottom span", copy.copyright);
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
};

const applyIndexCopy = (copy) => {
  document.title = copy.title;
  setText(".hero .eyebrow", copy.hero[0]);
  setText(".hero h1", copy.hero[1]);
  setText(".hero-lede", copy.hero[2]);
  setTexts(".hero-actions .button", copy.heroButtons);
  setTexts(".hero-visual figcaption span", copy.figcaption);

  document.querySelectorAll(".metrics div").forEach((item, index) => {
    const metric = copy.metrics[index];
    if (!metric) return;
    item.querySelector("strong").textContent = metric[0];
    item.querySelector("span").textContent = metric[1];
  });

  setText("#platform .section-heading .eyebrow", copy.platformTitle[0]);
  setText("#platform .section-heading h2", copy.platformTitle[1]);
  document.querySelectorAll("#platform .interactive-tile").forEach((card, index) => {
    const item = copy.platformCards[index];
    if (!item) return;
    card.querySelector("h3").textContent = item[0];
    card.querySelector("p").textContent = item[1];
  });

  setText("#products .section-heading .eyebrow", copy.productsTitle[0]);
  setText("#products .section-heading h2", copy.productsTitle[1]);
  document.querySelectorAll("#products .product-card").forEach((card, index) => {
    const item = copy.productCards[index];
    if (!item) return;
    card.querySelector("p").textContent = item[0];
    card.querySelector("h3").textContent = item[1];
    card.querySelector("span").textContent = item[2];
    card.querySelector("a").textContent = item[3];
  });

  setText("#solutions .section-heading .eyebrow", copy.solutionsTitle[0]);
  setText("#solutions .section-heading h2", copy.solutionsTitle[1]);
  setTexts("#solutions .solution-list p", copy.solutions);

  setText("#insight .eyebrow", copy.insight[0]);
  setText("#insight h2", copy.insight[1]);
  setText("#insight p:last-child", copy.insight[2]);

  setText("#contact .eyebrow", copy.contact[0]);
  setText("#contact h2", copy.contact[1]);
  setText("#contact .button", copy.contact[2]);
};

const applySubpageCopy = (copy) => {
  document.title = copy.title;
  setText(".sub-hero .eyebrow", copy.hero[0]);
  setText(".sub-hero h1", copy.hero[1]);
  setText(".sub-hero p:last-child", copy.hero[2]);
  document.querySelectorAll(".sub-grid .interactive-tile").forEach((card, index) => {
    const item = copy.cards[index];
    if (!item) return;
    card.querySelector("h2").textContent = item[0];
    card.querySelector("p").textContent = item[1];
  });
};

const applyLanguage = (lang) => {
  const safeLang = lang === "en" ? "en" : "zh";
  const page = pageCopy[normalizedPath()] || pageCopy["/"];
  applyCommonCopy(safeLang);

  if (normalizedPath() === "/") {
    applyIndexCopy(page[safeLang]);
  } else {
    applySubpageCopy(page[safeLang]);
  }

  langButtons.forEach((button) => {
    const isActive = button.dataset.langSwitch === safeLang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  localStorage.setItem("luxeda-language", safeLang);
};

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.langSwitch);
  });
});

applyLanguage(localStorage.getItem("luxeda-language") || "zh");

(() => {
  const i18n = {
    zh: {
      "nav.film": "产品视频",
      "nav.cap": "制造端能力",
      "nav.res": "研究与开源",
      "nav.contact": "联系我们",
      "hero.eyebrow": "专注晶圆制造端 · COMPUTATIONAL LITHOGRAPHY",
      "hero.title": "面向制造端计算光刻的<br />自主智能体",
      "hero.subtitle":
        "ZeroShot Agent 原生操作 Calibre 与 SVRF 规则体系，面向晶圆代工与掩模制造端，自主完成 OPC Recipe 迭代、MRC 检查与全区域 EPE 收敛。",
      "hero.ctaPlay": "观看演示视频 (01:14)",
      "hero.ctaRes": "查看 VPEvolve 与 EnMem",
      "video.playHint": "点击播放 ZeroShot Agent 官方演示 (1080p)",
      "stat.svrf": "SVRF 专项后训练模型",
      "stat.calibre": "原生调度 OPC / SRAF / MRC",
      "stat.points": "全区域固定测点协同优化",
      "stat.epe": "实测关键边 |EPE| 减半以上",
      "cap.eyebrow": "MANUFACTURING-FIRST",
      "cap.title": "专注晶圆制造端，跑通真实光刻闭环",
      "cap.desc":
        "不做泛泛的设计辅助，直接扎根掩模合成与计算光刻产线——支持私有化部署，数据与工艺模型不出厂。",
      "cap.c1.t": "原生操作 Calibre，自动排错重跑",
      "cap.c1.d":
        "基于 SVRF 专项后训练模型直接编写并调优 OPC Recipe，自动执行 MRC 检查与光刻仿真；遇到作业失败（如 LTH10）自动改脚本并重跑直至完成。",
      "cap.c2.t": "441,622 测点全局权衡收敛",
      "cap.c2.d":
        "实测将目标边 |EPE| 从 18.05 nm 降至 7.74 nm，同时扫描整片区域捕捉相邻边副作用，主动发起成对边协同优化，守住量产工艺窗口。",
      "cap.c3.t": "工程记忆沉淀，越用越准",
      "cap.c3.d":
        "记住每一轮改动在哪里有效、在哪里失效，把产线调参经验转化为下一层、下一节点更好的第一步策略，持续缩短收敛周期。",
      "res.eyebrow": "RESEARCH & OPEN RELEASES",
      "res.title": "核心研究与开源模型",
      "res.desc":
        "围绕制造端计算光刻的自主迭代与物理直觉建模，我们公开发布了 VPEvolve 方法基准与 EnMem 开源权重。",
      "res.vp.d":
        "面向计算光刻的自主 OPC Recipe 演化框架。结合全局参数修复、局部图形微调与商业光刻工具实测闭环，将分散的个人经验沉淀为可复用的工艺技能库。",
      "res.vp.btn": "项目主页 & 实测回放 ↗",
      "res.em.d":
        "编译式物理 OPC 直觉与工程记忆模型。基于 15,274 条真实光刻试错轨迹持续训练，在零泄露的未见高密度版图（very_dense OOD）上实现 82.43% Top-1 命中率与 0.814 Regret。",
      "res.em.btn": "Hugging Face 模型权重 ↗",
      "contact.eyebrow": "CONTACT",
      "contact.title": "你定目标，ZeroShot Agent 自主迭代。",
      "contact.desc":
        "欢迎晶圆代工厂（Foundry）、掩模厂（Mask Shop）与计算光刻 / OPC 团队预约技术演示与私有化评估。",
      "contact.emailBtn": "联系我们 · contact@zeroshot-ai.com",
    },
    en: {
      "nav.film": "Film",
      "nav.cap": "Capabilities",
      "nav.res": "Research",
      "nav.contact": "Contact",
      "hero.eyebrow": "MANUFACTURING-FIRST · COMPUTATIONAL LITHOGRAPHY",
      "hero.title": "Agentic AI for<br />Computational Lithography",
      "hero.subtitle":
        "ZeroShot Agent natively operates Calibre and SVRF rule decks for wafer fabs and mask shops—autonomously iterating OPC recipes, verifying MRC rules, and converging full-region EPE.",
      "hero.ctaPlay": "Watch Film (01:14)",
      "hero.ctaRes": "Explore VPEvolve & EnMem",
      "video.playHint": "Play ZeroShot Agent Official Film (1080p)",
      "stat.svrf": "SVRF Post-Trained Model",
      "stat.calibre": "Native OPC / SRAF / MRC Execution",
      "stat.points": "Fixed Measurement Points Audited",
      "stat.epe": "Measured Edge |EPE| Cut by >50%",
      "cap.eyebrow": "MANUFACTURING-FIRST",
      "cap.title": "Built for Wafer Manufacturing & Real Lithography Loops",
      "cap.desc":
        "Focused squarely on mask synthesis and computational lithography—on-premise deployment ready so PDKs, models, and recipes stay inside your fab.",
      "cap.c1.t": "Native Calibre Execution & Auto-Recovery",
      "cap.c1.d":
        "Authors and tunes SVRF OPC recipes directly, runs MRC checks and lithography simulation, and automatically diagnoses failed jobs (e.g. LTH10) until Run complete.",
      "cap.c2.t": "441,622-Point Global EPE Trade-Offs",
      "cap.c2.d":
        "Cuts target edge |EPE| from 18.05 nm to 7.74 nm while auditing 441,622 fixed points to catch neighboring regressions and co-optimize paired edges.",
      "cap.c3.t": "Engineering Memory & Self-Evolution",
      "cap.c3.d":
        "Remembers which recipe edits worked and where they regressed, turning fab runs into sharper initial strategies for the next metal layer or node.",
      "res.eyebrow": "RESEARCH & OPEN RELEASES",
      "res.title": "Core Research & Open Weights",
      "res.desc":
        "Explore our published benchmark for autonomous OPC recipe evolution and our open-weight physical intuition model on Hugging Face.",
      "res.vp.d":
        "Autonomous OPC recipe evolution framework combining global parameter repair, local pattern edits, and commercial lithography evaluation into a reusable skill bank.",
      "res.vp.btn": "Project Page & Replay ↗",
      "res.em.d":
        "Compiled physical OPC intuition encoder trained on 15,274 measured lithography trials—reaching 82.43% unseen Top-1 hit rate and 0.814 regret on zero-leakage very_dense OOD layouts.",
      "res.em.btn": "Hugging Face Weights ↗",
      "contact.eyebrow": "CONTACT",
      "contact.title": "You Set the Target. ZeroShot Agent Iterates.",
      "contact.desc":
        "Partner with ZeroShot AI for technical demos and on-premise evaluations with Foundry, Mask Shop, and OPC engineering teams.",
      "contact.emailBtn": "Contact · contact@zeroshot-ai.com",
    },
  };

  let currentLang = localStorage.getItem("zeroshot_lang") === "en" ? "en" : "zh";
  const langBtns = document.querySelectorAll("[data-lang-btn]");

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("zeroshot_lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict && dict[key]) el.innerHTML = dict[key];
    });
    langBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
    });
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang-btn")));
  });

  const navToggle = document.querySelector("[data-nav-toggle]");
  const mainNav = document.querySelector("[data-nav]");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => mainNav.classList.toggle("is-open"));
    mainNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mainNav.classList.remove("is-open"));
    });
  }

  const video = document.getElementById("hero-video");
  const overlay = document.querySelector("[data-video-overlay]");
  const playHeroBtn = document.querySelector("[data-play-hero]");

  function playFilm() {
    if (!video) return;
    video.scrollIntoView({ behavior: "smooth", block: "center" });
    if (overlay) overlay.classList.add("is-hidden");
    video.play().catch(() => {});
  }

  if (overlay && video) {
    overlay.addEventListener("click", playFilm);
    video.addEventListener("play", () => overlay.classList.add("is-hidden"));
    video.addEventListener("ended", () => overlay.classList.remove("is-hidden"));
  }
  if (playHeroBtn) playHeroBtn.addEventListener("click", playFilm);

  applyLanguage(currentLang);
})();

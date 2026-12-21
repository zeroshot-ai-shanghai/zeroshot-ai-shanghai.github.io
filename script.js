(() => {
  const i18n = {
    zh: {
      "nav.film": "产品视频",
      "nav.mfg": "制造端专注",
      "nav.cap": "核心能力",
      "nav.loop": "自主闭环",
      "nav.evo": "工程记忆",
      "nav.contact": "预约交流",
      "hero.eyebrow": "专注晶圆制造端 · COMPUTATIONAL LITHOGRAPHY",
      "hero.title": "面向制造端计算光刻的<br />自主智能体",
      "hero.subtitle":
        "ZeroShot Agent 深入晶圆制造与掩模合成核心环节——基于 SVRF 专项后训练模型，原生驱动 Calibre 完成 OPC Recipe 编写、MRC 掩模规则检查、异常自愈与全区域 EPE 协同收敛。",
      "hero.ctaPlay": "观看完整演示视频 (01:14)",
      "hero.ctaLoop": "查看制造端闭环",
      "video.chromeSub": "Agentic AI for Computational Lithography",
      "video.playHint": "点击播放 ZeroShot Agent 官方演示",
      "stat.svrf": "SVRF 专项后训练智能体模型",
      "stat.calibre": "原生调度 OPC / SRAF / MRC / OPCV",
      "stat.points": "全区域固定测点全局监控",
      "stat.epe": "实测关键边 |EPE| 偏差减半以上",
      "mfg.eyebrow": "WHY MANUFACTURING-SIDE",
      "mfg.title": "深耕晶圆制造端，直面真实物理光刻边界",
      "mfg.desc":
        "不同于芯片前端设计工具，制造端计算光刻直接决定晶圆上的真实成像精度与良率窗口。从目标版图到可制造掩模图形，每一步都受光学衍射、刻蚀效应与掩模制造规则（MRC）的严格制约。",
      "mfg.c1.title": "目标版图 ≠ 掩模图形",
      "mfg.c1.desc":
        "在先进工艺节点下，为补偿光学邻近效应，掩模上的图形与目标硅片轮廓截然不同。ZeroShot Agent 理解光刻成像机理，在严格遵守 MRC 规则前提下自主调整分段、拐角补偿与 SRAF 辅助图形。",
      "mfg.c2.title": "为量产工艺窗口与良率而生",
      "mfg.c2.desc":
        "面向 Foundry、Mask Shop 与 OPC 工艺团队的真实产线环境，围绕 EPE 边沿放置误差、PV Band 工艺窗口与全芯片热点收敛持续迭代，而非停留在单点仿真演示。",
      "mfg.p1.t": "无缝融入现有产线流程",
      "mfg.p1.d": "直接读写标准 SVRF / OPC Recipe 与光学模型配置，不改变工厂既有的签核工具链与验证基准。",
      "mfg.p2.t": "数据与工艺模型不出厂",
      "mfg.p2.d": "面向制造端高保密要求设计，支持本地化 / 产线内网私有部署，全面保护 PDK、光刻模型与 Recipe 资产。",
      "mfg.p3.t": "你定目标，Agent 跑通迭代",
      "mfg.p3.d": "工程师专注定义工艺指标与边界约束，把耗时数周的 Recipe 调参、报错排查与多轮回归交给 ZeroShot Agent 自主推进。",
      "cap.eyebrow": "CORE CAPABILITIES",
      "cap.title": "ZeroShot Agent 四大核心能力",
      "cap.desc":
        "围绕制造端 OPC 工程师的真实日常，把大模型推理能力沉淀为可执行、可验证、可进化的计算光刻工程闭环。",
      "cap.c1.t": "SVRF 专项后训练模型",
      "cap.c1.d":
        "针对 SVRF 语法、DenseOPC 选项与光刻验证规则进行专项后训练，精准掌控 <code>jog_freeze</code>、<code>max_opc_move</code>、<code>max_iter_movement</code>、<code>SRAF</code> 与 <code>OPCV</code> 配置，既能独立编写也能持续迭代复杂 Recipe。",
      "cap.c2.t": "原生操作 Calibre 作业闭环",
      "cap.c2.d":
        "原生调用 Calibre 执行光刻成像预测、OPC 修正与 MRC 掩模规则检查。遇到作业失败（如 <code>LTH10</code> 配置或脚本报错）时自动解析日志、定位缺陷、改好脚本并重新运行直至 <code>Run complete</code>。",
      "cap.c3.t": "全区域 EPE 协同权衡",
      "cap.c3.d":
        "实测可将目标边 <code>|EPE|</code> 从 <strong>18.05 nm</strong> 降至 <strong>7.74 nm</strong>（偏差缩小超一半）；同时自动扫描周边 <strong>441,622</strong> 个固定测点，识别相邻边副作用（如 B 边由 10.47 nm 升至 14.90 nm），主动发起成对边协同优化。",
      "cap.c4.t": "记住结果，持续更新策略",
      "cap.c4.d":
        "每一次 Recipe 改动与 Calibre 实测结果都会沉淀为结构化工程记忆——记住哪些参数改动有效、又在哪些图形区域失效，让下一轮、下一层的第一步策略更精准。",
      "loop.eyebrow": "AUTONOMOUS MANUFACTURING LOOP",
      "loop.title": "从「作业失败」到「全局收敛」的自主工程闭环",
      "loop.desc": "点击下方任意阶段，查看 ZeroShot Agent 在制造端 OPC 迭代中的真实执行逻辑与关键指标。",
      "loop.s1.t": "编写 OPC Recipe",
      "loop.s1.s": "SVRF 规则与参数初始化",
      "loop.s2.t": "原生运行与异常自愈",
      "loop.s2.s": "Calibre / MRC / LTH10 自动修复",
      "loop.s3.t": "441,622 测点全区诊断",
      "loop.s3.s": "捕捉局部改善与相邻边副作用",
      "loop.s4.t": "成对协同与策略进化",
      "loop.s4.s": "工程记忆驱动下一轮更优起步",
      "evo.eyebrow": "MEMORY & SELF-EVOLUTION",
      "evo.title": "越用越懂你们产线的工艺直觉",
      "evo.desc":
        "在晶圆厂，资深 OPC 工程师最宝贵的资产是跨批次、跨工艺层积累的调参经验。ZeroShot Agent 将每一次成功收敛与局部回退都写入「工程记忆」，并在后续任务中实现自进化。",
      "evo.p1.t": "Engineering Memory · 工程记忆",
      "evo.p1.d": "精确记录「哪一条 SVRF 改动让关键边 EPE 下降、又在哪些对称边引发了偏差反弹」，形成可追溯的工艺知识库。",
      "evo.p2.t": "Self-Evolution · 策略自进化",
      "evo.p2.d": "沉淀下来的经验会直接改变 Agent 面对新任务时的第一步策略，持续缩短新工艺节点与新掩模层的收敛周期。",
      "contact.eyebrow": "WORK WITH ZEROSHOT AI",
      "contact.title": "你定目标，ZeroShot Agent 自主迭代。",
      "contact.desc":
        "欢迎晶圆代工厂（Foundry）、掩模厂（Mask Shop）与计算光刻 / OPC 工程团队联系我们，预约基于真实版图与 Calibre 流程的技术演示与联合评估。",
      "contact.emailBtn": "发送邮件预约演示",
      "contact.note": "Shanghai, China · On-Premise Fab Deployment Ready",
      "footer.sub": "Agentic AI for Computational Lithography",
    },
    en: {
      "nav.film": "Film",
      "nav.mfg": "Manufacturing",
      "nav.cap": "Capabilities",
      "nav.loop": "Closed-Loop",
      "nav.evo": "Self-Evolution",
      "nav.contact": "Contact Us",
      "hero.eyebrow": "MANUFACTURING-FIRST · COMPUTATIONAL LITHOGRAPHY",
      "hero.title": "Agentic AI for<br />Computational Lithography",
      "hero.subtitle":
        "Purpose-built for wafer manufacturing and mask synthesis. Powered by our SVRF-specialized agentic model, ZeroShot Agent natively operates Calibre to author OPC recipes, verify MRC rules, recover from failed runs, and converge EPE across full regions.",
      "hero.ctaPlay": "Watch the Film (01:14)",
      "hero.ctaLoop": "Explore the Loop",
      "video.chromeSub": "Agentic AI for Computational Lithography",
      "video.playHint": "Play the ZeroShot Agent Official Film",
      "stat.svrf": "SVRF Post-Trained Agentic Model",
      "stat.calibre": "Native OPC / SRAF / MRC / OPCV Execution",
      "stat.points": "Fixed Measurement Points Tracked",
      "stat.epe": "Measured Edge |EPE| Cut by Over Half",
      "mfg.eyebrow": "WHY MANUFACTURING-SIDE",
      "mfg.title": "Built for Wafer Manufacturing and Real Optical Physics",
      "mfg.desc":
        "Unlike front-end chip design tools, computational lithography sits directly at the physical boundary of wafer imaging and yield. Every step from target layout to manufacturable mask is governed by diffraction, etch effects, and strict MRC constraints.",
      "mfg.c1.title": "Target Silicon ≠ Mask Geometry",
      "mfg.c1.desc":
        "At advanced nodes, mask polygons differ dramatically from target wafer contours. ZeroShot Agent reasons over lithography physics to tune fragmentation, corner correction, and SRAF placement while respecting MRC rules.",
      "mfg.c2.title": "Engineered for Process Window & Yield",
      "mfg.c2.desc":
        "Designed for Foundry, Mask Shop, and OPC teams running production flows—optimizing Edge Placement Error (EPE), PV Band, and full-region hotspot convergence rather than isolated toy demos.",
      "mfg.p1.t": "Drop-In Fab Workflow Fit",
      "mfg.p1.d": "Reads and writes standard SVRF / OPC recipes and optical model setups without replacing your sign-off toolchain.",
      "mfg.p2.t": "On-Premise & Air-Gapped Ready",
      "mfg.p2.d": "Built for manufacturing security: deploy inside your fab network so PDKs, lithography models, and recipes never leave the site.",
      "mfg.p3.t": "You Set the Target. Agent Drives the Loop.",
      "mfg.p3.d": "Engineers define process objectives and constraints while ZeroShot Agent autonomously handles recipe tuning, error recovery, and regression cycles.",
      "cap.eyebrow": "CORE CAPABILITIES",
      "cap.title": "Four Pillars of ZeroShot Agent",
      "cap.desc":
        "Turning agentic reasoning into an executable, verifiable, and self-improving computational lithography engineering loop.",
      "cap.c1.t": "SVRF-Specialized Model",
      "cap.c1.d":
        "Post-trained specifically on SVRF syntax, DenseOPC options, and lithography verification decks—precisely tuning <code>jog_freeze</code>, <code>max_opc_move</code>, <code>max_iter_movement</code>, <code>SRAF</code>, and <code>OPCV</code> setups.",
      "cap.c2.t": "Native Calibre Closed-Loop",
      "cap.c2.d":
        "Natively invokes Calibre for wafer image simulation, OPC correction, and MRC rule checking. When a run fails (e.g., <code>LTH10</code>), the agent diagnoses the log, patches the script, and re-runs until <code>Run complete</code>.",
      "cap.c3.t": "Full-Region EPE Trade-Offs",
      "cap.c3.d":
        "Cuts target edge <code>|EPE|</code> from <strong>18.05 nm</strong> to <strong>7.74 nm</strong> (&gt;50% reduction) while auditing <strong>441,622</strong> fixed measurement points to catch regressions on neighboring edges (e.g., Edge B shifting 10.47 → 14.90 nm) and co-optimizing paired edges.",
      "cap.c4.t": "Remember Results. Update Strategy.",
      "cap.c4.d":
        "Every recipe edit and Calibre verification run feeds structured engineering memory—capturing what worked and where regressions occurred to sharpen future iterations.",
      "loop.eyebrow": "AUTONOMOUS MANUFACTURING LOOP",
      "loop.title": "From Run Failed to Global Convergence",
      "loop.desc": "Select any stage below to inspect how ZeroShot Agent executes inside a production OPC iteration cycle.",
      "loop.s1.t": "Author OPC Recipe",
      "loop.s1.s": "SVRF rules & option synthesis",
      "loop.s2.t": "Native Run & Auto-Recovery",
      "loop.s2.s": "Calibre / MRC / LTH10 self-healing",
      "loop.s3.t": "441,622-Point Diagnosis",
      "loop.s3.s": "Catch local wins & side-effects",
      "loop.s4.t": "Co-Optimization & Evolution",
      "loop.s4.s": "Memory improves the next first move",
      "evo.eyebrow": "MEMORY & SELF-EVOLUTION",
      "evo.title": "Compounding Fab Intuition Over Every Run",
      "evo.desc":
        "In a wafer fab, senior OPC engineers build intuition across layers and tape-outs. ZeroShot Agent captures every verified improvement and failure mode into Engineering Memory—continuously evolving its optimization policy.",
      "evo.p1.t": "Engineering Memory",
      "evo.p1.d": "Retains exact cause-and-effect pairs between SVRF changes, EPE convergence, and symmetric edge regressions.",
      "evo.p2.t": "Self-Evolution",
      "evo.p2.d": "Accumulated experience directly upgrades the agent's very first move on new metal layers and process nodes.",
      "contact.eyebrow": "WORK WITH ZEROSHOT AI",
      "contact.title": "You Set the Target. ZeroShot Agent Iterates.",
      "contact.desc":
        "Partner with ZeroShot AI to evaluate autonomous OPC recipe iteration on your real layouts and Calibre workflows. Built for Foundry, Mask Shop, and Computational Lithography teams.",
      "contact.emailBtn": "Request a Technical Demo",
      "contact.note": "Shanghai, China · On-Premise Fab Deployment Ready",
      "footer.sub": "Agentic AI for Computational Lithography",
    },
  };

  const loopData = {
    zh: [
      {
        img: "./assets/still-svrf-expert.jpg",
        badge: "STAGE 01 · SVRF RECIPE",
        title: "针对工艺层编写与调优 SVRF OPC Recipe",
        desc: "基于 SVRF 专项后训练能力，直接理解金属层目标图形、SRAF 辅助图形与工艺窗口条件，输出结构规范、可直接交付 Calibre 执行的 OPC 规则脚本。",
        code: `denseopc_options METAL_OPTS {\n  jog_freeze        0.010\n  jog_ignore_metric 0.007\n  max_opc_move      0.05\n  max_iter_movement 0.007\n}`,
      },
      {
        img: "./assets/still-calibre.jpg",
        badge: "STAGE 02 · CALIBRE NATIVE",
        title: "原生驱动 Calibre，遇错自动排查修复",
        desc: "自动提交 Calibre OPC / SRAF / MRC / OPCV 作业；当遇到 LTH10 或规则脚本异常导致 Run failed 时，自动解析错误日志、修正脚本并重新运行直至 Run complete。",
        code: `[calibre] Run failed  (LTH10: modelpath / setup mismatch)\n[agent]   Diagnosed root cause -> patched NMOPC_SETUP\n[calibre] Re-running OPC + MRC + OPCV...\n[calibre] Run complete ✓`,
      },
      {
        img: "./assets/still-441k.jpg",
        badge: "STAGE 03 · 441,622 POINTS",
        title: "全区域测点扫描，避免「修一处坏一处」",
        desc: "单看 A 边，|EPE| 已从 18.05 nm 降至 7.74 nm；但 ZeroShot Agent 会同步复核 441,622 个固定测点，及时发现 B 边偏差从 10.47 nm 扩大至 14.90 nm。",
        code: `Region audit: 441,622 fixed measurement points\n  Edge A |EPE|: 18.05 nm ->  7.74 nm  (-57.1%)\n  Edge B |EPE|: 10.47 nm -> 14.90 nm  (regression flagged)\n  Action: Pair Edge B & Edge C for next co-optimization`,
      },
      {
        img: "./assets/still-self-evolution-dark.jpg",
        badge: "STAGE 04 · MEMORY & EVOLUTION",
        title: "写入工程记忆，进化下一轮第一步策略",
        desc: "ZeroShot Agent 记录本轮改动在各图形拓扑下的真实表现——哪些改动有效、又在哪里失效，并将这份经验沉淀为策略先验，持续提升后续迭代效率。",
        code: `[memory] Logged rule delta + contour response (M1_OPC)\n[policy] Updated paired-edge fragmentation prior\n[status] Next run starts from evolved baseline`,
      },
    ],
    en: [
      {
        img: "./assets/still-svrf-expert.jpg",
        badge: "STAGE 01 · SVRF RECIPE",
        title: "Author & Tune Production SVRF OPC Recipes",
        desc: "Post-trained specifically on SVRF decks, ZeroShot Agent understands target layers, SRAF rules, and process window conditions—generating executable Calibre OPC recipes directly.",
        code: `denseopc_options METAL_OPTS {\n  jog_freeze        0.010\n  jog_ignore_metric 0.007\n  max_opc_move      0.05\n  max_iter_movement 0.007\n}`,
      },
      {
        img: "./assets/still-calibre.jpg",
        badge: "STAGE 02 · CALIBRE NATIVE",
        title: "Native Calibre Execution & Auto-Recovery",
        desc: "Runs Calibre OPC, SRAF, MRC, and OPCV natively. On job failures such as LTH10, the agent reads logs, repairs the SVRF deck, and relaunches automatically until Run complete.",
        code: `[calibre] Run failed  (LTH10: modelpath / setup mismatch)\n[agent]   Diagnosed root cause -> patched NMOPC_SETUP\n[calibre] Re-running OPC + MRC + OPCV...\n[calibre] Run complete ✓`,
      },
      {
        img: "./assets/still-441k.jpg",
        badge: "STAGE 03 · 441,622 POINTS",
        title: "Full-Region Audit Across 441,622 Points",
        desc: "Edge A |EPE| drops from 18.05 nm to 7.74 nm, while the agent simultaneously audits 441,622 fixed points—catching Edge B degrading from 10.47 nm to 14.90 nm and scheduling paired co-optimization.",
        code: `Region audit: 441,622 fixed measurement points\n  Edge A |EPE|: 18.05 nm ->  7.74 nm  (-57.1%)\n  Edge B |EPE|: 10.47 nm -> 14.90 nm  (regression flagged)\n  Action: Pair Edge B & Edge C for next co-optimization`,
      },
      {
        img: "./assets/still-self-evolution-dark.jpg",
        badge: "STAGE 04 · MEMORY & EVOLUTION",
        title: "Engineering Memory & Policy Self-Evolution",
        desc: "Every verified win and localized regression is committed to Engineering Memory, upgrading the agent's initial move on subsequent layers and process nodes.",
        code: `[memory] Logged rule delta + contour response (M1_OPC)\n[policy] Updated paired-edge fragmentation prior\n[status] Next run starts from evolved baseline`,
      },
    ],
  };

  let currentLang = localStorage.getItem("zeroshot_lang") === "en" ? "en" : "zh";
  let currentStep = 0;

  const langBtns = document.querySelectorAll("[data-lang-btn]");
  const stepBtns = document.querySelectorAll("[data-loop-step]");
  const loopImg = document.querySelector("[data-loop-img]");
  const loopBadge = document.querySelector("[data-loop-badge]");
  const loopTitle = document.querySelector("[data-loop-title]");
  const loopDesc = document.querySelector("[data-loop-desc]");
  const loopCode = document.querySelector("[data-loop-code]");

  function renderLoopStep(idx) {
    currentStep = idx;
    const item = loopData[currentLang][idx];
    if (!item) return;
    stepBtns.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    if (loopImg) loopImg.src = item.img;
    if (loopBadge) loopBadge.textContent = item.badge;
    if (loopTitle) loopTitle.textContent = item.title;
    if (loopDesc) loopDesc.textContent = item.desc;
    if (loopCode) loopCode.textContent = item.code;
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("zeroshot_lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict && dict[key]) {
        el.innerHTML = dict[key];
      }
    });
    langBtns.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
    });
    renderLoopStep(currentStep);
  }

  langBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang-btn"));
    });
  });

  stepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      renderLoopStep(Number(btn.getAttribute("data-loop-step")));
    });
  });

  // Mobile nav toggle
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mainNav = document.querySelector("[data-nav]");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      mainNav.classList.toggle("is-open");
    });
    mainNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => mainNav.classList.remove("is-open"));
    });
  }

  // Video overlay & hero CTA play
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
  if (playHeroBtn) {
    playHeroBtn.addEventListener("click", playFilm);
  }

  // Reveal on scroll
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  applyLanguage(currentLang);
})();

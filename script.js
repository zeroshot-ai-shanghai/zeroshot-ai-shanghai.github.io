(() => {
  const i18n = {
    zh: {
      "nav.film": "演示视频",
      "nav.layers": "物理层实测",
      "nav.enmem": "工程记忆",
      "nav.contact": "联系我们",
      "hero.eyebrow": "ZEROSHOT CO., LTD · 专注晶圆制造端",
      "hero.title": "更好的 Recipe。<br />更锐利的成像。<br /><em>沉淀为产线直觉。</em>",
      "hero.deck":
        "ZeroShot Agent 面向半导体制造端计算光刻——原生操作 Calibre 与 SVRF，结合自主 OPC 演化（VPEvolve）与编译式工程记忆（EnMem），持续收敛掩模与光刻工艺窗口。",
      "hero.ctaPlay": "观看演示视频",
      "hero.ctaLayers": "探索实测物理层 ↓",
      "hero.meta": "Computational Lithography <span>/</span> Foundry &amp; Mask Synthesis <span>/</span> Shanghai",
      "hero.stackNote": "真实 Calibre 实测金属层多层物理证据",
      "sig.1": "原生编写 Recipe、查 MRC、遇错自愈重跑",
      "sig.2": "关键边偏差大幅收敛，同步权衡全区域副作用",
      "sig.3": "VPEvolve 跨窗口最大 EPE 显著优于原生大模型",
      "sig.4": "EnMem 在未见高密度版图上的 Top-1 命中率",
      "film.title": "你定目标。<br /><em>Agent 自主迭代。</em>",
      "film.desc":
        "完整展示 ZeroShot Agent 如何在真实 Calibre 制造环境中编写 SVRF Recipe、自动处理作业报错、权衡全区域测点，并通过工程记忆持续自进化。",
      "film.playHint": "播放 ZeroShot Agent 官方演示",
      "vp.title": "同一片版图。<br /><em>四层真实物理证据。</em>",
      "vp.desc":
        "来自 VPEvolve 的真实 Calibre 实测密集版图。点击下方图层按钮，直接查看目标版图、OPC 掩模与 SRAF 辅助图形、光刻胶轮廓以及工艺窗口（PV Band）。",
      "vp.r0": "初始基线 R0",
      "vp.opt": "VPEvolve 收敛后",
      "vp.gain": "较 Raw Actor 显著降低",
      "vp.native": "真实商业光刻工具闭环验证",
      "vp.link": "打开 VPEvolve 完整交互网站 ↗",
      "em.title": "可编辑的工程记忆。<br /><em>编译式物理直觉。</em>",
      "em.desc":
        "将规则编辑与快速执行分离：把真实 Calibre 光刻试错经验编译进校准编码器，大幅削减 Prompt 依赖，在未见高密度版图上实现高命中率的候选筛选。",
      "em.hf": "🤗 Hugging Face 开源权重 ↗",
      "em.p1.t": "显式规则库（可审计、可随时撤销）",
      "em.p1.d": "所有产线经验以显式记录存放在权重之外，过时工艺规则可原位失效，无需污染底模。",
      "em.p2.t": "在线快速纠错与安全清空",
      "em.p2.d": "在线捕获最新异常与边界失效，并在下一轮编译后自动清空缓存，杜绝规则漂移。",
      "em.p3.t": "校准直觉编码器 · -92% Prompt 消耗",
      "em.p3.d": "输出带置信度校准的候选排序，兼顾高准确率与低开销，支持内网私有化部署。",
      "contact.title": "面向晶圆制造与掩模产线，<br /><em>预约联合评估。</em>",
      "contact.desc":
        "支持产线内网私有化部署，PDK、光刻模型与版图数据全程不出厂。欢迎 Foundry、Mask Shop 与计算光刻团队联系交流。",
    },
    en: {
      "nav.film": "Film",
      "nav.layers": "Physical Layers",
      "nav.enmem": "EnMem",
      "nav.contact": "Contact",
      "hero.eyebrow": "ZEROSHOT CO., LTD · MANUFACTURING-FIRST",
      "hero.title": "Better recipes.<br />Sharper silicon.<br /><em>Memory retained.</em>",
      "hero.deck":
        "ZeroShot Agent is built for wafer manufacturing and computational lithography—natively operating Calibre and SVRF, combining autonomous OPC evolution (VPEvolve) with compiled physical intuition (EnMem).",
      "hero.ctaPlay": "Watch Film",
      "hero.ctaLayers": "Inspect Physical Layers ↓",
      "hero.meta": "Computational Lithography <span>/</span> Foundry &amp; Mask Synthesis <span>/</span> Shanghai",
      "hero.stackNote": "Measured Calibre metal-layer physical strata",
      "sig.1": "Native SVRF authoring, MRC verification & auto-recovery",
      "sig.2": "Substantial target-edge error reduction with global trade-offs",
      "sig.3": "Lower window-max EPE compared with Raw Actor",
      "sig.4": "Unseen dense OOD Top-1 hit rate with EnMem",
      "film.title": "You set the target.<br /><em>Agent drives the loop.</em>",
      "film.desc":
        "Watch ZeroShot Agent author SVRF recipes, recover from Calibre job failures, balance full-region gauges, and evolve its policy from engineering memory.",
      "film.playHint": "Play ZeroShot Agent Official Film",
      "vp.title": "One layout.<br /><em>Four layers of physical evidence.</em>",
      "vp.desc":
        "Measured dense metal geometry from VPEvolve. Switch layers below to inspect target layout, OPC mask with SRAF assist features, nominal resist contour, and PV Band.",
      "vp.r0": "Baseline R0",
      "vp.opt": "VPEvolve Endpoint",
      "vp.gain": "Below Raw Actor",
      "vp.native": "Verified in commercial lithography loop",
      "vp.link": "Open VPEvolve Interactive Site ↗",
      "em.title": "Editable memory.<br /><em>Compiled physical intuition.</em>",
      "em.desc":
        "Separating rule auditing from fast execution: real Calibre lithography experience compiled into a calibrated encoder for high-hit candidate ranking with minimal prompt overhead.",
      "em.hf": "🤗 Hugging Face Weights ↗",
      "em.p1.t": "Explicit Auditable Bank",
      "em.p1.d": "Process records live outside weights so outdated rules deactivate cleanly in place.",
      "em.p2.t": "Fast Online Correction & Safe Flush",
      "em.p2.d": "Captures online boundary failures immediately and flushes cleanly upon recompilation.",
      "em.p3.t": "Calibrated Encoder · -92% Prompt Overhead",
      "em.p3.d": "Outputs calibrated candidate rankings with low latency; on-premise fab deployment ready.",
      "contact.title": "Built for Fabs &amp; Mask Shops.<br /><em>Start an evaluation.</em>",
      "contact.desc":
        "On-premise deployment keeps PDKs, lithography models, and layouts strictly inside your fab.",
    },
  };

  const layers = {
    target: {
      src: "./assets/litho/metal1-11-core-target.png",
      zh: "真实密集金属层核心区 · 目标硅片版图几何（Target Geometry）",
      en: "Measured dense metal core · Target Silicon Layout Geometry",
    },
    mask: {
      src: "./assets/litho/metal1-11-core-mask_view.png",
      zh: "真实密集金属层核心区 · 修正后 OPC 掩模图形与 SRAF 辅助特征",
      en: "Measured dense metal core · Corrected OPC Mask & SRAF Assist Features",
    },
    resist: {
      src: "./assets/litho/metal1-11-core-resist_view.png",
      zh: "真实密集金属层核心区 · 标称光刻胶成像轮廓（Nominal Resist Contour）",
      en: "Measured dense metal core · Simulated Nominal Resist Contour",
    },
    pvb: {
      src: "./assets/litho/metal1-11-core-pvb_view.png",
      zh: "真实密集金属层核心区 · 工艺变化带（Process Variation Band）",
      en: "Measured dense metal core · Process Variation Band (PVB)",
    },
  };

  let currentLang = localStorage.getItem("zeroshot_lang") === "en" ? "en" : "zh";
  let currentLayer = "target";

  const langBtns = document.querySelectorAll("[data-lang-btn]");
  const layerBtns = document.querySelectorAll("[data-layer-btn]");
  const microImg = document.getElementById("microscope-img");
  const microCaption = document.getElementById("microscope-caption");

  function selectLayer(key) {
    currentLayer = key;
    const item = layers[key];
    if (!item) return;
    layerBtns.forEach((b) => b.classList.toggle("active", b.dataset.layerBtn === key));
    if (microImg) microImg.src = item.src;
    if (microCaption) microCaption.textContent = item[currentLang];
  }

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("zeroshot_lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict && dict[key]) el.innerHTML = dict[key];
    });
    langBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.langBtn === lang));
    selectLayer(currentLayer);
  }

  langBtns.forEach((b) => b.addEventListener("click", () => applyLanguage(b.dataset.langBtn)));
  layerBtns.forEach((b) => b.addEventListener("click", () => selectLayer(b.dataset.layerBtn)));

  const navToggle = document.querySelector("[data-nav-toggle]");
  const mainNav = document.querySelector("[data-nav]");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => mainNav.classList.toggle("is-open"));
    mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mainNav.classList.remove("is-open")));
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

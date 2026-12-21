(() => {
  const i18n = {
    zh: {
      "nav.demo": "演示视频",
      "nav.lab": "实测交互",
      "nav.mem": "工程记忆",
      "nav.contact": "联系我们",
      "demo.title": "看一遍，就知道它怎么在产线干活。",
      "demo.sub": "划到此处自动静音播放，避免打扰；随时点击右上角开启声音。",
      "demo.unmute": "默认静音 · 点击开声",
      "demo.mute": "已开启声音 · 点击静音",
      "hero.title": "让计算光刻<br />自主运行。",
      "hero.sub": "面向晶圆厂与掩模制造端。原生操作 Calibre，自动写 Recipe、修报错、做全区收敛。",
      "hero.play": "观看完整演示",
      "hero.explore": "体验实测交互 ↓",
      "hm.1": "原生驱动 Calibre / SVRF",
      "hm.2": "关键边 EPE 偏差收敛",
      "hm.3": "最大 EPE 优于原生模型",
      "hm.4": "未见高密度版图命中率",
      "lab.title": "真实 3D 光刻版图，随便拖、随便转。",
      "lab.sub": "直接加载商业光刻工具导出的真实金属层 GDS 多边形。支持 3D 旋转缩放、分层展开，以及优化前后实时扫描对比。",
      "lab.boxTitle": "真实 Calibre 3D 晶圆与掩模视窗 · 金属层",
      "lab.auto": "自动扫描",
      "lab.before": "初始 R0",
      "lab.after": "ZeroShot 优化后",
      "lab.camTop": "俯视 GDS",
      "lab.camFull": "全景",
      "lab.cam3d": "3D 热点",
      "lab.explode": "3D 分层展开",
      "lab.sliderLabel": "3D 分割扫描（左：初始 R0 ↔ 右：ZeroShot 优化后）",
      "lab.f1.t": "自动排错重跑",
      "lab.f1.d": "SVRF 报错自动定位并修复",
      "lab.f2.t": "全区域协同",
      "lab.f2.d": "兼顾相邻边，避免修一处坏一处",
      "lab.f3.t": "100% 实测闭环",
      "lab.f3.d": "不靠拍脑袋，每轮经商业工具验证",
      "mem.title": "记住什么有效，也记住哪里会踩坑。",
      "mem.sub": "把产线调参经验从提示词里拿出来：可随时增删改的外部规则库，加上编译后的轻量物理直觉，越跑越快、越用越准。",
      "mem.boxTitle": "动态记忆闭环 · 点击切换阶段",
      "mem.pause": "暂停轮播",
      "mem.resume": "恢复轮播",
      "mem.s1.t": "记录有效与失效改动",
      "mem.s1.d": "规则独立存在，过时经验可原位撤销",
      "mem.s2.t": "在线捕获边界异常",
      "mem.s2.d": "实时拦截报错，编译后自动清空防漂移",
      "mem.s3.t": "编译为轻量物理直觉",
      "mem.s3.d": "减少 92% Prompt 消耗，直接排序候选方案",
      "mem.hf": "开源模型权重 (Hugging Face) ↗",
      "contact.title": "数据不出厂，产线私有化部署。",
      "contact.sub": "欢迎晶圆厂、掩模厂及计算光刻团队联系我们，预约真实版图演示与联合评估。",
    },
    en: {
      "nav.demo": "Film",
      "nav.lab": "Interactive Lab",
      "nav.mem": "Memory",
      "nav.contact": "Contact",
      "demo.title": "Watch it run in a real fab loop.",
      "demo.sub": "Auto-plays silently as you scroll into view. Toggle sound anytime in the top right.",
      "demo.unmute": "Muted · Click for Sound",
      "demo.mute": "Sound On · Click to Mute",
      "hero.title": "Autonomous<br />Computational Lithography.",
      "hero.sub": "Built for fabs and mask shops. Native Calibre control—writing recipes, fixing errors, and converging full-region EPE.",
      "hero.play": "Watch Full Film",
      "hero.explore": "Explore Interactive View ↓",
      "hm.1": "Native Calibre / SVRF Control",
      "hm.2": "Target-Edge EPE Reduction",
      "hm.3": "Max EPE vs. Raw Model",
      "hm.4": "Unseen Dense Top-1 Hit",
      "lab.title": "Real 3D silicon GDS. Drag, orbit, explode.",
      "lab.sub": "Extruded directly from commercial lithography polygons. Orbit in 3D, explode mask/resist strata, and sweep baseline vs. optimized contours.",
      "lab.boxTitle": "Measured Calibre 3D Wafer & Mask Viewport · Metal Layer",
      "lab.auto": "Auto Sweep",
      "lab.before": "Baseline R0",
      "lab.after": "ZeroShot Optimized",
      "lab.camTop": "Top GDS",
      "lab.camFull": "Full View",
      "lab.cam3d": "3D Hotspot",
      "lab.explode": "Explode 3D Layers",
      "lab.sliderLabel": "3D Split Wiper (Left: Baseline R0 ↔ Right: ZeroShot Optimized)",
      "lab.f1.t": "Auto Error Recovery",
      "lab.f1.d": "Diagnoses and patches SVRF failures automatically",
      "lab.f2.t": "Full-Region Balance",
      "lab.f2.d": "Catches neighboring regressions before committing",
      "lab.f3.t": "100% Tool-Verified",
      "lab.f3.d": "Every iteration is validated in commercial sign-off",
      "mem.title": "Remembers what worked—and what broke.",
      "mem.sub": "Keep process rules editable outside model weights, then compile verified runs into lightweight physical intuition.",
      "mem.boxTitle": "Live Memory Cycle · Select a Stage",
      "mem.pause": "Pause Cycle",
      "mem.resume": "Resume Cycle",
      "mem.s1.t": "Log Wins & Regressions",
      "mem.s1.d": "Editable external records; retire stale rules cleanly",
      "mem.s2.t": "Catch Edge Failures Online",
      "mem.s2.d": "Intercepts boundary issues and flushes after compile",
      "mem.s3.t": "Compile Physical Intuition",
      "mem.s3.d": "Cuts prompt overhead by 92% with calibrated ranking",
      "mem.hf": "Open Weights (Hugging Face) ↗",
      "contact.title": "On-premise ready. Data never leaves the fab.",
      "contact.sub": "Reach out to schedule a live walkthrough on real layouts with our engineering team.",
    },
  };

  const memStages = {
    zh: [
      {
        tag: "STAGE 01 · EXPLICIT MEMORY",
        metric: "Rules Editable · 100%",
        heading: "规则放进外部记录库，随时可查可改",
        body: "不用把易变的工艺约束死写进大模型权重里。哪条参数改动有效、在哪类版图失效，全部结构化留档，过时规则一键失效。",
      },
      {
        tag: "STAGE 02 · FAST CHANNEL",
        metric: "Zero Drift · Auto Flush",
        heading: "在线拦截报错，编译后自动清空",
        body: "产线遇到新图形或规则异常时立即在线记录并避坑；待新一轮直觉模型编译完成后自动清空临时缓存，避免误伤正常区域。",
      },
      {
        tag: "STAGE 03 · COMPILED INTUITION",
        metric: "Top-1 Hit · 82.4%",
        heading: "编译成轻量物理直觉，少掉 92% Prompt 开销",
        body: "不用每次翻几万字历史日志。轻量编码器直接对候选方案做校准打分，在未见高密度版图上把 Top-1 命中率从 44.4% 提到 82.4%。",
      },
    ],
    en: [
      {
        tag: "STAGE 01 · EXPLICIT MEMORY",
        metric: "Rules Editable · 100%",
        heading: "Process rules stay editable outside weights",
        body: "Mutable fab rules never get baked into opaque weights. Every verified win and failure mode is stored cleanly and can be retired in place.",
      },
      {
        tag: "STAGE 02 · FAST CHANNEL",
        metric: "Zero Drift · Auto Flush",
        heading: "Online guardrails that flush cleanly",
        body: "Captures new boundary failures immediately during live runs, then flushes cleanly once compiled so temporary patches never spill over.",
      },
      {
        tag: "STAGE 03 · COMPILED INTUITION",
        metric: "Top-1 Hit · 82.4%",
        heading: "Lightweight physical intuition, -92% prompt tokens",
        body: "No sprawling logs stuffed into prompts. A calibrated encoder ranks candidate edits directly—lifting unseen dense Top-1 hit rate from 44.4% to 82.4%.",
      },
    ],
  };

  const layerMap = {
    mask: { src: "./assets/litho/metal1-11-core-mask_view.png", label: "OPC Mask + SRAF Assist" },
    target: { src: "./assets/litho/metal1-11-core-target.png", label: "Target Silicon Geometry" },
    resist: { src: "./assets/litho/metal1-11-core-resist_view.png", label: "Nominal Resist Contour" },
    pvb: { src: "./assets/litho/metal1-11-core-pvb_view.png", label: "Process Variation Band" },
  };

  let lang = localStorage.getItem("zeroshot_lang") === "en" ? "en" : "zh";
  let memIndex = 0;
  let memAuto = true;
  let memTimer = null;

  // Language switch
  const langBtns = document.querySelectorAll("[data-lang-btn]");
  function applyLang(next) {
    lang = next;
    localStorage.setItem("zeroshot_lang", lang);
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
    const dict = i18n[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (dict[k]) el.innerHTML = dict[k];
    });
    langBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.langBtn === lang));
    renderMemStage(memIndex);
    updateAutoBtnText();
    syncSoundLabel();
  }
  langBtns.forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.langBtn)));

  // Mobile nav
  const navToggle = document.querySelector("[data-nav-toggle]");
  const mainNav = document.querySelector("[data-nav]");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => mainNav.classList.toggle("is-open"));
    mainNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => mainNav.classList.remove("is-open")));
  }

  // Fullscreen Film Modal
  const modal = document.getElementById("film-modal");
  const modalVideo = document.getElementById("modal-video");
  const ambientVideo = document.getElementById("ambient-video");

  function openFilm() {
    if (!modal || !modalVideo) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (ambientVideo) ambientVideo.pause();
    modalVideo.currentTime = 0;
    modalVideo.play().catch(() => {});
  }

  function closeFilm() {
    if (!modal || !modalVideo) return;
    modalVideo.pause();
    modal.hidden = true;
    document.body.style.overflow = "";
    if (ambientVideo) ambientVideo.play().catch(() => {});
  }

  document.querySelectorAll("[data-open-film]").forEach((el) => el.addEventListener("click", openFilm));
  document.querySelectorAll("[data-close-film]").forEach((el) => el.addEventListener("click", closeFilm));
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeFilm();
  });

  // View Mode Switch (Wiper vs Layers)
  const modeBtns = document.querySelectorAll("[data-view-mode]");
  const panes = document.querySelectorAll("[data-pane]");
  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.viewMode;
      modeBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.viewMode === target));
      panes.forEach((p) => p.classList.toggle("is-active", p.dataset.pane === target));
    });
  });

  // Dynamic Split-Blade Wiper with Smooth Auto-Sweep
  const wiperRange = document.getElementById("wiper-range");
  const wiperBefore = document.getElementById("wiper-before");
  const wiperBlade = document.getElementById("wiper-blade");
  const wiperReadout = document.getElementById("wiper-readout");
  const sweepBtns = document.querySelectorAll("[data-sweep-btn]");

  let autoSweep = true;
  let sweepT = 0;

  function setWiper(pct) {
    const val = Math.max(0, Math.min(100, pct));
    if (wiperBefore) wiperBefore.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    if (wiperBlade) wiperBlade.style.left = `${val}%`;
    if (wiperRange) wiperRange.value = String(Math.round(val));
    if (wiperReadout) wiperReadout.textContent = `R0 ◀ ${Math.round(val)}% ▶ Optimized`;
  }

  function tickSweep() {
    if (autoSweep) {
      sweepT += 0.014;
      const pct = 50 + Math.sin(sweepT) * 38;
      setWiper(pct);
    }
    requestAnimationFrame(tickSweep);
  }
  requestAnimationFrame(tickSweep);

  if (wiperRange) {
    wiperRange.addEventListener("input", () => {
      autoSweep = false;
      sweepBtns.forEach((b) => b.classList.remove("is-active"));
      setWiper(Number(wiperRange.value));
    });
  }

  sweepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.sweepBtn;
      sweepBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (mode === "auto") {
        autoSweep = true;
      } else {
        autoSweep = false;
        setWiper(Number(mode));
      }
    });
  });

  // 4-Layer Switcher
  const layerBtns = document.querySelectorAll("[data-layer]");
  const layerImg = document.getElementById("layer-img");
  const layerReadout = document.getElementById("layer-readout");
  layerBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = layerMap[btn.dataset.layer];
      if (!item) return;
      layerBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      if (layerImg) layerImg.src = item.src;
      if (layerReadout) layerReadout.textContent = item.label;
    });
  });

  // Interactive Memory Stage (Auto-Cycling)
  const memStepBtns = document.querySelectorAll("[data-mem-step]");
  const memTag = document.getElementById("mem-tag");
  const memMetric = document.getElementById("mem-metric");
  const memHeading = document.getElementById("mem-heading");
  const memBody = document.getElementById("mem-body");
  const memAutoBtn = document.getElementById("mem-autoplay");

  function renderMemStage(idx) {
    memIndex = idx;
    const item = memStages[lang][idx];
    if (!item) return;
    memStepBtns.forEach((b, i) => b.classList.toggle("is-active", i === idx));
    if (memTag) memTag.textContent = item.tag;
    if (memMetric) memMetric.textContent = item.metric;
    if (memHeading) memHeading.textContent = item.heading;
    if (memBody) memBody.textContent = item.body;
  }

  function updateAutoBtnText() {
    if (!memAutoBtn) return;
    memAutoBtn.textContent = memAuto ? i18n[lang]["mem.pause"] : i18n[lang]["mem.resume"];
    memAutoBtn.classList.toggle("is-active", memAuto);
  }

  function startMemCycle() {
    clearInterval(memTimer);
    memTimer = setInterval(() => {
      if (memAuto) renderMemStage((memIndex + 1) % 3);
    }, 3800);
  }

  memStepBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      memAuto = false;
      updateAutoBtnText();
      renderMemStage(Number(btn.dataset.memStep));
    });
  });

  if (memAutoBtn) {
    memAutoBtn.addEventListener("click", () => {
      memAuto = !memAuto;
      updateAutoBtnText();
    });
  }

  // Scroll-triggered muted autoplay video + Sound toggle
  const scrollVideo = document.getElementById("scroll-video");
  const soundToggle = document.getElementById("sound-toggle");
  const soundIcon = document.getElementById("sound-icon");
  const soundLabel = document.getElementById("sound-label");

  function syncSoundLabel() {
    if (!scrollVideo || !soundIcon || !soundLabel) return;
    const isMuted = scrollVideo.muted;
    soundIcon.textContent = isMuted ? "🔇" : "🔊";
    soundLabel.textContent = isMuted ? i18n[lang]["demo.unmute"] : i18n[lang]["demo.mute"];
  }

  if (soundToggle && scrollVideo) {
    soundToggle.addEventListener("click", () => {
      scrollVideo.muted = !scrollVideo.muted;
      if (scrollVideo.paused) scrollVideo.play().catch(() => {});
      syncSoundLabel();
    });
    scrollVideo.addEventListener("volumechange", syncSoundLabel);
  }

  if (scrollVideo && "IntersectionObserver" in window) {
    scrollVideo.muted = true;
    const videoObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            scrollVideo.play().catch(() => {});
          } else {
            scrollVideo.pause();
          }
        });
      },
      { threshold: 0.4 }
    );
    videoObserver.observe(scrollVideo);
  }

  applyLang(lang);
  startMemCycle();
})();

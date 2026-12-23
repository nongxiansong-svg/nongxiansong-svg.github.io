(() => {
  const progress = document.querySelector(".scroll-progress");
  const updateProgress = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.width = `${value * 100}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  const screenGroups = [
    {
      id: "onboarding",
      index: "01",
      title: "引导与账户",
      en: "ONBOARDING & ACCOUNT",
      desc: "从首次启动、登录注册到账户安全，建立清晰、低门槛的开始路径。",
      items: [
        ["引导页 · 手表", "app-01.webp"],
        ["引导页 · 耳机", "app-02.webp"],
        ["引导页 · 电子烟", "app-03.webp"],
        ["手机号登录", "app-04.webp"],
        ["登录 · 协议提示", "app-05.webp"],
        ["账号密码登录", "app-06.webp"],
        ["注册账号", "app-07.webp"],
        ["重置密码", "app-08.webp"],
        ["用户协议", "app-09.webp"],
        ["隐私政策", "app-10.webp"],
        ["账户安全", "app-11.webp"],
        ["修改密码", "app-12.webp"],
        ["申请注销账号", "app-13.webp"],
        ["注销原因", "app-14.webp"],
        ["注销 · 其他原因", "app-15.webp"],
      ],
    },
    {
      id: "device",
      index: "02",
      title: "设备连接",
      en: "DEVICE CONNECTION",
      desc: "覆盖添加、搜索、连接中、成功与失败反馈，以及多设备切换与设置。",
      items: [
        ["我的设备 · 首页", "app-16.webp"],
        ["我的设备 · 空状态", "app-17.webp"],
        ["产品列表 · 设备分组", "app-18.webp"],
        ["产品列表 · 源稿副本", "app-19.webp"],
        ["产品列表 · 正在连接", "app-20.webp"],
        ["产品列表 · 连接成功", "app-21.webp"],
        ["产品列表 · 连接失败", "app-22.webp"],
        ["添加设备 · 类型选择", "app-23.webp"],
        ["产品列表 · 重新检测", "app-24.webp"],
        ["产品列表 · 未发现设备", "app-25.webp"],
        ["我的屏幕 · 当前预设", "app-26.webp"],
        ["我的屏幕 · 设置成功", "app-27.webp"],
        ["我的屏幕 · 轮播设置", "app-28.webp"],
        ["切换设备 · 使用帮助", "app-29.webp"],
      ],
    },
    {
      id: "audio",
      index: "03",
      title: "耳机控制",
      en: "AUDIO & CONTROL",
      desc: "把设备状态、音频能力、手势与版本设置，收束为清晰的层级控制。",
      items: [
        ["耳机首页 · 降噪控制", "app-30.webp"],
        ["耳机首页 · 常规功能", "app-31.webp"],
        ["耳机首页 · 全功能降噪", "app-32.webp"],
        ["控制器 · 手势入口", "app-33.webp"],
        ["低音增强 · 等级 5", "app-34.webp"],
        ["均衡器", "app-35.webp"],
        ["高清音频 · 编码", "app-36.webp"],
        ["功能诊断", "app-37.webp"],
        ["按两下 · 手势设置", "app-38.webp"],
        ["按三下 · 手势设置", "app-39.webp"],
        ["按住 · 手势设置", "app-40.webp"],
        ["按一下后按住", "app-41.webp"],
        ["单位设置", "app-42.webp"],
        ["设备版本 · 固件更新", "app-43.webp"],
        ["设备设置", "app-44.webp"],
        ["设备设置 · 源稿副本", "app-45.webp"],
        ["取消配对 · 二次确认", "app-46.webp"],
        ["设置 · 总览", "app-47.webp"],
        ["使用帮助", "app-48.webp"],
        ["使用帮助 · 教程展开", "app-49.webp"],
        ["双设备连接", "app-50.webp"],
        ["寻找我的耳机", "app-51.webp"],
      ],
    },
    {
      id: "content",
      index: "04",
      title: "个性内容",
      en: "CONTENT & PERSONALIZATION",
      desc: "从图库发现、场景与音乐模式，到制作空间与历史记录，释放个性表达。",
      items: [
        ["我的预设 · 编辑", "app-52.webp"],
        ["多元图库", "app-53.webp"],
        ["个性场景", "app-54.webp"],
        ["音乐模式 · 预览", "app-55.webp"],
        ["制作空间 · 模板", "app-56.webp"],
        ["历史记录 · 个性场景", "app-57.webp"],
        ["历史记录 · 自制空间", "app-58.webp"],
      ],
    },
    {
      id: "community",
      index: "05",
      title: "社区",
      en: "COMMUNITY & EXPRESSION",
      desc: "从浏览、筛选、收藏到壁纸应用、举报与手电筒主题，形成内容体验闭环。",
      items: [
        ["社区 · 精选", "app-59.webp"],
        ["社区 · 内容类型筛选", "app-60.webp"],
        ["社区 · 分类筛选", "app-61.webp"],
        ["社区 · 收藏空状态", "app-62.webp"],
        ["内容详情 · 已收藏", "app-63.webp"],
        ["内容详情 · 举报入口", "app-64.webp"],
        ["举报内容 · 选择原因", "app-65.webp"],
        ["举报完成", "app-66.webp"],
        ["手电筒 · 默认", "app-67.webp"],
        ["手电筒 · 白色", "app-68.webp"],
        ["手电筒 · 粉色", "app-69.webp"],
        ["手电筒 · 红色", "app-70.webp"],
        ["手电筒 · 橙色", "app-71.webp"],
        ["手电筒 · 亮黄色", "app-72.webp"],
        ["手电筒 · 蓝色", "app-73.webp"],
        ["手电筒 · 绿色", "app-74.webp"],
        ["手电筒 · 青色", "app-75.webp"],
      ],
    },
  ];

  const flows = [
    {
      id: "device",
      label: "连接设备",
      en: "CONNECT DEVICE",
      accent: "#77baff",
      steps: [
        {
          image: "app-17.webp",
          title: "先给出下一步",
          screen: "设备首页 · 空状态",
          desc: "当用户尚未添加设备时，页面保留品牌氛围与醒目主按钮，把「添加设备」作为唯一主动作。",
          decision: "空状态不只说明「没有设备」，还要告诉用户接下来该做什么，降低首次使用的停顿。",
        },
        {
          image: "app-23.webp",
          title: "按设备类型分流",
          screen: "添加设备 · 类型选择",
          desc: "用双卡入口区分电子烟与耳机，用户无需理解连接协议，只要选择自己手里的设备。",
          decision: "把技术上的不同连接方式，转译成用户熟悉的设备类型选择。",
        },
        {
          image: "app-18.webp",
          title: "已有与可用分组",
          screen: "产品列表",
          desc: "将「已有设备」与「更多设备」分区展示，当前设备与待添加设备处在同一上下文中。",
          decision: "沿用相同卡片骨架，并用分组和标题建立范围感，减少列表理解成本。",
        },
        {
          image: "app-20.webp",
          title: "连接中保持上下文",
          screen: "产品列表 · 正在连接",
          desc: "发起连接后，产品列表保留在背景中，仅以居中的渐变弹窗反馈当前进度。",
          decision: "处理中状态不跳离原页面，让用户知道系统正在完成哪个动作，也避免丢失当前位置。",
        },
        {
          image: "app-21.webp",
          title: "结果反馈到位",
          screen: "产品列表 · 连接成功",
          desc: "连接成功沿用同一位置与组件样式，只把核心文案从「正在连接」切换为「连接成功」。",
          decision: "反馈组件保持位置稳定，让用户只需确认「结果是否变化」，无需重新寻找信息。",
        },
      ],
    },
    {
      id: "content",
      label: "应用内容",
      en: "CONTENT & PERSONALIZATION",
      accent: "#c292ff",
      steps: [
        {
          image: "app-53.webp",
          title: "先建立内容地图",
          screen: "多元图库",
          desc: "页面以「个性场景、音乐模式、制作空间」建立内容心智，再用推荐流承接持续浏览。",
          decision: "入口不再只是按钮清单；不等面积的卡片与分组标题，让用户先看懂这里能做什么。",
        },
        {
          image: "app-56.webp",
          title: "模板降低门槛",
          screen: "自制空间",
          desc: "图片表情包、视频工坊与模板分组并列，让没有设计经验的用户也可以先选样式，再替换内容。",
          decision: "把「创作」拆成上传或选模板两个轻选择，避免一开始就面对空白画布。",
        },
        {
          image: "app-55.webp",
          title: "先预览再应用",
          screen: "音乐模式 · 预览",
          desc: "内容以设备真实圆形比例居中呈现，名称、分页与「设为当前屏幕」集中在下方。",
          decision: "预览与主操作相邻，让判断与确认发生在同一屏内，避免反复进出。",
        },
        {
          image: "app-26.webp",
          title: "回到设备上下文",
          screen: "我的屏幕 · 应用后",
          desc: "应用后返回「我的屏幕」，当前预设、设备画面与底部导航形成稳定的完成态。",
          decision: "任务完成回到用户熟悉的设备主页，方便继续微调、切换或查看其他内容。",
        },
      ],
    },
    {
      id: "community",
      label: "发现社区",
      en: "COMMUNITY & DISCOVERY",
      accent: "#ff8bd3",
      steps: [
        {
          image: "app-59.webp",
          title: "内容成为主视觉",
          screen: "社区 · 精选",
          desc: "双列卡片集中展示作品封面、名称与热度，精选、收藏、我的三个范围在顶部清晰分层。",
          decision: "让视觉内容占主导，把筛选与分类收进次级入口，先降低浏览时的界面噪音。",
        },
        {
          image: "app-61.webp",
          title: "分类直接展开",
          screen: "社区 · 类别筛选",
          desc: "点击筛选后，类别以标签矩阵直接展开，潮流艺术、音乐律动、萌宠等选项无需二次检索。",
          decision: "把隐藏的筛选条件变成可扫视的标签，缩短从兴趣到内容的路径。",
        },
        {
          image: "app-63.webp",
          title: "先看效果再应用",
          screen: "内容详情 · 驱魔师",
          desc: "作品以圆形大图成为视觉中心，名称、标签与收藏、应用操作按照决策顺序排列。",
          decision: "圆形预览对应设备屏幕形态，让用户在点击应用前建立准确预期。",
        },
        {
          image: "app-26.webp",
          title: "从灵感到我的屏幕",
          screen: "我的屏幕 · 应用后",
          desc: "完成应用后回到设备主页，用户在熟悉的设备上下文中看到当前预设，并可继续切换或编辑。",
          decision: "浏览、收藏与应用共享同一套操作语言，内容价值最终落到「我的设备」上。",
        },
      ],
    },
  ];

  const navMount = document.querySelector("#screens-nav");
  const groupsMount = document.querySelector("#screens-groups");
  const searchInput = document.querySelector("#screens-search");
  const clearSearch = document.querySelector("#screens-clear");
  const resultCount = document.querySelector("#screens-visible-count");
  const emptyState = document.querySelector("#screens-empty");
  const resetGallery = document.querySelector("#screens-empty-clear");
  const flatScreens = [];
  const navParts = [];
  const groupParts = [];
  const normalize = value =>
    String(value).normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ").trim();
  const padNumber = value => String(value).padStart(2, "0");

  screenGroups.forEach(group => {
    const cards = group.items
      .map(([title, file]) => {
        const index = flatScreens.length;
        flatScreens.push({
          title,
          file,
          group: group.title,
          groupId: group.id,
          searchText: normalize(`${title} ${file} ${group.title} ${group.en}`),
        });
        return `<button class="screen-card" type="button" data-screen-index="${index}" aria-label="查看 ${title} 大图"><span class="screen-frame"><img src="assets/ui-work/screens/${file}" width="750" height="1624" alt="${title}" loading="lazy"></span><span class="screen-meta"><span>${title}</span><small>${String(index + 1).padStart(2, "0")}</small></span></button>`;
      })
      .join("");
    navParts.push(
      `<button class="screens-filter" type="button" data-filter="${group.id}" aria-pressed="false">${group.title}<b>${padNumber(group.items.length)}</b></button>`
    );
    groupParts.push(
      `<section class="screens-group" id="screens-${group.id}" data-group-id="${group.id}"><header class="screens-group-head"><div><span class="s-index">CHAPTER ${group.index}</span><h3>${group.title}<small>${group.en}</small></h3></div><p>${group.desc}</p><span class="screens-count">${padNumber(group.items.length)} Screens</span></header><div class="screens-grid reveal">${cards}</div></section>`
    );
  });

  navParts.unshift(
    `<button class="screens-filter is-active" type="button" data-filter="all" aria-pressed="true">全部<b>${padNumber(flatScreens.length)}</b></button>`
  );
  navMount.innerHTML = navParts.join("");
  groupsMount.innerHTML = groupParts.join("");

  const cards = [...groupsMount.querySelectorAll(".screen-card")];
  const filterButtons = [...navMount.querySelectorAll(".screens-filter")];
  const groupElements = new Map(
    screenGroups.map(group => [group.id, groupsMount.querySelector(`[data-group-id="${group.id}"]`)])
  );
  const dialog = document.querySelector("#screen-dialog");
  const dialogImage = document.querySelector("#screen-dialog-image");
  const dialogGroup = document.querySelector("#screen-dialog-group");
  const dialogTitle = document.querySelector("#screen-dialog-title");
  const dialogCount = document.querySelector("#screen-dialog-count");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let activeFilter = "all";
  let visibleIndexes = flatScreens.map((_, index) => index);
  let currentScreen = 0;

  const showScreen = index => {
    currentScreen = (index + flatScreens.length) % flatScreens.length;
    const item = flatScreens[currentScreen];
    const visiblePosition = Math.max(0, visibleIndexes.indexOf(currentScreen));
    dialogImage.src = `assets/ui-work/screens/${item.file}`;
    dialogImage.alt = item.title;
    dialogGroup.textContent = item.group;
    dialogTitle.textContent = item.title;
    dialogCount.textContent = `${padNumber(visiblePosition + 1)} / ${padNumber(visibleIndexes.length)}`;
  };

  const stepScreen = direction => {
    if (!visibleIndexes.length) return;
    const position = Math.max(0, visibleIndexes.indexOf(currentScreen));
    const nextPosition = (position + direction + visibleIndexes.length) % visibleIndexes.length;
    showScreen(visibleIndexes[nextPosition]);
  };

  const applyFilters = ({ scrollToGroup = false } = {}) => {
    const query = normalize(searchInput.value);
    const terms = query.split(" ").filter(Boolean);
    let visibleCount = 0;
    visibleIndexes = [];

    screenGroups.forEach(group => {
      const groupMatchesFilter = activeFilter === "all" || activeFilter === group.id;
      let groupVisible = 0;
      flatScreens.forEach((item, index) => {
        if (item.groupId !== group.id) return;
        const matches = groupMatchesFilter && terms.every(term => item.searchText.includes(term));
        cards[index].hidden = !matches;
        if (!matches) return;
        visibleIndexes.push(index);
        visibleCount += 1;
        groupVisible += 1;
      });
      const groupElement = groupElements.get(group.id);
      groupElement.hidden = groupVisible === 0;
      groupElement.querySelector(".screens-count").textContent =
        groupVisible === group.items.length
          ? `${padNumber(groupVisible)} Screens`
          : `${padNumber(groupVisible)} / ${padNumber(group.items.length)} Screens`;
    });

    resultCount.textContent = padNumber(visibleCount);
    clearSearch.hidden = searchInput.value.length === 0;
    emptyState.hidden = visibleCount !== 0;

    if (scrollToGroup) {
      const target =
        activeFilter === "all"
          ? groupsMount.querySelector(".screens-group:not([hidden])")
          : groupElements.get(activeFilter);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
        });
      }
    }
  };

  cards.forEach(card => {
    card.addEventListener("click", () => {
      showScreen(Number(card.dataset.screenIndex));
      if (!dialog.open) dialog.showModal();
    });
  });
  dialog.querySelector(".screen-dialog-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".screen-dialog-nav.prev").addEventListener("click", () => stepScreen(-1));
  dialog.querySelector(".screen-dialog-nav.next").addEventListener("click", () => stepScreen(1));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  document.addEventListener("keydown", event => {
    if (!dialog.open) return;
    if (event.key === "ArrowLeft") stepScreen(-1);
    if (event.key === "ArrowRight") stepScreen(1);
  });

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filter;
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      applyFilters({ scrollToGroup: true });
    });
  });
  searchInput.addEventListener("input", () => applyFilters());
  searchInput.addEventListener("search", () => applyFilters());
  searchInput.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !searchInput.value) return;
    event.preventDefault();
    searchInput.value = "";
    applyFilters();
  });
  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    applyFilters();
    searchInput.focus();
  });
  resetGallery.addEventListener("click", () => {
    searchInput.value = "";
    activeFilter = "all";
    filterButtons.forEach(button => {
      const active = button.dataset.filter === "all";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    applyFilters({ scrollToGroup: true });
    searchInput.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || dialog.open) return;
    if (event.target.closest("input, textarea, select, [contenteditable='true']")) return;
    event.preventDefault();
    searchInput.focus();
    searchInput.select();
  });
  applyFilters();

  const walkthrough = document.querySelector("#walkthrough");
  if (walkthrough) {
    const tabList = walkthrough.querySelector(".walkthrough-tabs");
    const tabs = [...walkthrough.querySelectorAll(".walkthrough-tab")];
    const panel = walkthrough.querySelector("#walkthrough-panel");
    const image = walkthrough.querySelector("#walkthrough-image");
    const flowEn = walkthrough.querySelector("#walkthrough-flow-en");
    const total = walkthrough.querySelector("#walkthrough-total");
    const screenName = walkthrough.querySelector("#walkthrough-screen-name");
    const stepCount = walkthrough.querySelector("#walkthrough-step-count");
    const stepTitle = walkthrough.querySelector("#walkthrough-step-title");
    const stepDesc = walkthrough.querySelector("#walkthrough-step-desc");
    const decision = walkthrough.querySelector("#walkthrough-decision");
    const stepsList = walkthrough.querySelector("#walkthrough-steps");
    const progressBar = walkthrough.querySelector("#walkthrough-progress-bar");
    const prevButton = walkthrough.querySelector("#walkthrough-prev");
    const nextButton = walkthrough.querySelector("#walkthrough-next");
    let flowIndex = 0;
    let stepIndex = 0;

    const renderStepButtons = flow => {
      stepsList.innerHTML = flow.steps
        .map((step, index) => {
          const active = index === stepIndex;
          const current = active ? ' aria-current="step"' : "";
          return `<li><button class="${active ? "is-active" : ""}" type="button" data-step-index="${index}"${current}><b>${String(index + 1).padStart(2, "0")}</b><span>${step.title}</span></button></li>`;
        })
        .join("");
    };

    const renderWalkthroughStep = animate => {
      const flow = flows[flowIndex];
      const step = flow.steps[stepIndex];
      const isLast = stepIndex === flow.steps.length - 1;
      walkthrough.style.setProperty("--walk-accent", flow.accent);
      flowEn.textContent = flow.en;
      total.textContent = String(flow.steps.length);
      image.src = `assets/ui-work/screens/${step.image}`;
      image.alt = `${flow.label} · ${step.screen}`;
      screenName.textContent = step.screen;
      stepCount.textContent = `${String(stepIndex + 1).padStart(2, "0")} / ${String(flow.steps.length).padStart(2, "0")}`;
      stepTitle.textContent = step.title;
      stepDesc.textContent = step.desc;
      decision.textContent = step.decision;
      progressBar.style.width = `${((stepIndex + 1) / flow.steps.length) * 100}%`;
      prevButton.disabled = stepIndex === 0;
      nextButton.textContent = isLast ? "重新体验 ↺" : "下一步 →";
      stepsList.querySelectorAll("button").forEach((button, index) => {
        const active = index === stepIndex;
        button.classList.toggle("is-active", active);
        button.classList.toggle("is-done", index < stepIndex);
        if (active) button.setAttribute("aria-current", "step");
        else button.removeAttribute("aria-current");
      });
      if (animate) {
        image.classList.remove("is-swapping");
        void image.offsetWidth;
        image.classList.add("is-swapping");
      }
    };

    const selectFlow = index => {
      flowIndex = (index + flows.length) % flows.length;
      stepIndex = 0;
      tabs.forEach((tab, tabIndex) => {
        const active = tabIndex === flowIndex;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
      });
      panel.setAttribute("aria-labelledby", tabs[flowIndex].id);
      panel.dataset.activeFlow = String(flowIndex);
      renderStepButtons(flows[flowIndex]);
      renderWalkthroughStep(true);
    };

    const selectStep = index => {
      const flow = flows[flowIndex];
      stepIndex = Math.max(0, Math.min(flow.steps.length - 1, index));
      renderWalkthroughStep(true);
    };

    tabs.forEach(tab => {
      tab.addEventListener("click", () => selectFlow(Number(tab.dataset.flow)));
    });
    tabList.addEventListener("keydown", event => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const current = tabs.indexOf(document.activeElement);
      const next =
        event.key === "Home"
          ? 0
          : event.key === "End"
            ? tabs.length - 1
            : (current + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus();
      selectFlow(next);
    });
    stepsList.addEventListener("click", event => {
      const button = event.target.closest("button[data-step-index]");
      if (button) selectStep(Number(button.dataset.stepIndex));
    });
    prevButton.addEventListener("click", () => selectStep(stepIndex - 1));
    nextButton.addEventListener("click", () => {
      const flow = flows[flowIndex];
      selectStep(stepIndex === flow.steps.length - 1 ? 0 : stepIndex + 1);
    });

    renderStepButtons(flows[flowIndex]);
    renderWalkthroughStep(false);
  }

  const hierarchySteps = [...document.querySelectorAll(".hierarchy-step")];
  hierarchySteps.forEach(step => {
    step.addEventListener("click", () => {
      const wasActive = step.classList.contains("is-active");
      hierarchySteps.forEach(item => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      if (!wasActive) {
        step.classList.add("is-active");
        step.setAttribute("aria-pressed", "true");
      }
    });
  });

  const flowNodes = [...document.querySelectorAll(".flow-node")];
  flowNodes.forEach(node => {
    node.addEventListener("click", () => {
      const wasActive = node.classList.contains("is-active");
      flowNodes.forEach(item => {
        item.classList.remove("is-active");
        item.setAttribute("aria-pressed", "false");
      });
      if (!wasActive) {
        node.classList.add("is-active");
        node.setAttribute("aria-pressed", "true");
      }
    });
  });

  const reveals = [...document.querySelectorAll(".reveal")];
  if (
    matchMedia("(prefers-reduced-motion: reduce)").matches ||
    !("IntersectionObserver" in window)
  ) {
    reveals.forEach(element => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
  );
  reveals.forEach(element => observer.observe(element));
})();

// Scale the original artboards, keeping detailed screens readable on narrow devices.
(() => {
  function resize(slide) {
    const width = slide.clientWidth;
    const boardWidth = width < 768 ? 960 : width;
    slide.style.setProperty('--aj-scale', boardWidth / 1920);
    slide.style.setProperty('--aj-height', (boardWidth * 1080 / 1920) + 'px');
  }
  const observer = new ResizeObserver(entries => entries.forEach(entry => resize(entry.target)));
  document.querySelectorAll('.aj-slide').forEach(slide => {
    resize(slide);
    observer.observe(slide);
  });
})();
(() => {
  const hero = document.querySelector('.hero');
  const title = hero && hero.querySelector('h1');
  if (!hero || !title) return;
  const words = [];
  for (const node of [...title.childNodes]) {
    if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) continue;
    const fragment = document.createDocumentFragment();
    for (const piece of node.textContent.split(/(\s+)/)) {
      if (!piece.trim()) { fragment.append(document.createTextNode(piece)); continue; }
      const span = document.createElement('span');
      span.textContent = piece;
      span.className = 'hero-word';
      fragment.append(span);
      words.push(span);
    }
    node.replaceWith(fragment);
  }
  words.push(...title.querySelectorAll('span:not(.hero-word)'));
  function clear() {
    hero.classList.remove('revealing');
    words.forEach(word => word.classList.remove('hovered'));
  }
  hero.addEventListener('pointermove', event => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty('--reveal-x', (event.clientX - rect.left) + 'px');
    hero.style.setProperty('--reveal-y', (event.clientY - rect.top) + 'px');
    hero.classList.add('revealing');
    words.forEach(word => {
      const box = word.getBoundingClientRect();
      word.classList.toggle('hovered', event.clientX >= box.left - 20 && event.clientX <= box.right + 20 && event.clientY >= box.top - 20 && event.clientY <= box.bottom + 20);
    });
  }, { passive:true });
  hero.addEventListener('pointerleave', clear);
  hero.addEventListener('pointerup', event => { if (event.pointerType !== 'mouse') clear(); });
})();
(() => {
  const hero = document.querySelector('.hero');
  const title = hero && hero.querySelector('h1');
  if (!hero || !title || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-particle-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  hero.append(canvas);
  const ctx = canvas.getContext('2d');
  const source = document.createElement('canvas');
  const sourceCtx = source.getContext('2d', {willReadFrequently:true});
  let particles = [], running = false, last = 0, pointer = null;

  function rebuild() {
    const rect = hero.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = source.width = Math.round(rect.width * dpr);
    canvas.height = source.height = Math.round(rect.height * dpr);
    sourceCtx.clearRect(0, 0, source.width, source.height);
    const titleStyle = getComputedStyle(title);
    sourceCtx.font = titleStyle.fontWeight + ' ' + (parseFloat(titleStyle.fontSize) * dpr) + 'px ' + titleStyle.fontFamily;
    sourceCtx.textBaseline = 'alphabetic';
    for (const word of title.querySelectorAll('span')) {
      const bounds = word.getBoundingClientRect();
      const style = getComputedStyle(word);
      sourceCtx.fillStyle = style.color;
      const lineHeight = parseFloat(titleStyle.lineHeight) || parseFloat(titleStyle.fontSize) * 1.2;
      const metrics = sourceCtx.measureText(word.textContent);
      const baseline = (bounds.top - rect.top) * dpr + (metrics.fontBoundingBoxAscent || parseFloat(titleStyle.fontSize) * dpr * .8);
      sourceCtx.fillText(word.textContent, (bounds.left - rect.left) * dpr, baseline);
    }
    const pixels = sourceCtx.getImageData(0, 0, source.width, source.height).data;
    const cell = Math.max(3, Math.round(3 * dpr));
    particles = [];
    for (let y = 0; y < source.height; y += cell) {
      for (let x = 0; x < source.width; x += cell) {
        const i = (y * source.width + x) * 4;
        if (pixels[i + 3] < 110) continue;
        particles.push({x,y,ox:0,oy:0,vx:0,vy:0,life:0,color:'rgb('+pixels[i]+','+pixels[i+1]+','+pixels[i+2]+')'});
      }
    }
    canvas.dataset.cell = cell;
    canvas.dataset.dpr = dpr;
  }
  function frame(time) {
    const dt = Math.min((time - (last || time)) / 16.67, 3);
    last = time;
    const dpr = Number(canvas.dataset.dpr);
    const cell = Number(canvas.dataset.cell);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let active = false;
    for (const p of particles) {
      if (pointer) {
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const radius = 105 * dpr;
        if (distance < radius) {
          const force = (1 - distance / radius) * .9 * dpr;
          p.vx += (dx / (distance || 1) * 2 + pointer.vx * .07) * force;
          p.vy += (dy / (distance || 1) * 2 + pointer.vy * .07) * force;
          p.life = Math.min(1, p.life + .12 * dt);
        }
      }
      p.life = Math.max(0, p.life - .025 * dt);
      const spring = .025 + (1 - p.life) * .07;
      p.vx = (p.vx - p.ox * spring * dt) * Math.pow(.86, dt);
      p.vy = (p.vy - p.oy * spring * dt) * Math.pow(.86, dt);
      p.ox += p.vx * dt; p.oy += p.vy * dt;
      if (Math.abs(p.ox) + Math.abs(p.oy) + Math.abs(p.vx) + Math.abs(p.vy) > .4) active = true;
      ctx.fillStyle = p.color;
      ctx.fillRect(p.x + p.ox, p.y + p.oy, cell, cell);
    }
    pointer = null;
    if (active) requestAnimationFrame(frame);
    else { running = false; last = 0; title.classList.remove('particle-active'); ctx.clearRect(0,0,canvas.width,canvas.height); }
  }
  let previous = null;
  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect(), titleBounds = title.getBoundingClientRect();
    const near = event.clientX >= titleBounds.left - 110 && event.clientX <= titleBounds.right + 110 && event.clientY >= titleBounds.top - 110 && event.clientY <= titleBounds.bottom + 110;
    if (!near) { previous = null; return; }
    if (!running) { rebuild(); title.classList.add('particle-active'); running = true; requestAnimationFrame(frame); }
    const dpr = Number(canvas.dataset.dpr), x = (event.clientX - bounds.left) * dpr, y = (event.clientY - bounds.top) * dpr;
    pointer = {x,y,vx:previous ? (x-previous.x)/dpr : 0,vy:previous ? (y-previous.y)/dpr : 0};
    previous = {x,y};
  }, {passive:true});
  hero.addEventListener('pointerleave', () => { previous = null; pointer = null; });
  window.addEventListener('resize', () => { if (running) { running = false; title.classList.remove('particle-active'); ctx.clearRect(0,0,canvas.width,canvas.height); } });
})();
document.querySelector('.system-cta')?.addEventListener('click', () => {
  try { localStorage.setItem('aj-theme', 'light'); } catch (_) {}
});
(() => {
  const button = document.querySelector('.portfolio-language');
  if (!button) return;
  const translations = {
    'Nong Xiansong':'农显松',
    'Intelligence':'智能',
    'Project':'项目',
    'Web':'网页',
    'Design':'设计',
    'Portfolio':'作品集',
    'Get Started':'进入系统',
    'USER PERSONA & SCENARIO':'用户画像与使用场景',
    'USER SURVEY':'用户调研',
    'WOW MOMENTS':'惊喜时刻',
    'INTERFACE DESIGN':'界面设计',
    'INTERFACE':'界面展示',
    'WORKFLOW':'工作流程',
    'LOGO DESIGN':'标志设计',
    'COLOR':'色彩',
    'Dark & Light':'深色与浅色',
    'Thanks For Watching':'感谢观看',
    'The Smart Evidence Hub':'智能证据中心',
    'The Connections & Timeline':'关系与时间线',
    'Every conclusion, fully traceable.':'每个结论，均可追溯。',
    'Efficiency you can actually see.':'效率提升，看得见。',
    'Closed-loop flow, never backlogged':'闭环流程，不再积压',
    'The more you use it, the more it knows your team.':'使用越多，越了解你的团队。',
    'Four panels, one click':'一键联动四个面板',
    'Status at a glance':'状态一目了然',
    'Every record sourced':'每条记录均有来源'
  };
  Object.assign(translations, {
    'Web Design':'网页设计','Portfolio':'作品集','SYSTEM DESIGN':'系统设计','Introduce':'项目介绍',
    'From scattered materials to clear actions.':'化零散材料为清晰行动。',
    'Break down information silos by automatically bringing documents, images, and communication records into a single work context. AI-assisted organization and source tracing make every piece of material locatable and verifiable; once confirmed through human review, it connects directly to task assignment and collaborative feedback—turning scattered raw records into validated, reusable team knowledge.':'自动汇集文档、图片和通信记录，打破信息孤岛。借助 AI 整理与来源追溯，每份材料都可定位、可核验；经人工确认后，直接关联任务分派和协作反馈，将零散记录转化为可复用的团队知识。',
    'Workspace insights':'工作台洞察','Across scattered records,':'零散记录中有','sources, awaiting your verification.':'份来源等待核验。','Lin Yan':'林燕',
    'At 8:30 AM, the homepage reads: “1 AJ overdue, 2 due today.”':'早上 8:30，首页显示：“1 个AJ已逾期，2 个今日到期。”',
    'He opens AJ-022 — the timeline auto-flags a conflict: the record shows the subject at Location A at 9 AM, but the track shows Location B.':'他打开 AJ-022，时间线自动标记一处冲突：记录显示对象上午 9 点在地点 A，轨迹却显示在地点 B。',
    'He taps the marker; a glass panel slides out with the source material and an AI tip to verify the time zone.':'他点击标记，玻璃面板展开，显示原始材料和核对时区的 AI 提示。',
    'Then he asks: “Who did they contact most?” The graph highlights two names, pulsing the connection lines.':'接着他询问：“他联系谁最多？”关系图高亮两个名字，连接线随之闪动。',
    'Ten minutes in, he knows who to follow up with, what material to gather, and where the key clue is.':'十分钟后，他已清楚需要跟进谁、收集什么材料，以及关键线索在哪里。',
    'PAIN':'痛点','POINTS':'','GAIN':'收益','When AJ Operators Are Buried in Data':'当AJ处理人员被数据淹没',
    'With multiple AJs running in parallel, progress, deadlines, and to-dos are all tracked mentally.':'多个AJ并行，进度、期限和待办事项全靠记忆跟踪。',
    'Relationship graphs are static slides—non-clickable and non-traceable.':'关系图只是静态页面，无法点击或追溯。',
    'Core Conflict: The system helps users store evidence, but fails to help them connect evidence or point them in the right direction.':'核心矛盾：系统帮助用户存储证据，却无法帮助他们关联证据或指引分析方向。',
    'One screen, full view.':'一屏掌握全局。','Timeline, network map, and evidence chain for every AJ — all in one place, no more jumping across five systems.':'AJ的时间线、关系网络和证据链汇聚一处，无需在多个系统间切换。',
    'Conflicts auto-flagged.':'自动标记冲突。','When a record says Location A but the track shows Location B, the system highlights the mismatch instantly — no manual scanning needed.':'当记录与轨迹中的地点不一致时，系统立即标出差异，无需人工逐条检查。',
    'Your to-do list, served ready.':'待办事项自动备好。','Priorities auto-ranked by urgency; one click takes you straight to the evidence.':'按紧急程度自动排序，一键直达相关证据。',
    'Wow Moments':'产品亮点','Hidden links surface automatically.':'自动发现隐藏关联。','Cross-AJ connections you would never spot manually — surfaced in seconds.':'人工难以发现的跨AJ关联，数秒内即可呈现。',
    'Spatiotemporal co-occurrence alerts.':'时空伴随提醒。','The system flags when two subjects appear in the same place at the same critical window.':'当两个对象在关键时间出现在同一地点时，系统自动提醒。',
    'Ask naturally, get answers with proof.':'自然提问，答案有据。','“Who did they contact most?” — names, frequencies, and one-click source evidence.':'“他联系谁最多？”查看姓名、频次，并一键追溯证据。',
    'Multimodal evidence, instantly locatable.':'多模态证据，即时定位。','Jump to the exact timestamp in an audio file or the precise page in a scanned document.':'直接跳转到音频中的具体时间或扫描件中的对应页。',
    'Traceable, interactive proof chains.':'可交互、可追溯的证据链。','Click any node to peel back layers — source material, capture time, confidence score — all the way down.':'点击节点逐层查看原始材料、采集时间和置信度。',
    'AI-Assisted Status Dashboard':'AI 辅助状态看板','Due soon · Needs attention':'即将到期 · 需要关注','Awaiting feedback':'待反馈','Assigned to me':'分配给我','Awaiting analysis':'待分析','In progress':'进行中',
    'Team workload':'团队工作量','Over 10 items indicates overload':'超过 10 项表示超负荷','Today’s tasks':'今日任务','Time-zone field missing':'缺少时区字段','Source fields need completion':'来源字段待补充','Region AJ category heatmap':'区域AJ类别热力图','AI Hypothesis quality':'AI 假设质量',
    '● Confirm':'● 确认','● Reject':'● 驳回','● Request sources':'● 补充来源','Last 30 days':'最近 30 天','REGIONAL LEAD':'区域负责人','TEAM LEAD':'团队负责人','AI REVIEWER':'AI 审核员',
    'QUANTITATIVE USER RESEARCH':'用户定量研究','Intelligent Analysis Suggestion Adoption Rate':'智能分析建议采纳率','Time to Verify a Single Inference':'单条推断核验时间','Cross-Event Relationship Discovery Rate':'跨事件关系发现率','Temporal Inconsistency Detection Rate':'时间不一致检测率','Source Material Traceability Success Rate':'原始材料追溯成功率',
    'ROADMAP':'产品路线图','AI Enablement':'AI 赋能','Timeline':'时间线','Verify':'核验','Path':'路径','Chat':'对话','Report':'报告','AJ':'AJ','List':'列表','Detail':'详情','Evidence':'证据','Upload':'上传','Chain':'证据链','Network':'关系网络','Graph':'关系图','Map':'地图','Summary':'摘要','Mine':'挖掘','Team':'团队','Assign':'分派','Track':'跟踪',
    'Phase 1':'阶段 1','Phase 2':'阶段 2','Phase 3':'阶段 3','Phase 4':'阶段 4','Phase 5':'阶段 5',
    'AJ — Semantic Search & Risk Ranking':'AJ — 语义搜索与风险排序','Evidence — Gap Detection & Conflict Flagging':'证据 — 缺漏检测与冲突标记','Network — Pattern Mining & Hidden Links':'关系网络 — 模式挖掘与隐藏关联','AI — Conversational Filter & Intelligent Digest':'AI — 对话筛选与智能摘要','Team — Workload Balancing & Skill Matching':'团队 — 工作量均衡与技能匹配',
    'Natural language search. Type what you need; AI ranks results by urgency and evidence gaps, not just metadata.':'自然语言搜索。输入需求，AI 综合紧急程度和证据缺漏排序。',
    'Filter by integrity, not file type. Auto-tags missing sources and timeline conflicts in one click.':'按完整性筛选，一键标记缺失来源和时间线冲突。',
    'Query relationships in plain language. AI traverses the graph to surface hidden paths and indirect connections manual filters miss.':'用自然语言查询关系，AI 遍历关系图，发现隐藏路径和间接关联。',
    'Ask naturally, get ranked shortlists. AI synthesizes urgency, workload, and risk into actionable priorities.':'自然提问并获得排序结果，AI 综合紧急程度、工作量和风险生成行动优先级。',
    'Balance by capacity and expertise, not just availability. Data-driven allocation that prevents bottlenecks before they form.':'结合工作容量与专业能力分配任务，提前避免瓶颈。'
  });
  Object.assign(translations, {
    'Ingest':'导入','Analysis':'分析','AI Engine':'AI 引擎','Assume':'假设','Hypothesis':'假设','Decide':'决策','Human Review':'人工审核','Decision':'决策','Reject':'驳回','Optimization':'优化','Training Set':'训练集','Fact Base':'事实库','Confirm':'确认','Audit':'审计','Supplement':'补充材料','Pass':'通过','Fail':'未通过','Need more':'需要补充','Learn':'学习','Re-ingest':'重新导入',
    'AI Assistant':'AI 助手','Chat history':'聊天记录','Material':'材料','People':'人员','Task':'任务','Build timeline':'生成时间线','Compare sources':'比对来源','Intake quality check':'入库质量检查','Review plan':'审核计划','Progress report':'进度报告','Ask about materials, Team workflow, timelines or progress reports...':'询问材料、团队流程、时间线或进度报告……','Source-assisted':'来源辅助','Send':'发送',
    'Dimension':'维度','Traditional Big Data':'传统大数据','Trendy AI Apps':'常见 AI 应用','AJ Intelligence':'AJ 智能系统','Data Role':'数据角色','Store data, run reports, humans find patterns on their own':'存储数据并生成报告，由人自行发现规律','Generate answers directly, humans copy-paste':'直接生成答案，人工复制粘贴','Event as the root — evidence chains form automatically':'以事件为根节点，自动形成证据链',
    'AI Positioning':'AI 定位','No AI, or statistics only':'无 AI，或仅做统计','Direct conclusions (black box)':'直接给出结论（黑箱）','Hypotheses only with confidence + citation; counts only after human confirm':'仅提出附置信度和引用的假设，经人工确认后才生效',
    'Cost of Error':'出错代价','Bad data — humans take the blame':'数据有误，由人承担责任','Hallucination: no one accountable, hard to trace':'AI 幻觉难追溯，责任不清','Errors intercepted at the human gate, rejections auto-reflow to training':'人工关口拦截错误，驳回结果自动回流训练',
    'Human-Machine':'人机协作','Humans hunt for data (dashboard)':'人主动寻找数据（看板）','AI does the work (full automation)':'AI 完全代劳（全自动）','AI pushes tasks, humans make the call (navigator)':'AI 推送任务，由人作判断（导航员）','Knowledge':'知识','Accumulation':'积累','Data piles up — experience walks out the door':'数据不断堆积，经验随人员流失','Use and discard — model never evolves for you':'用完即弃，模型无法持续成长','Every confirm / reject flows back — the model learns you over time':'每次确认或驳回都回流，让模型持续学习',
    'AI produces hypotheses only — each with a confidence score and citation. Nothing enters the fact base without human confirmation. No black box, only verifiable analysis.':'AI 仅提出带置信度和来源的假设，未经人工确认不会进入事实库。每项分析都可核验。',
    'Verifying a single inference drops from':'单条推断核验时间从','minutes to':'分钟缩短至','seconds; cross-event association discovery rises from':'秒；跨事件关联发现率从','to':'提升至',
    'Discover → analyze → feedback → resolve, with automatic audit trails at every step; overdue risks flagged in advance, tasks pushed by urgency.':'发现 → 分析 → 反馈 → 解决，每一步自动留痕；提前提示逾期风险，按紧急程度推送任务。',
    'ASK AI':'询问 AI','to make every lead clear':'让每条线索清晰可见','The more you ask, the':'问得越多，系统','smarter':'越智能','it gets':'',
    'Every confirmation and rejection is remembered, sharpening future answers.':'每次确认与驳回都会被记录，让未来的回答更加精准。','Conversational queries':'对话式查询','Ask in plain language — get answers across material and people.':'用自然语言提问，跨材料和人员获取答案。','Every answer, traceable':'每个答案都有据可查','Each response carries source records and confidence — one click to verify.':'每条回答附有来源和置信度，一键即可核验。','AI proposes, you decide':'AI 提议，由你决策','Hypotheses and facts stay visually separated — you make the call.':'假设与事实清晰区分，最终由你判断。','Intelligent digest':'智能摘要','One click summarizes a person\'s contacts, movements, and connections — no more scrolling.':'一键汇总人员的联系、行踪和关联，无需反复翻阅。',
    'OPERATOR':'AJ处理员','REGIONAL CHIEF':'区域负责人','Every human confirmation and rejection feeds back into training — the model evolves with your operations. Knowledge stays with the organization, not with individuals.':'每次人工确认或驳回都会反馈至训练，让模型随业务持续进化。知识留在组织，而非个人手中。',
    'AJ → People → Contact details → Timeline.':'AJ → 人员 → 联系方式 → 时间线。','Clicking any event or related person instantly refreshes the connected people, contact methods, and activity records on the right, with evidence IDs and sources automatically attached.':'点击任一事件或关联人员，右侧的关联人员、联系方式和活动记录即时刷新，并自动附上证据编号及来源。','Its strength: the AJ acts as the root object linking fragmented information, enabling drill-down verification from event to detail on a single screen — no more jumping back and forth between pages.':'AJ作为根对象串联零散信息，在同一页面即可从事件逐层核验至细节。',
    'AJ → people → contacts → timeline, all refreshed together.':'AJ → 人员 → 联系方式 → 时间线，所有面板同步刷新。','Progress and due-date flags on every AJ — nothing slips.':'每个AJ的进度和到期状态一目了然。','Timeline entries carry evidence IDs — verify with one click.':'时间线记录附有证据编号，一键核验。',
    'The Smart Evidence Hub consolidates multi-source materials — profiles, travel records, and location trails — into standardized cards, with category filters and batch review submission. Each card carries a source ID and verification status, with an explicit note that a single record does not confirm travel or presence. Its strength: fragmented materials become uniform, clearly-labeled cards, making verification transparent at a glance.':'智能证据中心将人物档案、出行记录和位置轨迹等多源材料整理为标准化卡片，支持分类筛选和批量送审。每张卡片标注来源编号与核验状态，并明确提示单条记录不能直接证明行程或在场。零散材料因此变得统一、清晰，核验状态一目了然。',
    'Social　 EV-1404':'社交　 EV-1404','Call　 EV-1405':'通话　 EV-1405','Social　 EV-1406':'社交　 EV-1406','Zhang San':'张三','Li Si':'李四','Wang Wu':'王五','Chen Chen':'陈晨','Weibo · Post snapshot':'微博 · 帖子快照','▱ 3 recorded comments':'▱ 已记录 3 条评论','Account ownership and content verification are recorded separately':'账号归属与内容核验分别记录','View details ↗':'查看详情 ↗','Person details ↗':'人员详情 ↗','Recipient · 139****0821':'接收方 · 139****0821','Outgoing · Connected':'呼出 · 已接通','Synthetic demo audio · Playback with segment transcripts':'合成演示音频 · 支持分段转写播放',
    'The Connections & Timeline page places a subject at the visual center and organizes scattered records into five dimensions — contact network, transactions, time & movement, affiliations, and linked AJs.':'关系与时间线页面以对象为中心，将零散记录整理为联系人网络、交易、时间与行踪、所属关系和关联AJ五个维度。','Clicking any dimension opens an AI analysis panel showing linked entity counts, source records, and pending-verification notes: solid lines indicate record-backed connections, while dashed lines mark unverified hypotheses.':'点击任一维度可打开 AI 分析面板，查看关联实体数、来源记录和待核验说明。实线表示有记录支持的关联，虚线表示尚未核实的假设。','Its strength: complex relationships become visible at a glance, with every link clearly labeled as either confirmed or pending — keeping every insight traceable and transparent.':'复杂关系一目了然，每条连接均标注为已确认或待核验，让分析透明且可追溯。',
    'Connect':'连接','Collaborate':'协作','Frosted Light':'浅色磨砂','Obsidian':'黑曜深色','UI(User Interface)':'UI（用户界面）','UX(User Experience)':'UX（用户体验）',
    'A and J intertwine as a 3D glass ribbon, forming an inseparable whole. The closed-loop structure symbolizes the cycle of “Discover → Analyze → Feedback → Resolve.” Transparent glass and blue-green gradients convey our promise: every inference is visible, every connection traceable. Blue for data and intelligence; green for safety and closure.':'A 与 J 以三维玻璃丝带交织成整体，闭环象征“发现 → 分析 → 反馈 → 解决”的循环。透明玻璃与蓝绿渐变传达每项推断可见、每条关联可追溯的理念。蓝色代表数据与智能，绿色代表安全与闭环。',
    'Built from the initials of AJ Intelligence. A for Analysis — data-driven decisions. J for Justice and Joint — connecting fragments to reveal the truth.':'标志源于 AJ Intelligence 的首字母。A 代表分析与数据驱动决策，J 代表正义与联结，将碎片信息串联以呈现真相。',
    'AJ Intelligence breaks data silos, weaving scattered profiles, communications, trajectories, and transactions into a traceable evidence chain. AI-assisted analysis + human confirmation: every inference evidence-based, every conclusion reviewable. Technology enhances judgment; it does not replace it.':'AJ 智能系统打破数据孤岛，将人物、通信、轨迹和交易编织成可追溯的证据链。AI 辅助分析并由人工确认，让每项推断有据、每个结论可审。技术增强判断，而非取代判断。'
  });
  Object.assign(translations, {
    'Smart AJ':'智能 AJ','INTELLIGENCE':'智能系统','Collapse sidebar':'收起侧栏','Workspace':'工作区','Overview':'总览','AJ Operations':'AJ处理','Smart Evidence Hub':'智能证据中心','Connections &':'关系与','Connections & Timeline':'关系与时间线','Management':'管理','Data Review':'数据审核','Audit Log':'审计日志','Access & Settings':'访问与设置','Search events, People, Evidence...':'搜索事件、人员、证据……','AJ Operator':'AJ处理员','Relationship graph':'关系图','Space-time view':'时空视图','Filter':'筛选','Locate':'定位','Search people, AJ, Place...':'搜索人员、AJ、地点……','RELATIONSHIP INTELLIGENCE':'关系分析','Start with records, Make connections clear.':'从记录出发，让关联清晰。','Fictional demo · AJ-024 · 16 visible entities':'虚构演示 · AJ-024 · 16 个可见实体','Time slice':'时间切片','Playback':'播放','Priority verification · Example':'优先核验 · 示例','Contact network':'联系人网络','People and accounts':'人员与账号','Transactions':'交易','Linked records':'关联记录','Time and movement':'时间与行踪','Places and times':'地点与时间','Affiliations':'所属关系','Linked AJ':'关联AJ',
    'Arrive tomorrow at 2 PM xxx, Verify first Appointment time. involving {Flagged term·01} must be checked against surrounding context.':'明天下午 2 点到达 xxx，请先核实预约时间。涉及的 {标记词·01} 需要结合上下文核查。',
    'Check tomorrow at 2 PM Appointment time. Understood, I will bring the handover checklist. Text · Voice · Video · transfers and more 11 message types':'确认明天下午 2 点的预约时间。收到，我会带上交接清单。包含文本、语音、视频、转账等 11 类消息。',
    '●　Verify xxx · On-site time and location record':'●　核验 xxx · 现场时间与位置记录','●　Verify P-018 · Participant account':'●　核验 P-018 · 参与人员账号','Zhang San　♧':'张三　♧'
  });
  Object.assign(translations, { 'user research':'用户研究', '08.09　　　　　　　　　08.24　　　　　　　　　09.07　 Fewer ░▒▓ More':'08.09　　　　　　　　　08.24　　　　　　　　　09.07　 较少 ░▒▓ 较多' });
  const textNodes = [];
  const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const original = node.nodeValue;
    if (Object.prototype.hasOwnProperty.call(translations, original.trim())) textNodes.push({node, original, zh:original.replace(original.trim(), translations[original.trim()])});
  }
  const heatLabels = [...document.querySelectorAll('.heat-label')];
  const heatChinese = ['场地纠纷','聚集事件','邻里问题','其他'];
  const heatEnglish = heatLabels.map(label => label.textContent);
  let chinese = false;
  button.addEventListener('click', () => {
    chinese = !chinese;
    textNodes.forEach(item => { item.node.nodeValue = chinese ? item.zh : item.original; });
    heatLabels.forEach((label, index) => { label.textContent = chinese ? heatChinese[index] : heatEnglish[index]; });
    const evidenceScreen = document.querySelector('[data-screen="12"] .aj-screen-image');
    if (evidenceScreen) evidenceScreen.src = chinese ? 'assets/system-design/evidence-zh.png' : 'assets/system-design/5a7be.optimized.jpg';
    const systemLink = document.querySelector('.system-cta');
    if (systemLink) systemLink.href = chinese ? 'systems/智能AJ系统-中文版.html' : 'systems/智能AJ系统.html';
    document.documentElement.lang = chinese ? 'zh-CN' : 'en';
    button.setAttribute('aria-label', chinese ? 'Switch to English' : '切换为中文');
    button.classList.toggle('is-chinese', chinese); button.setAttribute('aria-checked', String(chinese));
    window.dispatchEvent(new Event('resize'));
  });
})();
(() => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'back-to-top';
  button.setAttribute('aria-label', '返回顶部');
  button.title = '返回顶部';
  button.innerHTML = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 8h14M12 19V10m0 0L8 14m4-4 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  button.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}));
  document.body.append(button);
})();(() => {
  const card = document.querySelector('.insight-card');
  const label = card?.querySelector('.insight-label');
  const body = card?.querySelector('p');
  if (!label || !body) return;
  const labelText = [...label.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
  if (!labelText) return;
  const slides = [
    { en:['Workspace insights','Across scattered records,','11','sources, awaiting your verification.'], zh:['工作空间洞察','从分散的记录中，','11','项材料，等你核验。'] },
    { en:['New Evidence received','Assigned to your AJs,','8','traceable source records.'], zh:['新证据到达','你负责的 AJ 已有','8','条来源记录可追溯。'] },
    { en:['Cross AJ link reminder','Shared nodes need another look.','1','candidate link, awaiting confirmation.'], zh:['跨 AJ 关联提醒','共同节点，需要再看一眼。','1','项候选关联，尚待确认。'] }
  ];
  let index = 0, timer, paused = false;
  function render() {
    const slide = slides[index][document.documentElement.lang === 'zh-CN' ? 'zh' : 'en'];
    labelText.nodeValue = ' ' + slide[0] + ' ';
    body.replaceChildren(document.createTextNode(slide[1]), document.createElement('br'));
    const number = document.createElement('strong');
    number.textContent = slide[2];
    body.append(number, document.createTextNode(' ' + slide[3]));
  }
  const controls = document.createElement('div');
  controls.className = 'insight-controls';
  controls.setAttribute('aria-label', '卡片轮播');
  const previous = document.createElement('button');
  previous.type = 'button'; previous.className = 'insight-arrow-button'; previous.textContent = '←'; previous.setAttribute('aria-label','上一张');
  const dots = slides.map((_, n) => {
    const dot = document.createElement('button');
    dot.type = 'button'; dot.className = 'insight-dot'; dot.setAttribute('aria-label', '第 ' + (n + 1) + ' 张');
    dot.addEventListener('click', () => { moveTo(n); schedule(); });
    return dot;
  });
  const next = document.createElement('button');
  next.type = 'button'; next.className = 'insight-arrow-button'; next.textContent = '→'; next.setAttribute('aria-label','下一张');
  const count = document.createElement('span'); count.className = 'insight-count';
  controls.append(previous, ...dots, next, count);
  card.parentElement.append(controls);
  let animationToken = 0;
  function updateControls() {
    dots.forEach((dot, n) => { dot.classList.toggle('is-active', n === index); dot.setAttribute('aria-current', String(n === index)); });
    count.textContent = String(index + 1).padStart(2,'0') + ' / 03';
  }
  function moveTo(nextIndex) {
    if (nextIndex === index) return;
    const token = ++animationToken;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { index = nextIndex; render(); updateControls(); return; }
    const outgoing = card.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate(-35px,-14px) rotate(-3deg) scale(.97)',opacity:0}],{duration:260,easing:'ease-in',fill:'forwards'});
    outgoing.onfinish = () => {
      if (token !== animationToken) return;
      index = nextIndex; render(); updateControls(); outgoing.cancel();
      card.animate([{transform:'translate(38px,14px) rotate(2deg) scale(.97)',opacity:0},{transform:'translate(0,0) rotate(0)',opacity:1}],{duration:350,easing:'cubic-bezier(.22,1,.36,1)'});
    };
  }
  previous.addEventListener('click', () => { moveTo((index + slides.length - 1) % slides.length); schedule(); });
  next.addEventListener('click', () => { moveTo((index + 1) % slides.length); schedule(); });
  function schedule() {
    clearInterval(timer);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => {
      if (!paused && !document.hidden) moveTo((index + 1) % slides.length);
    }, 6000);
  }
  card.addEventListener('pointerenter', () => { paused = true; });
  card.addEventListener('pointerleave', () => { paused = false; });
  document.querySelector('.portfolio-language')?.addEventListener('click', () => { render(); schedule(); });
  render(); updateControls();
  schedule();
})();
(() => {
  const selectors = [
    '.research-intro > div', '.persona', '.research-row',
    '.survey-title', '.survey-list > div', '.survey-art', '.survey-cards article',
    '.overview-title', '.overview-main', '.overview-card', '.overview-tag', '.hypothesis',
    '.quantitative > *', '.roadmap-heading', '.roadmap-diagram', '.roadmap-cards article',
    '.workflow-title', '.workflow-chain', '.wf-branches', '.wf-supplement', '.wf-assistant', '.wf-table',
    '.eight-heading', '.eight-screen', '.eight-cards article',
    '.aj-nine .ask-title', '.aj-nine .ask-cards article', '.aj-ten .team-learning', '.aj-ten-detail',
    '.eleven-notes article', '.eleven-panels img',
    '[data-screen="12"] .aj-copy', '[data-screen="12"] .aj-screen-image', '[data-screen="12"] article',
    '[data-screen="13"] .aj-copy', '[data-screen="13"] .aj-screen-image',
'[data-screen="15"] .aj-artboard > div', '[data-screen="16"] .aj-artboard > div',
    '[data-screen="17"] h2'
  ];
  const targets = [...new Set(selectors.flatMap(selector => [...document.querySelectorAll(selector)]))];
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    }
  }, { threshold:0.12, rootMargin:'0px 0px -24px 0px' });
  targets.forEach((element, index) => {
    element.classList.add('reveal-on-scroll');
    element.style.setProperty('--reveal-delay', Math.min(index % 4 * 65, 195) + 'ms');
    observer.observe(element);
  });
})();
(() => {
  const chart = document.querySelector('.quant-visual');
  if (!chart || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  chart.classList.add('quant-animated');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      chart.classList.add('quant-start');
      observer.disconnect();
    }
  }, {threshold:.2});
  observer.observe(chart);
})();
(() => {
  const flow = document.querySelector('.roadmap-flow');
  if (!flow) return;
  const scan = document.createElement('div');
  scan.className = 'roadmap-scanner';
  scan.setAttribute('aria-hidden','true');
  for (let i = 0; i < 28; i++) {
    const dot = document.createElement('i');
    dot.style.setProperty('--y', ((i * 37) % 100) + '%');
    dot.style.setProperty('--x', ((i * 17) % 42 - 21) + 'px');
    dot.style.setProperty('--delay', (-(i % 9) * .23) + 's');
    dot.style.setProperty('--size', (1 + i % 3) + 'px');
    scan.append(dot);
  }
  flow.append(scan);
  if (!('IntersectionObserver' in window)) { flow.classList.add('scanning'); return; }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => flow.classList.toggle('scanning', entry.isIntersecting));
  }, {threshold:.2});
  observer.observe(flow);
})();
(() => {
  const divider = document.querySelector('.roadmap-flow .enablement');
  if (!divider) return;
  const particles = document.createElement('span');
  particles.className = 'divider-particles';
  particles.setAttribute('aria-hidden','true');
  for (let i = 0; i < 90; i++) {
    const dot = document.createElement('i');
    dot.style.setProperty('--x', (((i * 37) % 70) - 25) + 'px');
    dot.style.setProperty('--y', ((i * 53) % 100) + '%');
    dot.style.setProperty('--size', (1.5 + i % 3) + 'px');
    dot.style.setProperty('--delay', (-(i % 18) / 10) + 's');
    particles.append(dot);
  }
  divider.append(particles);
})();
(() => {
  const field = document.querySelector('.divider-particles');
  if (!field) return;
  field.replaceChildren();
  let seed = 13;
  const random = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  for (let i = 0; i < 650; i++) {
    const dot = document.createElement('i');
    const distance = Math.pow(random(), 2.2) * 125;
    dot.style.setProperty('--x', distance + 'px');
    dot.style.setProperty('--y', (random() * 100) + '%');
    dot.style.setProperty('--size', (.7 + random() * 2) + 'px');
    dot.style.setProperty('--delay', (-random() * 2) + 's');
    dot.style.setProperty('--alpha', String(.3 + .7 * (1 - distance / 125)));
    field.append(dot);
  }
})();
(() => {
  const stage = document.querySelector('.workflow-stage');
  const chain = stage?.querySelector('.workflow-chain');
  if (!stage || !chain || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  chain.classList.remove('reveal-on-scroll','reveal-visible');
  stage.querySelectorAll('.wf-branches,.wf-supplement').forEach(el => el.classList.remove('reveal-on-scroll','reveal-visible'));
  stage.classList.add('workflow-animated');
  chain.querySelectorAll('.wf-node').forEach((el, i) => el.style.setProperty('--wf-delay', (0.45 + i * .43) + 's'));
  chain.querySelectorAll('.wf-connector').forEach((el, i) => el.style.setProperty('--wf-delay', (0.15 + i * .43) + 's'));
  stage.querySelectorAll('.wf-branches span').forEach((el, i) => el.style.setProperty('--wf-delay', (1.9 + i * .35) + 's'));
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { stage.classList.add('workflow-start'); observer.disconnect(); }
  }, {threshold:.15});
  observer.observe(stage);
})();
(() => {
  const screen = document.querySelector('[data-screen="14"]');
  const graph = screen?.querySelector('[data-node-id="169:440"]');
  if (!graph || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const groups = [[389,395],[396,403],[404,411],[412,419],[420,427]];
  groups.forEach(([first,last], index) => {
    for (let id = first; id <= last; id++) {
      const node = graph.querySelector('[data-node-id="169:' + id + '"]');
      if (node) { node.classList.add('relation-node'); node.style.setProperty('--relation-delay', (index * .55 + .5) + 's'); }
    }
    const line = graph.querySelector('[data-node-id="169:' + (376 + index) + '"]');
    if (line) { line.classList.add('relation-line'); line.style.setProperty('--relation-delay', index * .55 + 's'); }
  });
  graph.classList.add('relation-animated');
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) { graph.classList.add('relation-start'); observer.disconnect(); }
  }, {threshold:.25});
  observer.observe(screen);
})();

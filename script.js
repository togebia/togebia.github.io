/* ===== 数通工程师个人主页 · 配置与交互脚本 ===== */

/* ---------------------------------------------------------------
 * 1. 站点配置（单一数据源）
 *    修改个人信息、技能、联系方式等，只需要改这一个对象的对应字段。
 * --------------------------------------------------------------- */
const siteConfig = {
  // 身份与页面元信息
  name: 'Togebia',
  username: 'togebia',
  pageTitle: 'Togebia // 数通工程师个人主页',
  description: '数通工程师个人主页 — 网络项目、技能与知识分享。',
  brandPath: '/home/togebia',

  // Hero 区
  heroEyebrow: 'SYSTEM ONLINE — 欢迎访问我的终端',
  tags: ['数通工程师', '路由交换 / 数据中心网络', '网络自动化'],

  // 终端自我介绍卡片
  whoami: {
    name: 'Togebia',
    role: '数通工程师 / Network Engineer',
    stack: 'BGP / OSPF / MPLS / VLAN',
    vendor: '华为 / 华三 / 思科',
    focus: '数据中心网络 / 网络自动化',
    location: '中国',
    status: '● 网络稳定运行中',
    since: '让每一个数据包都走对路 — since 20xx.',
  },

  // 关于我（这里允许少量 HTML，如 <strong>、<span class="accent">，由站主自行维护）
  about: `我是一名专注于<strong>数据通信与网络基础设施</strong>的工程师，日常与交换机、路由器、防火墙和数据中心网络打交道。
从<strong>路由协议调优</strong>到<strong>网络故障排查</strong>，从割接方案设计到自动化运维脚本，喜欢把复杂的网络问题拆解成清晰、可落地的方案。
相信<span class="accent">稳定的网络</span>与<span class="accent">清晰的文档</span>同样重要。工作之外，我会整理技术笔记、分享实战经验，也乐于和同行交流。`,

  // 统计数字
  // 固定项用 count（可加 suffix）；动态项用 dynamic 指向内容数组，
  // 数组为空显示 N/A，每上传一条内容自动 +1（两个动态项独立计算）。
  stats: [
    { count: 5, label: '年数通经验' },
    { count: 30, label: '网络割接项目' },
    { dynamic: 'notes', label: '技术笔记' },
    { dynamic: 'incidents', label: '故障案例' },
  ],

  // 技能栈
  skills: [
    { title: '路由与交换', items: ['BGP', 'OSPF', 'IS-IS', 'MPLS', 'VLAN', 'STP', 'VRRP'] },
    { title: '厂商 & 设备', items: ['华为', '华三 H3C', '思科 Cisco', '锐捷', '防火墙', '负载均衡'] },
    { title: '网络工具', items: ['Wireshark', 'eNSP', 'HCL', 'GNS3', 'MTR', 'IP SLA'] },
    { title: '自动化 & 运维', items: ['Python', 'Shell', 'Netmiko', 'Ansible', 'Zabbix', 'Grafana'] },
  ],

  // 软件工具
  tools: ['VS Code', 'Git', 'Wireshark', 'Postman', 'MobaXterm', 'WinSCP', 'Draw.io', 'Notepad++'],

  // 知识共享引导语
  notesLead: '把踩过的坑、查过的资料、验证过的方案整理成笔记，希望能帮到同样在路上的人。',

  // 暂无真实内容时的占位卡片：点击跳转到对应文件夹的索引页
  comingSoon: {
    projects: {
      title: '敬请期待',
      desc: '项目案例正在整理中，精彩内容即将上线。欢迎稍后回来查看，或先前往项目目录逛逛。',
      link: 'projects/index.html',
      linkLabel: '前往项目目录 →',
    },
    notes: {
      title: '敬请期待',
      desc: '技术笔记正在沉淀中，把踩过的坑与验证过的方案写成文章后再与大家分享。',
      link: 'notes/index.html',
      linkLabel: '前往知识库 →',
    },
  },

  // 联系方式
  contact: {
    lead: '有网络问题、合作项目或只是想聊聊技术？给我发消息。',
    email: 'you@example.com',
    github: 'https://github.com/togebia',
    linkedin: 'https://www.linkedin.com/in/togebia',
  },

  // 页脚
  footerNote: 'built with HTML + CSS + JS, hosted on GitHub Pages',
};

/* ---------------------------------------------------------------
 * 2. 内容数据：增删项目 / 文章 / 打字机句子，改这里即可
 *    说明：暂无真实内容与对应链接，先用「敬请期待」卡片占位。
 *    以后有内容时，把条目填回下面两个数组即可（link 用相对路径，
 *    指向 projects/ 或 notes/ 文件夹中上传的文件）；数组非空时
 *    会自动优先渲染真实内容，占位卡片自动隐藏。
 * --------------------------------------------------------------- */
const projects = [
  { icon: '▣ GPUSTACK', name: 'GPUStack 单机一体化部署安装报告', desc: 'RTX 4090 + GPUStack v2.3.1 + vLLM，含环境规划、systemd 托管、推理验证与踩坑排障（脱敏版）。', stack: ['AI', '本地部署', 'GPU', 'vLLM'], link: 'projects/gpustack/index.html' },
];

const notes = [
  // 示例（取消注释并修改即可启用）：
  // { tag: '路由协议', title: '文章标题', desc: '文章摘要', date: '2025-11-20', read: '8 min', link: 'notes/xxx.html' },
];

// 故障案例（与 notes 独立计数：主页「故障案例」统计 = 本数组条目数，空则显示 N/A）
// 每上传一个案例，在下面加一条记录即可，主页计数自动 +1；
// 案例详情文件放在 notes/ 文件夹，并在 notes/index.html 的案例区展示。
const incidents = [
  // 示例（取消注释并修改即可启用）：
  // { tag: '故障排查', title: '案例标题', desc: '现象与根因简述', date: '2025-11-20', link: 'notes/incident-xxx.html' },
];

const phrases = [
  'Building stable networks, one route at a time.',
  '让每一个数据包都走对路。',
  'Currently learning BGP & network automation.',
  '踩过的坑，都变成笔记。 ☕',
];

/* ---------------------------------------------------------------
 * 3. 工具函数
 * --------------------------------------------------------------- */
// 把动态数据插入 innerHTML 前必须转义，避免破坏结构或注入脚本
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[ch]);
}

// 只允许 http(s)、mailto、锚点、站内根路径与相对路径，拦截 javascript: 等伪协议
function safeUrl(value) {
  const url = String(value ?? '').trim();
  if (/^(https?:\/\/|mailto:|#|\/)/i.test(url)) return url;
  // 允许指向站内文件夹/文件的相对路径（如 projects/index.html、notes/xxx.html）
  if (/^[\w.-]+(\/[\w.-]+)*$/.test(url)) return url;
  return '#';
}

// 把配置里的纯文本写入带 data-bind 的元素
function setText(key, value) {
  document.querySelectorAll(`[data-bind="${key}"]`).forEach((el) => {
    el.textContent = value;
  });
}

/* ---------------------------------------------------------------
 * 4. 渲染：全部由 siteConfig / 数组驱动
 * --------------------------------------------------------------- */
function renderConfig() {
  document.title = siteConfig.pageTitle;

  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute('content', siteConfig.description);

  setText('name', siteConfig.name);
  setText('brandPath', siteConfig.brandPath);
  setText('heroEyebrow', siteConfig.heroEyebrow);
  setText('footerName', siteConfig.name);
  setText('footerNote', siteConfig.footerNote);
  setText('contactLead', siteConfig.contact.lead);

  // Hero 身份标签
  const heroTags = document.getElementById('heroTags');
  if (heroTags) {
    heroTags.innerHTML = siteConfig.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('');
  }

  // 终端 whoami 卡片
  const whoamiBody = document.getElementById('whoamiBody');
  if (whoamiBody) {
    const w = siteConfig.whoami;
    const rows = [
      ['name', w.name],
      ['role', w.role],
      ['stack', w.stack],
      ['vendor', w.vendor],
      ['focus', w.focus],
      ['location', w.location],
      ['status', w.status, 't-ok'],
    ];
    whoamiBody.innerHTML =
      '$ whoami\n' +
      rows.map(([key, value, cls]) => {
        const val = cls ? `<span class="${cls}">${escapeHtml(value)}</span>` : escapeHtml(value);
        return `<span class="t-key">${key}</span>    : ${val}`;
      }).join('\n') +
      '\n\n$ display current-configuration\n<span class="t-dim">' + escapeHtml(w.since) + '</span>';
  }

  // 关于我：此处内容为站主在配置中自行维护的可信 HTML
  const aboutText = document.getElementById('aboutText');
  if (aboutText) aboutText.innerHTML = siteConfig.about;

  // 统计数字（dynamic 项按内容数组长度实时计算，空数组显示 N/A）
  const dynamicSources = { notes: notes, incidents: incidents };
  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = siteConfig.stats.map((s) => {
      let count, suffix;
      if (s.dynamic) {
        const source = dynamicSources[s.dynamic];
        count = Array.isArray(source) ? source.length : 0;
        suffix = s.suffix || '';
      } else {
        count = Number(s.count) || 0;
        suffix = s.suffix || '';
      }
      const isNA = Boolean(s.dynamic) && count === 0;
      const display = isNA ? 'N/A' : '0';
      return `
        <div class="stat">
          <span class="stat-num${isNA ? ' stat-na' : ''}" data-count="${isNA ? 'NA' : count}" data-suffix="${escapeHtml(suffix)}">${display}</span>
          <span class="stat-label">${escapeHtml(s.label)}</span>
        </div>
      `;
    }).join('');
  }

  // 技能卡片
  const skillsGrid = document.getElementById('skillsGrid');
  if (skillsGrid) {
    skillsGrid.innerHTML = siteConfig.skills.map((group) => `
      <article class="skill-card">
        <h3><span class="prompt">#</span> ${escapeHtml(group.title)}</h3>
        <ul class="chips">${group.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
      </article>
    `).join('');
  }

  // 软件工具
  const certList = document.getElementById('certList');
  if (certList) {
    certList.innerHTML = siteConfig.tools.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
  }

  // 知识共享引导语
  setText('notesLead', siteConfig.notesLead);

  // 联系方式
  const contactLinks = document.getElementById('contactLinks');
  if (contactLinks) {
    const links = [
      { url: `mailto:${siteConfig.contact.email}`, label: `✉ ${siteConfig.contact.email}`, external: false },
      { url: siteConfig.contact.github, label: '⌥ github.com/' + siteConfig.username, external: true },
      { url: siteConfig.contact.linkedin, label: '◈ linkedin.com/in/' + siteConfig.username, external: true },
    ];
    contactLinks.innerHTML = links.map((l) => `
      <a href="${escapeHtml(safeUrl(l.url))}"${l.external ? ' target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(l.label)}</a>
    `).join('');
  }
}

// 暂无真实内容时渲染的「敬请期待」占位卡片
function comingSoonCard(cfg, className) {
  return `
    <article class="${className} coming-soon">
      <div class="soon-badge">✦ COMING SOON</div>
      <h3>${escapeHtml(cfg.title)}</h3>
      <p>${escapeHtml(cfg.desc)}</p>
      <a class="soon-link" href="${escapeHtml(safeUrl(cfg.link))}">${escapeHtml(cfg.linkLabel)}</a>
    </article>
  `;
}

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  if (!grid) return;
  if (!projects.length) {
    grid.innerHTML = comingSoonCard(siteConfig.comingSoon.projects, 'project-card');
    return;
  }
  grid.innerHTML = projects.map((p) => `
    <article class="project-card">
      <div class="project-top">
        <span class="project-icon">${escapeHtml(p.icon)}</span>
        <a class="project-link" href="${escapeHtml(safeUrl(p.link))}" target="_blank" rel="noopener noreferrer">详情 ↗</a>
      </div>
      <h3>${escapeHtml(p.name)}</h3>
      <p>${escapeHtml(p.desc)}</p>
      <div class="project-stack">${p.stack.map((s) => `<span>${escapeHtml(s)}</span>`).join('')}</div>
    </article>
  `).join('');
}

function renderNotes() {
  const grid = document.getElementById('notesGrid');
  if (!grid) return;
  if (!notes.length) {
    grid.innerHTML = comingSoonCard(siteConfig.comingSoon.notes, 'note-card');
    return;
  }
  grid.innerHTML = notes.map((n) => `
    <a class="note-card" href="${escapeHtml(safeUrl(n.link))}" target="_blank" rel="noopener noreferrer">
      <div class="note-top">
        <span class="note-tag">${escapeHtml(n.tag)}</span>
        <span class="note-meta">${escapeHtml(n.date)} · ${escapeHtml(n.read)}</span>
      </div>
      <h3>${escapeHtml(n.title)}</h3>
      <p>${escapeHtml(n.desc)}</p>
      <span class="note-more">阅读笔记 →</span>
    </a>
  `).join('');
}

// 故障案例列表：有内容时渲染，为空时保留页面自带的「敬请期待」静态卡片
function renderIncidents() {
  const grid = document.getElementById('incidentGrid');
  if (!grid) return;
  const list = (typeof incidents !== 'undefined' && Array.isArray(incidents)) ? incidents : [];
  if (!list.length) return;
  grid.innerHTML = list.map((n) => `
    <a class="note-card" href="${escapeHtml(safeUrl(n.link))}" target="_blank" rel="noopener noreferrer">
      <div class="note-top">
        <span class="note-tag">${escapeHtml(n.tag)}</span>
        <span class="note-meta">${escapeHtml(n.date || '')}</span>
      </div>
      <h3>${escapeHtml(n.title)}</h3>
      <p>${escapeHtml(n.desc)}</p>
      <span class="note-more">查看案例 →</span>
    </a>
  `).join('');
}

// 知识库文件夹页：计数与列表均由同一份数据驱动，空数组显示 N/A
function renderFolderPage() {
  const notesCount = document.getElementById('notesCount');
  if (notesCount) notesCount.textContent = notes.length ? `${notes.length} 篇` : 'N/A';
  const incidentCount = document.getElementById('incidentCount');
  if (incidentCount) incidentCount.textContent = incidents.length ? `${incidents.length} 个` : 'N/A';

  const notesGrid = document.getElementById('notesGrid');
  if (notesGrid && notes.length) {
    notesGrid.innerHTML = notes.map((n) => `
      <a class="note-card" href="${escapeHtml(safeUrl(n.link))}" target="_blank" rel="noopener noreferrer">
        <div class="note-top">
          <span class="note-tag">${escapeHtml(n.tag)}</span>
          <span class="note-meta">${escapeHtml(n.date)} · ${escapeHtml(n.read)}</span>
        </div>
        <h3>${escapeHtml(n.title)}</h3>
        <p>${escapeHtml(n.desc)}</p>
        <span class="note-more">阅读笔记 →</span>
      </a>
    `).join('');
  }
  renderIncidents();
}

/* ---------------------------------------------------------------
 * 5. 交互：打字机 / 数字动画 / 主题 / 移动端菜单 / 年份
 * --------------------------------------------------------------- */
function initTypewriter() {
  const tw = document.getElementById('typewriter');
  if (!tw) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = phrases[phraseIndex];
    if (deleting) {
      charIndex--;
      tw.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    } else {
      charIndex++;
      tw.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1800);
        return;
      }
    }
    setTimeout(tick, deleting ? 40 : 75);
  }
  tick();
}

function initCounters() {
  const counters = document.querySelectorAll('.stat-num');
  // N/A 项（无内容）直接显示文本，不参与数字动画
  const isNa = (el) => el.dataset.count === 'NA' || el.classList.contains('stat-na');
  if (!counters.length || !('IntersectionObserver' in window)) {
    counters.forEach((el) => {
      el.textContent = isNa(el) ? 'N/A' : (Number(el.dataset.count) || 0) + (el.dataset.suffix || '');
    });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      if (isNa(el)) { observer.unobserve(el); return; }
      const target = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || '';
      const step = Math.max(1, Math.ceil(target / 40));
      let cur = 0;
      const timer = setInterval(() => {
        cur += step;
        if (cur >= target) {
          cur = target;
          clearInterval(timer);
        }
        el.textContent = cur + suffix;
      }, 30);
      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach((c) => observer.observe(c));
}

function initTheme() {
  const toggle = document.getElementById('themeToggle');
  // 默认浅色：body 上已带 light 类；仅当用户明确选择过深色时才移除
  if (localStorage.getItem('theme') === 'dark') document.body.classList.remove('light');
  if (!toggle) return;

  toggle.addEventListener('click', () => {
    const light = document.body.classList.toggle('light');
    localStorage.setItem('theme', light ? 'light' : 'dark');
  });
}

function initMobileNav() {
  const nav = document.getElementById('primaryNav');
  const toggle = document.getElementById('navToggle');
  if (!nav || !toggle) return;

  function close() {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '展开菜单');
    toggle.textContent = '☰';
  }

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '收起菜单' : '展开菜单');
    toggle.textContent = open ? '✕' : '☰';
  });

  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

function initYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------------
 * 5.5 点击粒子特效（全页，纯 canvas，无外部依赖）
 * --------------------------------------------------------------- */
function initClickEffect() {
  // 尊重系统「减少动态效果」设置
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const canvas = document.createElement('canvas');
  canvas.className = 'click-particles';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  if (!ctx) { canvas.remove(); return; }

  let dpr = 1;
  function resize() {
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  const MAX_PARTICLES = 200;
  const PER_CLICK = 14;
  const palette = ['#38bdf8', '#22c55e', '#a3e635', '#818cf8', '#e2e8f0'];
  const particles = [];
  let rafId = null;

  function spawn(x, y) {
    // 读取当前主题强调色，让粒子在深浅主题下都协调
    let accent = null;
    try {
      accent = getComputedStyle(document.body).getPropertyValue('--accent').trim();
    } catch (e) { /* 忽略，使用默认调色板 */ }
    for (let i = 0; i < PER_CLICK; i++) {
      if (particles.length >= MAX_PARTICLES) particles.shift();
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3.5;
      const life = 38 + Math.floor(Math.random() * 26);
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        life,
        maxLife: life,
        size: 1.5 + Math.random() * 2.5,
        color: (accent && Math.random() < 0.5) ? accent : palette[Math.floor(Math.random() * palette.length)],
      });
    }
    if (rafId === null) rafId = requestAnimationFrame(animate);
  }

  function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.08;          // 轻微重力
      p.vx *= 0.99;
      p.life--;
      if (p.life <= 0) { particles.splice(i, 1); continue; }
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    if (particles.length) {
      rafId = requestAnimationFrame(animate);
    } else {
      rafId = null;
    }
  }

  // 全页触发：pointerdown 同时覆盖鼠标点击与触摸
  document.addEventListener('pointerdown', (e) => {
    spawn(e.clientX, e.clientY);
  }, { passive: true });
}

/* ---------------------------------------------------------------
 * 5.6 OhMyLive2D 看板娘：左下角停靠
 * --------------------------------------------------------------- */
function initLive2d() {
  // 已把 oh-my-live2d 0.19.3 与 imuncle 22 号模型资源下载到本仓库，
  // 完全本地加载（模型源 https://imuncle.github.io/live2d/ ，不使用外链）。
  if (typeof window.OML2D === 'undefined' || typeof window.OML2D.loadOml2d !== 'function') return;
  // 子页面（projects/、projects/gpustack/、notes/）位于不同层级，
  // 模型路径需要补上对应的相对前缀。从本脚本的实际 src 推导前缀：
  // 主页 script.js → ''，子目录 ../script.js → '../'（兼容末尾斜杠与仓库前缀）。
  var prefix = '';
  var scripts = document.querySelectorAll('script[src]');
  for (var i = 0; i < scripts.length; i++) {
    var m = (scripts[i].getAttribute('src') || '').match(/^(.*\/)?script\.js/);
    if (m) { prefix = m[1] || ''; break; }
  }
  try {
    window.OML2D.loadOml2d({
      dockedPosition: 'left',
      mobileDisplay: false,
      sayHello: false,
      // 禁用全部内置菜单：关于（跳转诈骗网页）、休息、切换衣服、切换模型
      menus: { disable: true },
      models: [
        {
          path: prefix + 'assets/live2d/imuncle22/model.default.json',
          scale: 0.2,
          volume: 0,
          position: [0, 20],
          stageStyle: { height: 320, width: 360 },
        },
      ],
    });
  } catch (err) {
    console.warn('[live2d] 看板娘加载失败:', err);
  }
}

/* ---------------------------------------------------------------
 * 6. 启动：按页面标识分发，避免文件夹页被主页配置覆盖
 * --------------------------------------------------------------- */
function isFolderPage() {
  return document.body && document.body.dataset && document.body.dataset.page === 'folder';
}
function isDocPage() {
  return document.body && document.body.dataset && document.body.dataset.page === 'doc';
}

if (isFolderPage()) {
  // 知识库 / 项目目录页：只渲染列表与计数，不覆盖标题、品牌与英雄区
  renderFolderPage();
  initTheme();
  initMobileNav();
  initClickEffect();
  initLive2d();
} else if (isDocPage()) {
  // 文档页：不渲染主页配置，但主题切换、菜单、特效、看板娘与全站一致
  initTheme();
  initMobileNav();
  initClickEffect();
  initLive2d();
} else {
  // 主页：完整渲染
  renderConfig();
  renderProjects();
  renderNotes();
  renderIncidents();
  initTypewriter();
  initCounters();
  initTheme();
  initMobileNav();
  initYear();
  initClickEffect();
  initLive2d();
}

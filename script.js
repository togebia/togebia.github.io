/* ===== 数通工程师个人主页 · 配置与交互脚本 ===== */

/* ---------------------------------------------------------------
 * 1. 站点配置（单一数据源）
 *    修改个人信息、技能、联系方式等，只需要改这一个对象的对应字段。
 * --------------------------------------------------------------- */
const siteConfig = {
  // 身份与页面元信息
  name: 'Your Name',
  username: 'yourname',
  pageTitle: 'yourname // 数通工程师个人主页',
  description: '数通工程师个人主页 — 网络项目、技能与知识分享。',
  brandPath: '/home/yourname',

  // Hero 区
  heroEyebrow: 'SYSTEM ONLINE — 欢迎访问我的终端',
  tags: ['数通工程师', '路由交换 / 数据中心网络', '网络自动化'],

  // 终端自我介绍卡片
  whoami: {
    name: 'Your Name',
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

  // 统计数字（count 为最终值，suffix 为后缀，如 999+）
  stats: [
    { count: 5, label: '年数通经验' },
    { count: 30, label: '网络割接项目' },
    { count: 120, label: '技术笔记' },
    { count: 999, suffix: '+', label: '故障案例 / 热爱' },
  ],

  // 技能栈
  skills: [
    { title: '路由与交换', items: ['BGP', 'OSPF', 'IS-IS', 'MPLS', 'VLAN', 'STP', 'VRRP'] },
    { title: '厂商 & 设备', items: ['华为', '华三 H3C', '思科 Cisco', '锐捷', '防火墙', '负载均衡'] },
    { title: '网络工具', items: ['Wireshark', 'eNSP', 'HCL', 'GNS3', 'MTR', 'IP SLA'] },
    { title: '自动化 & 运维', items: ['Python', 'Shell', 'Netmiko', 'Ansible', 'Zabbix', 'Grafana'] },
  ],

  // 认证
  certifications: ['HCIA/HCIP (华为)', 'H3C 认证', 'CCNP 学习中', '软考网络工程师', '持续备考 HCIE'],

  // 知识共享引导语
  notesLead: '把踩过的坑、查过的资料、验证过的方案整理成笔记，希望能帮到同样在路上的人。',

  // 联系方式
  contact: {
    lead: '有网络问题、合作项目或只是想聊聊技术？给我发消息。',
    email: 'you@example.com',
    github: 'https://github.com/yourname',
    linkedin: 'https://www.linkedin.com/in/yourname',
  },

  // 页脚
  footerNote: 'built with HTML + CSS + JS, hosted on GitHub Pages',
};

/* ---------------------------------------------------------------
 * 2. 内容数据：增删项目 / 文章 / 打字机句子，改这里即可
 * --------------------------------------------------------------- */
const projects = [
  {
    icon: '▸',
    name: '数据中心网络改造',
    desc: '完成某数据中心核心-汇聚-接入三层网络架构升级，实施 MPLS + BGP 方案，业务零中断割接。',
    stack: ['BGP', 'MPLS', '华为 CE', 'VRRP'],
    link: 'https://github.com/yourname',
  },
  {
    icon: '▸',
    name: '多分支 SD-WAN 互联',
    desc: '为 20+ 分支机构部署 IPSec 隧道与 SD-WAN 互联，统一流量调度与链路备份。',
    stack: ['IPSec', 'SD-WAN', 'OSPF', 'QoS'],
    link: 'https://github.com/yourname',
  },
  {
    icon: '▸',
    name: '网络自动化巡检工具',
    desc: '基于 Python + Netmiko 批量采集设备配置与状态，自动生成巡检报告，效率提升 10 倍。',
    stack: ['Python', 'Netmiko', 'SSH', 'Excel'],
    link: 'https://github.com/yourname',
  },
  {
    icon: '▸',
    name: '网络监控告警平台',
    desc: '使用 Zabbix + Grafana 构建设备监控与流量看板，实现故障分钟级发现与告警。',
    stack: ['Zabbix', 'Grafana', 'SNMP', '告警'],
    link: 'https://github.com/yourname',
  },
];

const notes = [
  {
    tag: '路由协议',
    title: 'BGP 路由选路规则详解与排障思路',
    desc: '从公认属性到选路十三步，结合真实案例讲清楚 BGP 为什么这样选路，以及常见故障的定位方法。',
    date: '2025-11-20',
    read: '8 min',
    link: 'https://github.com/yourname',
  },
  {
    tag: '故障排查',
    title: '一次 OSPF 邻居震荡的完整排查记录',
    desc: '从现象、抓包到根因（MTU 不一致 + 区域认证 mismatch），还原一次经典的 OSPF 邻居反复 Up/Down。',
    date: '2025-10-05',
    read: '12 min',
    link: 'https://github.com/yourname',
  },
  {
    tag: '数据中心',
    title: '数据中心网络架构：从三层到 Spine-Leaf',
    desc: '对比传统三层架构与 Spine-Leaf 拓扑，讨论下联收敛比、ECMP 与东西向流量场景下的选型。',
    date: '2025-09-18',
    read: '10 min',
    link: 'https://github.com/yourname',
  },
  {
    tag: '网络自动化',
    title: '用 Python 批量备份华为交换机配置',
    desc: '基于 Netmiko 实现登录、抓取配置、按日期归档的完整脚本，附异常处理与多设备并发。',
    date: '2025-08-30',
    read: '6 min',
    link: 'https://github.com/yourname',
  },
  {
    tag: '基础概念',
    title: 'VLAN、Trunk 与子接口：一张图讲明白',
    desc: '用拓扑图 + 配置片段梳理二层隔离、Trunk 打标签与单臂路由的实现差异。',
    date: '2025-07-12',
    read: '5 min',
    link: 'https://github.com/yourname',
  },
  {
    tag: '工具',
    title: 'Wireshark 抓包分析 TCP 三次握手与重传',
    desc: '通过真实抓包文件，逐包解读 SYN/SYN-ACK/ACK、seq 与 ACK 确认号，以及重传的典型特征。',
    date: '2025-06-02',
    read: '9 min',
    link: 'https://github.com/yourname',
  },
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

// 只允许 http(s)、mailto、锚点、站内路径，拦截 javascript: 等伪协议
function safeUrl(value) {
  const url = String(value ?? '').trim();
  return /^(https?:\/\/|mailto:|#|\/)/i.test(url) ? url : '#';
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

  // 统计数字
  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = siteConfig.stats.map((s) => `
      <div class="stat">
        <span class="stat-num" data-count="${Number(s.count) || 0}" data-suffix="${escapeHtml(s.suffix || '')}">0</span>
        <span class="stat-label">${escapeHtml(s.label)}</span>
      </div>
    `).join('');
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

  // 认证
  const certList = document.getElementById('certList');
  if (certList) {
    certList.innerHTML = siteConfig.certifications.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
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

function renderProjects() {
  const grid = document.getElementById('projectGrid');
  if (!grid) return;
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
  if (!counters.length || !('IntersectionObserver' in window)) {
    counters.forEach((el) => { el.textContent = el.dataset.count + (el.dataset.suffix || ''); });
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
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
  if (localStorage.getItem('theme') === 'light') document.body.classList.add('light');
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
 * 6. 启动
 * --------------------------------------------------------------- */
renderConfig();
renderProjects();
renderNotes();
initTypewriter();
initCounters();
initTheme();
initMobileNav();
initYear();

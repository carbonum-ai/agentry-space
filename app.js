(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ========================================================================
     1. Authentic Agentry Ecosystem Data (Projects + Subdomains + Store)
     ======================================================================== */

  const ECOSYSTEM_ITEMS = [
    {
      id: 'carbonum',
      num: 'SYS-01',
      title: 'Carbonum',
      subtitle: 'Autonomous Cloud AI Workspace (ACP)',
      category: 'ecosystem',
      tags: ['ecosystem', 'agents', 'live'],
      accent: '#a78bfa',
      span: 'span-wide',
      status: 'live',
      statusText: 'LIVE · v3.2.5',
      priceLabel: 'Cloud + Android',
      desc: 'بيئة عمل سحابية وتطبيق Android مستقل لكل وكلاء البرمجة الداعمين لبروتوكول ACP، مع متصفح سحابي حي (CDP + Human Takeover) وربط Phone Intelligence MCP.',
      specs: ['ACP Protocol', 'Live Cloud Browser', 'Android Native', 'MCP Hub'],
      metrics: [
        { label: 'الإصدار', value: 'v3.2.5' },
        { label: 'البروتوكول', value: 'ACP + MCP' },
        { label: 'المنصات', value: 'Web + Kotlin' }
      ],
      command: 'npx carbonum-workspace --acp --browser=cloud --mcp=enabled',
      primaryUrl: 'https://carbonum.space',
      primaryLabel: 'موقع Carbonum الرسمي ↗',
      secondaryUrl: 'https://github.com/carbonum-ai/carbonum-releases',
      secondaryLabel: 'إصدارات Carbonum على GitHub ↗',
      keywords: 'carbonum كاربونوم سحابة وكلاء برمجة acp android متصفح سحابي mcp'
    },
    {
      id: 'skilltrust',
      num: 'SYS-02',
      title: 'SkillTrust',
      subtitle: 'Zero-LLM Deterministic Skill Security Registry',
      category: 'ecosystem',
      tags: ['ecosystem', 'agents', 'live'],
      accent: '#38f2d6',
      span: 'span-tall',
      status: 'live',
      statusText: 'LIVE · v3.2.0',
      priceLabel: 'Grade A Audit',
      desc: 'المرجع العالمي لتدقيق مهارات SKILL.md وخوادم MCP بتحليل أمني حتمي بدون مكالمات LLM، مع بصمة SHA-256، رادار Rug-Pull، وتقارير OSV 1.6.0 وSARIF.',
      specs: ['Zero-LLM Audit', 'SHA-256 Pinning', 'Rug-Pull Radar', 'OSV 1.6.0'],
      metrics: [
        { label: 'التقييم الأمني', value: 'Grade A–F / U' },
        { label: 'اعتماد LLM', value: '0% (حتمي)' },
        { label: 'التنسيق', value: 'SARIF 2.1' }
      ],
      command: 'curl -s https://carbonum.space/api/v1/transparency.json | jq .',
      primaryUrl: 'https://carbonum.space',
      primaryLabel: 'افتح بوابة SkillTrust ↗',
      secondaryUrl: 'https://carbonum.space',
      secondaryLabel: 'منظومة carbonum.space ↗',
      keywords: 'skilltrust سكل ترست أمان تدقيق فحص mcp skill.md rug-pull sha256 grade a'
    },
    {
      id: 'scanzero',
      num: 'SYS-03',
      title: 'ScanZero',
      subtitle: 'Silent Static Code & Prompt-Injection Engine',
      category: 'ecosystem',
      tags: ['ecosystem', 'agents', 'live'],
      accent: '#ff7b54',
      span: '',
      status: 'live',
      statusText: 'ACTIVE ENGINE',
      priceLabel: 'Zero-Leak',
      desc: 'محرك الفحص الساكن الصامت لاكتشاف حقن الأوامر (Prompt Injection)، وتهريب Unicode المخفي، وتسريب المفاتيح والأسرار قبل تشغيل أي مهارة محلياً.',
      specs: ['Unicode Smuggling', 'Secret Leak Guard', 'MCP Tool Poisoning'],
      metrics: [
        { label: 'زمن الفحص', value: '< 18ms' },
        { label: 'الخصوصية', value: 'محلي 100%' },
        { label: 'دقة القواعد', value: 'Deterministic' }
      ],
      command: 'scanzero scan ./skills --strict --fail-on=high --format=sarif',
      primaryUrl: 'https://carbonum.space',
      primaryLabel: 'عرض تقارير الفحص ↗',
      keywords: 'scanzero سكان زيرو فحص صامت حقن أوامر prompt injection أسرار أمان'
    },
    {
      id: 'agentry-lab',
      num: 'SYS-04',
      title: 'Agentry Lab',
      subtitle: 'Interactive DESIGN.md Studio & RTL Inspector',
      category: 'ui',
      tags: ['ecosystem', 'ui', 'live'],
      accent: '#38f2d6',
      span: '',
      status: 'live',
      statusText: 'LIVE · FREE',
      priceLabel: 'مجاني 100%',
      desc: 'مختبر تصميم حي لتوليد ملفات DESIGN.md وCSS وTailwind @theme، فحص التباين اللحظي WCAG AAA، وتصحيح أكواد العربية RTL/LTR تلقائياً داخل المتصفح.',
      specs: ['DESIGN.md Studio', 'WCAG Live Badge', 'RTL Auto-Fix', 'HSL Picker'],
      metrics: [
        { label: 'التكلفة', value: 'مجاني' },
        { label: 'التصدير', value: 'MD / CSS / TW' },
        { label: 'التشغيل', value: 'فوري بالمتصفح' }
      ],
      command: 'open https://lab.agentry.space',
      primaryUrl: './lab/',
      primaryLabel: 'افتح المختبر الآن ↗',
      secondaryUrl: 'https://lab.agentry.space',
      secondaryLabel: 'النطاق المباشر lab.agentry.space ↗',
      keywords: 'lab مختبر تصميم design.md rtl wcag تباين ألوان tailwind css واجهة'
    }
  ];

  const SUBDOMAINS = [
    {
      index: '01',
      subdomain: 'carbonum.space',
      status: 'live',
      version: 'v3.2.5',
      title: 'بيئة وكلاء Carbonum',
      desc: 'منصة تشغيل وإدارة وكلاء ACP والمتصفح السحابي الحي.',
      targetId: 'carbonum'
    },
    {
      index: '02',
      subdomain: 'carbonum.space',
      status: 'live',
      version: 'v3.2.0',
      title: 'بوابة تدقيق SkillTrust',
      desc: 'الفحص الأمني الحتمي لمهارات SKILL.md وخوادم MCP.',
      targetId: 'skilltrust'
    },
    {
      index: '03',
      subdomain: 'lab.agentry.space',
      status: 'live',
      version: 'v3.0',
      title: 'مختبر التجارب المجاني',
      desc: 'مولّد DESIGN.md المباشر وفاحص أكواد RTL/LTR الفوري.',
      targetHref: './lab/'
    },
    {
      index: '04',
      subdomain: 'store.agentry.space',
      status: 'live',
      version: 'v1.0',
      title: 'متجر الأدوات والوكلاء',
      desc: 'سوق المهارات المفحوصة وحزم الأتمتة وكتالوك الـ 60 نمطاً.',
      targetHref: 'https://www.agensi.io/r/AGENTRYSPACE'
    },
    {
      index: '05',
      subdomain: 'github.com/carbonum-ai',
      status: 'live',
      version: 'ORG',
      title: 'منظمة Carbonum AI',
      desc: 'المستودعات الرسمية المفتوحة وإصدارات Carbonum وAgentry.',
      targetHref: 'https://github.com/carbonum-ai'
    }
  ];

  const FALLBACK_PRODUCTS = [
    {
      id: 'ui-ux-catalog-vol1',
      num: '00',
      title_ar: 'كتالوك الهويات البصرية وأنماط UI/UX — الجزء الأول (60 نمطاً)',
      priceLabel_ar: 'عربي $9 · إنجليزي $15 · برو $19',
      status: 'live',
      featured: true,
      category: 'ui',
      categoryLabel: 'Flagship · Catalog & Code Pack',
      agensiUrl: 'https://www.agensi.io/r/AGENTRYSPACE',
      samplePdfAr: './assets/catalog/UI-UX-Catalog-Sample-AR.pdf',
      samplePdfEn: './assets/catalog/UI-UX-Catalog-Sample-EN.pdf',
      description_ar: '60 هوية بصرية كاملة في 52 صفحة + حزمة المطورين (tokens.json، styles.css، Tailwind @theme، و60 مهارة للوكلاء).'
    },
    {
      id: 'tactile-metaphor-spatial-ui-designer',
      num: '01',
      title_ar: 'Tactile Metaphor Spatial UI Designer',
      priceLabel_ar: 'مجاني',
      status: 'live',
      category: 'ui',
      categoryLabel: 'UI / Design System',
      agensiUrl: 'https://agensi.io/skills/tactile-metaphor-spatial-ui-designer',
      description_ar: 'نظام تصميم مكاني ولمسي جاهز لوكلاء البرمجة لتوليد واجهات غير نمطية.'
    },
    {
      id: 'carbonum-quickstart-ai-coding-agents-mcp',
      num: '02',
      title_ar: 'Carbonum Quickstart for AI Coding Agents & MCP',
      priceLabel_ar: 'مجاني',
      status: 'pending',
      category: 'agents',
      categoryLabel: 'Agents / MCP',
      agensiUrl: 'https://agensi.io/skills/carbonum-quickstart-for-ai-coding-agents-mcp',
      description_ar: 'دليل التهيئة السريعة لـ OpenCode وGemini CLI وClaude Code وCursor وربط خوادم MCP بأمان.'
    },
    {
      id: 'ai-design-atelier-pack',
      num: '03',
      title_ar: 'AI Design Atelier Pack — 10 Anti-Slop UI Systems',
      priceLabel_ar: '$14 · دفعة واحدة',
      status: 'pending',
      category: 'ui',
      categoryLabel: 'UI / Design Systems (LTR & RTL)',
      agensiUrl: 'https://agensi.io/skills/ai-design-atelier-pack-10-anti-slop-ui-systems',
      description_ar: '10 أنظمة تصميم Anti-Slop جاهزة بصيغة DESIGN.md + SKILL.md مع دعم كامل للعربية والإنجليزية.'
    },
    {
      id: 'carbonum-safe-loop',
      num: '04',
      title_ar: 'Carbonum Safe Loop — Autonomous Coding Guardrails',
      priceLabel_ar: '$12 · دفعة واحدة',
      status: 'pending',
      category: 'agents',
      categoryLabel: 'Agents / Guardrails',
      agensiUrl: 'https://agensi.io/skills/carbonum-safe-loop-autonomous-coding-guardrails',
      description_ar: 'قواعد أمان وسقف ميزانية وعزل git worktree لحماية الوكلاء من الحلقات المفرغة واستنزاف التوكنز.'
    }
  ];

  const ORBIT_SATELLITES = [
    { id: 'carbonum', label: 'Carbonum', tag: 'ACP', color: '#a78bfa', rx: 0.43, ry: 0.34, tilt: -0.14, phase: 0.25, speed: 0.26 },
    { id: 'skilltrust', label: 'SkillTrust', tag: 'AUDIT', color: '#38f2d6', rx: 0.44, ry: 0.36, tilt: 0.12, phase: 1.50, speed: 0.26 },
    { id: 'scanzero', label: 'ScanZero', tag: 'SEC', color: '#ff7b54', rx: 0.43, ry: 0.34, tilt: 0.16, phase: 2.76, speed: 0.26 },
    { id: 'agentry-lab', label: 'Agentry Lab', tag: 'LIVE', color: '#34d399', rx: 0.41, ry: 0.36, tilt: -0.12, phase: 4.02, speed: 0.26 },
    { id: 'ui-ux-catalog-vol1', label: 'Catalog 60', tag: 'VOL.1', color: '#f5b971', rx: 0.43, ry: 0.35, tilt: 0.10, phase: 5.28, speed: 0.26 }
  ];

  let storeProducts = FALLBACK_PRODUCTS.slice();
  let catalogData = null;
  let activeLens = 'all';
  let activeCatFamily = 'all';
  let catQuery = '';
  let catExpanded = true;
  let currentLang = 'ar';
  let activeTab = 'catalog';
  let isTabSwitching = false;
  let openStyleNum = null;
  let soundEnabled = false;
  let audioCtx = null;
  let toastTimer = null;
  let simRunning = false;
  let cmdSelectedIdx = 0;
  let cmdFiltered = [];

  /* ========================================================================
     2. Web Audio Micro-Synth (Zero External Audio Files)
     ======================================================================== */

  function ensureAudio() {
    if (!soundEnabled) return null;
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtx = new AC();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq = 520, duration = 0.055, type = 'sine', volume = 0.045) {
    const ctx = ensureAudio();
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      osc.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 1.18), now + duration);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    } catch (_) {}
  }

  const sfx = {
    hover: () => playTone(680, 0.03, 'sine', 0.018),
    click: () => playTone(440, 0.06, 'triangle', 0.045),
    xray: () => {
      playTone(320, 0.09, 'sawtooth', 0.025);
      setTimeout(() => playTone(640, 0.11, 'sine', 0.03), 55);
    },
    pulse: (step) => playTone(380 + step * 110, 0.12, 'triangle', 0.04)
  };

  /* ========================================================================
     3. Helpers & Toast
     ======================================================================== */

  const toastEl = document.getElementById('toast');

  function escapeHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function getAllNodes() {
    const prodNodes = storeProducts.map((p) => ({
      id: p.id,
      num: `SKILL-${p.num}`,
      title: p.title_ar || p.name,
      subtitle: p.categoryLabel || 'Agentry Store Skill',
      category: p.category || 'ui',
      tags: [p.category || 'ui', p.status === 'live' ? 'live' : 'pending'],
      accent: p.category === 'agents' ? '#a78bfa' : '#f5b971',
      span: p.num === '00' ? 'span-wide' : '',
      status: p.status || 'live',
      statusText: p.status === 'live' ? 'LIVE · متاح الآن' : 'قيد المراجعة / قريباً',
      priceLabel: p.priceLabel_ar || p.priceLabel || 'مجاني',
      desc: p.description_ar || p.description_en || '',
      specs: [p.categoryLabel || 'Agensi Skill', p.status === 'live' ? 'Grade A Ready' : 'In Review'],
      metrics: [
        { label: 'التسعير', value: p.priceLabel_ar || p.priceLabel || 'مجاني' },
        { label: 'التصنيف', value: p.category === 'agents' ? 'وكلاء / MCP' : 'واجهات UI' },
        { label: 'الحالة', value: p.status === 'live' ? 'متاح الآن' : 'قريباً' }
      ],
      command: p.num === '00'
        ? '# UI/UX Design Systems Catalog Vol.1 (60 Styles)\n# Samples: ./assets/catalog/UI-UX-Catalog-Sample-AR.pdf'
        : `agensi install ${p.id}`,
      primaryUrl: p.agensiUrl || 'https://www.agensi.io/r/AGENTRYSPACE',
      primaryLabel: p.status === 'live' ? 'احصل على المهارة على Agensi ↗' : 'معاينة على Agensi ↗',
      secondaryUrl: p.samplePdfAr || (p.num === '00' ? '#catalog' : './lab/'),
      secondaryLabel: p.samplePdfAr ? 'تحميل عينة PDF العربية ↓' : 'افتح المختبر ↗',
      keywords: `${p.id} ${p.title_ar || ''} ${p.description_ar || ''} ${p.categoryLabel || ''}`.toLowerCase()
    }));
    return [...ECOSYSTEM_ITEMS, ...prodNodes];
  }

  /* ========================================================================
     4. 3D Neural Starfield Canvas + Cursor Raycast
     ======================================================================== */

  const pointer = {
    x: window.innerWidth * 0.5,
    y: window.innerHeight * 0.5,
    tx: window.innerWidth * 0.5,
    ty: window.innerHeight * 0.5,
    active: false
  };

  function initNeuralCanvas() {
    const canvas = document.getElementById('neuralCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let nodes = [];

    function createNodes() {
      const count = window.innerWidth < 768 ? 40 : 78;
      nodes = Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 1400,
        y: (Math.random() - 0.5) * 900,
        z: 180 + Math.random() * 820,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.24,
        vz: -0.35 - Math.random() * 0.35,
        hue: Math.random() > 0.65 ? '#f5b971' : '#38f2d6'
      }));
    }

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    function frame() {
      ctx.clearRect(0, 0, w, h);
      const isXray = document.documentElement.dataset.mode === 'xray';
      const parX = ((pointer.x / Math.max(1, w)) - 0.5) * -42;
      const parY = ((pointer.y / Math.max(1, h)) - 0.5) * -32;
      const proj = [];

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          n.z += n.vz;
          if (n.z < 120) {
            n.z = 980;
            n.x = (Math.random() - 0.5) * 1400;
            n.y = (Math.random() - 0.5) * 900;
          }
        }
        const scale = 520 / n.z;
        const sx = w * 0.5 + (n.x + parX) * scale;
        const sy = h * 0.5 + (n.y + parY) * scale;
        if (sx < -60 || sx > w + 60 || sy < -60 || sy > h + 60) continue;
        const r = Math.max(0.8, Math.min(2.8, scale * 1.45));
        const alpha = Math.max(0.14, Math.min(0.85, (1000 - n.z) / 880));
        proj.push({ sx, sy, r, alpha, hue: isXray ? '#38f2d6' : n.hue });
      }

      // Inter-node links (dist < 135px)
      ctx.lineWidth = 0.75;
      for (let i = 0; i < proj.length; i++) {
        const a = proj[i];
        for (let j = i + 1; j < proj.length; j++) {
          const b = proj[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < 135) {
            const op = (1 - dist / 135) * (isXray ? 0.34 : 0.16);
            ctx.strokeStyle = isXray
              ? `rgba(56, 242, 214, ${op.toFixed(3)})`
              : `rgba(182, 192, 212, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Cyan Cursor Raycast (cdist < 170px)
      if (pointer.active && finePointer) {
        ctx.lineWidth = 1;
        for (let i = 0; i < proj.length; i++) {
          const p = proj[i];
          const cdist = Math.hypot(p.sx - pointer.x, p.sy - pointer.y);
          if (cdist < 170) {
            const op = (1 - cdist / 170) * 0.55;
            ctx.strokeStyle = `rgba(56, 242, 214, ${op.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.sx, p.sy);
            ctx.stroke();
          }
        }
      }

      // Render star nodes
      for (let i = 0; i < proj.length; i++) {
        const p = proj[i];
        ctx.fillStyle = p.hue;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!reducedMotion) requestAnimationFrame(frame);
    }

    frame();
  }

  /* ========================================================================
     5. Custom Spatial Cursor (Exact Dot + Smooth Lerp Ring) & Kinetic Glow
     ======================================================================== */

  const cursorEl = document.getElementById('spatialCursor');
  const cursorRingEl = document.getElementById('cursorRing') || cursorEl?.querySelector('.cursor-ring');
  const cursorDotEl = document.getElementById('cursorDot') || cursorEl?.querySelector('.cursor-dot');
  const cursorLabelEl = document.getElementById('cursorLabel');
  const heroWordmarkEl = document.getElementById('heroWordmark');

  if (finePointer) {
    let lastHoverTarget = null;
    let cursorInitialized = false;

    document.addEventListener('mousemove', (e) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.active = true;

      if (!cursorInitialized) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        cursorInitialized = true;
      }

      document.body.classList.add('custom-cursor-active');
      if (cursorEl) cursorEl.classList.add('is-visible');

      // Snap dot immediately to real pointer coordinates (zero latency, exact center)
      if (cursorDotEl) {
        cursorDotEl.style.transform = `translate3d(${pointer.tx}px, ${pointer.ty}px, 0) translate(-50%, -50%)`;
      }

      // Subtle spatial depth parallax on giant AGENTRY wordmark
      if (heroWordmarkEl && !reducedMotion && window.scrollY < window.innerHeight) {
        const px = ((e.clientX / window.innerWidth) - 0.5) * -22;
        const py = ((e.clientY / window.innerHeight) - 0.5) * -14;
        heroWordmarkEl.style.transform = `translate(calc(-50% + ${px.toFixed(1)}px), calc(-50% + ${py.toFixed(1)}px))`;
      }

      // Contextual cursor label
      const tagged = e.target.closest('[data-cursor]');
      if (cursorEl && cursorLabelEl) {
        if (tagged) {
          const txt = tagged.getAttribute('data-cursor');
          cursorLabelEl.textContent = txt;
          cursorEl.classList.add('has-label');
          if (tagged !== lastHoverTarget) {
            lastHoverTarget = tagged;
            sfx.hover();
          }
        } else {
          cursorEl.classList.remove('has-label');
          lastHoverTarget = null;
        }
      }
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      pointer.active = false;
      document.body.classList.remove('custom-cursor-active');
      if (cursorEl) cursorEl.classList.remove('is-visible');
    });

    // Smooth Lerp loop for outer ring & contextual label only
    (function cursorLoop() {
      if (cursorInitialized) {
        pointer.x += (pointer.tx - pointer.x) * 0.22;
        pointer.y += (pointer.ty - pointer.y) * 0.22;
        if (cursorRingEl) {
          cursorRingEl.style.transform = `translate3d(${pointer.x.toFixed(2)}px, ${pointer.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
        }
        if (cursorLabelEl) {
          cursorLabelEl.style.transform = `translate3d(${(pointer.x + 22).toFixed(2)}px, ${(pointer.y + 22).toFixed(2)}px, 0)`;
        }
      }
      requestAnimationFrame(cursorLoop);
    })();
  }

  // Liquid Glass Specular Tracking + 3D Bento Tilt via delegated pointer events
  function bindSpecularAndTilt() {
    if (!finePointer) return;
    document.addEventListener('pointermove', (e) => {
      const panel = e.target.closest('.glass-panel, .bento-card');
      if (!panel) return;
      const rect = panel.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      panel.style.setProperty('--mx', `${x}px`);
      panel.style.setProperty('--my', `${y}px`);
      panel.style.setProperty('--glow-opacity', '1');

      if (panel.classList.contains('bento-card') && !reducedMotion) {
        const rx = ((y / rect.height) - 0.5) * -8;
        const ry = ((x / rect.width) - 0.5) * 9;
        panel.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-2px)`;
      }
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const panel = e.target.closest('.glass-panel, .bento-card');
      if (!panel || panel.contains(e.relatedTarget)) return;
      panel.style.setProperty('--glow-opacity', '0');
      if (panel.classList.contains('bento-card')) {
        panel.style.transform = '';
      }
    }, { passive: true });
  }

  /* ========================================================================
     6. Expanded 3D Orbiting Satellites (Interwoven Behind & In Front of AGENTRY)
     ======================================================================== */

  function initOrbitSatellites() {
    const container = document.getElementById('orbitSatellites');
    const scene = document.getElementById('orbitScene');
    const coreSubEl = document.getElementById('coreStatusSub');
    if (!container || !scene) return;
    const defaultCoreLabel = () => (currentLang === 'en' ? '60 FREE STYLES' : '60 FREE STYLES');

    container.innerHTML = ORBIT_SATELLITES.map((s) => `
      <button type="button" class="orbit-sat" data-inspect="${escapeHtml(s.id)}" data-sat-meta="${escapeHtml(s.label.toUpperCase())} // ${escapeHtml(s.tag)}" data-cursor="INSPECT ${escapeHtml(s.label.toUpperCase())}" style="--sat-color:${s.color}">
        <span class="sat-dot"></span>
        <span>${escapeHtml(s.label)}</span>
        <span class="sat-tag mono">${escapeHtml(s.tag)}</span>
      </button>
    `).join('');

    const satEls = Array.from(container.querySelectorAll('.orbit-sat'));
    let t = 0;
    let speedMul = 1;
    let targetSpeed = 1;

    scene.addEventListener('mouseenter', () => { targetSpeed = 0.22; });
    scene.addEventListener('mouseleave', () => {
      targetSpeed = 1;
      if (coreSubEl) coreSubEl.textContent = defaultCoreLabel();
    });

    satEls.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        targetSpeed = 0.08;
        if (coreSubEl) coreSubEl.textContent = el.getAttribute('data-sat-meta') || defaultCoreLabel();
      });
      el.addEventListener('mouseleave', () => {
        targetSpeed = 0.22;
        if (coreSubEl) coreSubEl.textContent = defaultCoreLabel();
      });
    });

    function tick() {
      const rect = scene.getBoundingClientRect();
      const isCompact = window.innerWidth <= 720;
      const w = Math.max(280, rect.width || 960);
      const h = Math.max(260, rect.height || 520);
      const radX = Math.min(w * (isCompact ? 0.37 : 0.43), isCompact ? 136 : 440);
      const radY = Math.min(h * (isCompact ? 0.34 : 0.37), isCompact ? 118 : 196);

      if (!reducedMotion) {
        speedMul += (targetSpeed - speedMul) * 0.08;
        t += 0.013 * speedMul;
      }

      ORBIT_SATELLITES.forEach((s, idx) => {
        const el = satEls[idx];
        if (!el) return;
        const angle = s.phase + t * s.speed;
        const x0 = Math.cos(angle) * radX;
        const y0 = Math.sin(angle) * radY;
        const cosT = Math.cos(s.tilt);
        const sinT = Math.sin(s.tilt);
        const x = x0 * cosT - y0 * sinT;
        const y = x0 * sinT + y0 * cosT;

        // sin(angle) < 0 => back half (behind AGENTRY z:6); sin(angle) >= 0 => front half (in front of AGENTRY & core z:8)
        const sinA = Math.sin(angle);
        const depth = (sinA + 1) * 0.5; // 0 (deepest back) .. 1 (closest front)
        const scale = (isCompact ? 0.78 : 0.80) + depth * (isCompact ? 0.24 : 0.34);
        const opacity = 0.46 + depth * 0.54;
        const zIdx = sinA < 0
          ? Math.round(2 + (depth * 2) * 3)       // 2..5 (strictly behind AGENTRY z:6)
          : Math.round(10 + ((depth - 0.5) * 2) * 6); // 10..16 (strictly in front of AGENTRY z:6 & Core z:8)

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIdx);
        el.style.filter = sinA < -0.25 ? `blur(${((-sinA - 0.25) * 0.85).toFixed(2)}px)` : 'none';
      });

      if (!reducedMotion) requestAnimationFrame(tick);
    }

    tick();
  }

  /* ========================================================================
     7. NEURAL_ROUTER Smart Intent Matcher
     ======================================================================== */

  function initNeuralRouter() {
    const form = document.getElementById('neuralRouterForm');
    const input = document.getElementById('neuralRouterInput');
    const resultEl = document.getElementById('routerResult');
    if (!form || !input || !resultEl) return;

    function routeQuery(raw) {
      const q = raw.trim().toLowerCase();
      if (!q) {
        resultEl.hidden = true;
        return;
      }

      const nodes = getAllNodes();
      let best = nodes[0];
      let bestScore = -1;

      nodes.forEach((n) => {
        let score = 0;
        const hay = `${n.id} ${n.title} ${n.subtitle} ${n.desc} ${n.keywords || ''}`.toLowerCase();
        q.split(/\s+/).forEach((tok) => {
          if (tok.length < 2) return;
          if (hay.includes(tok)) score += 3;
          if (n.title.toLowerCase().includes(tok)) score += 4;
        });
        if (score > bestScore) {
          bestScore = score;
          best = n;
        }
      });

      // Fallback intent hints
      if (bestScore <= 0) {
        if (/تصميم|واجهة|ألوان|rtl|كتالوك|نمط/.test(q)) {
          best = nodes.find((n) => n.id === 'agentry-lab') || nodes[0];
        } else if (/أمان|فحص|ثغر|mcp|حقن/.test(q)) {
          best = nodes.find((n) => n.id === 'skilltrust') || nodes[0];
        }
      }

      sfx.click();
      resultEl.innerHTML = `
        <div class="router-res-copy">
          <span class="router-res-tag mono">MATCH FOUND // ${escapeHtml(best.num)}</span>
          <strong class="router-res-title">${escapeHtml(best.title)}</strong>
          <span class="router-res-sub">${escapeHtml(best.desc)}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="btn-cyan" style="min-height:36px;padding:6px 14px;font-size:0.78rem;" data-inspect="${escapeHtml(best.id)}">فحص البطاقة</button>
          <a href="${escapeHtml(best.primaryUrl)}" ${best.primaryUrl.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="btn-glass" style="min-height:36px;padding:6px 14px;font-size:0.78rem;">فتح مباشر ↗</a>
        </div>
      `;
      resultEl.hidden = false;
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      routeQuery(input.value);
    });

    document.querySelectorAll('[data-route-query]').forEach((chip) => {
      chip.addEventListener('click', () => {
        const q = chip.getAttribute('data-route-query') || '';
        input.value = q;
        routeQuery(q);
      });
    });
  }

  /* ========================================================================
     8. Observatory Bento Grid + Sliding Lens Bar + Subdomains Matrix
     ======================================================================== */

  const bentoGridEl = document.getElementById('bentoGrid');
  const lensBarEl = document.getElementById('lensBar');
  const lensIndicatorEl = document.getElementById('lensIndicator');
  const subdomainsGridEl = document.getElementById('subdomainsGrid');

  function positionLensIndicator(instant = false) {
    if (!lensBarEl || !lensIndicatorEl) return;
    const activeBtn = lensBarEl.querySelector('.lens-btn.is-active');
    if (!activeBtn) return;
    if (instant) lensIndicatorEl.classList.add('no-anim');
    lensIndicatorEl.style.width = `${activeBtn.offsetWidth}px`;
    lensIndicatorEl.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    if (instant) {
      void lensIndicatorEl.offsetWidth;
      requestAnimationFrame(() => lensIndicatorEl.classList.remove('no-anim'));
    }
  }

  function renderObservatory() {
    if (!bentoGridEl) return;
    const all = getAllNodes();
    const statEl = document.getElementById('statTotalNodes');
    if (statEl) statEl.textContent = String(all.length);

    const filtered = all.filter((item) => {
      if (activeLens === 'all') return true;
      if (activeLens === 'live') return item.status === 'live';
      return item.tags.includes(activeLens);
    });

    bentoGridEl.innerHTML = filtered.map((item) => {
      const spanClass = activeLens === 'all' ? item.span : '';
      const isLive = item.status === 'live';
      const isArabicPrice = /[\u0600-\u06FF]/.test(item.priceLabel || '');
      return `
        <article class="bento-card glass-panel ${spanClass}" style="--card-accent:${escapeHtml(item.accent)}" data-inspect="${escapeHtml(item.id)}" data-cursor="INSPECT" tabindex="0">
          <div class="bento-top">
            <span class="bento-badge mono"><i></i>${escapeHtml(item.num)}</span>
            <span class="bento-price${isArabicPrice ? '' : ' mono'}"${isArabicPrice ? '' : ' dir="ltr"'}>${escapeHtml(item.priceLabel)}</span>
          </div>
          <span class="bento-cat mono">${escapeHtml(item.subtitle)}</span>
          <h3 class="bento-title">${escapeHtml(item.title)}</h3>
          <p class="bento-desc">${escapeHtml(item.desc)}</p>
          <div class="bento-specs">
            ${item.specs.slice(0, 4).map((sp) => `<span class="spec-pill mono">${escapeHtml(sp)}</span>`).join('')}
          </div>
          <div class="bento-foot">
            <span class="bento-status mono ${isLive ? '' : 'pending'}">${escapeHtml(item.statusText)}</span>
            <span class="bento-cta">فحص التفاصيل ↗</span>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderSubdomains() {
    if (!subdomainsGridEl) return;
    subdomainsGridEl.innerHTML = SUBDOMAINS.map((s) => `
      <button type="button" class="sub-item" data-sub-index="${s.index}" data-cursor="${s.status === 'live' ? 'OPEN' : 'SOON'}">
        <div class="sub-item-top">
          <span class="sub-domain mono">${escapeHtml(s.subdomain)}</span>
          <span class="sub-state mono ${s.status}">${s.status === 'live' ? 'LIVE' : 'SOON'}</span>
        </div>
        <strong class="sub-name">${escapeHtml(s.title)}</strong>
        <span class="sub-desc">${escapeHtml(s.desc)}</span>
      </button>
    `).join('');

    subdomainsGridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-sub-index]');
      if (!btn) return;
      const item = SUBDOMAINS.find((x) => x.index === btn.getAttribute('data-sub-index'));
      if (!item) return;
      sfx.click();
      if (item.targetId) {
        openNodeInspector(item.targetId);
      } else if (item.targetHref) {
        if (item.targetHref.startsWith('http')) {
          window.open(item.targetHref, '_blank', 'noopener');
        } else if (item.targetHref.startsWith('#')) {
          document.querySelector(item.targetHref)?.scrollIntoView({ behavior: 'smooth' });
          showToast(`النطاق ${item.subdomain} قيد التجهيز — سجّل في بوابة الوصول المبكر.`);
        } else {
          window.location.href = item.targetHref;
        }
      }
    });
  }

  if (lensBarEl) {
    lensBarEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.lens-btn');
      if (!btn) return;
      sfx.click();
      lensBarEl.querySelectorAll('.lens-btn').forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      activeLens = btn.getAttribute('data-lens') || 'all';
      positionLensIndicator(false);
      renderObservatory();
    });

    if ('ResizeObserver' in window) {
      new ResizeObserver(() => positionLensIndicator(true)).observe(lensBarEl);
    }
  }

  /* ========================================================================
     9. Interactive 50-Style Catalog (Preserved with Liquid Glass Cards)
     ======================================================================== */

  const catGridEl = document.getElementById('catGrid');
  const catFamilyBarEl = document.getElementById('catFamilyBar');
  const catSearchEl = document.getElementById('catSearch');
  const catCountBadgeEl = document.getElementById('catCountBadge');
  const catExpandWrapEl = document.getElementById('catExpandWrap');
  const catExpandBtnEl = document.getElementById('catExpandBtn');

  const FAMILY_LABELS = {
    materials: { ar: 'الخامات والواقعية الملموسة', en: 'Tactile & Material Realism' },
    swiss: { ar: 'البساطة والخطوط السويسرية', en: 'Minimalism & Swiss Typography' },
    tech: { ar: 'التقنية والبيانات والخيال العلمي', en: 'Tech, Data & Sci-Fi' },
    bold: { ar: 'الجرأة والتمرد والتعبير البصري', en: 'Bold, Rebel & Expressive' },
    sector: { ar: 'الهويات القطاعية والعضوية الحديثة', en: 'Industry & Modern Organic' }
  };

  function getFamilyLabel(familyId, fallbackAr, fallbackEn, isEn) {
    const mapped = FAMILY_LABELS[familyId];
    if (mapped) return isEn ? mapped.en : mapped.ar;
    return isEn ? (fallbackEn || fallbackAr || '') : (fallbackAr || fallbackEn || '');
  }

  function renderCatalogFamilies() {
    if (!catFamilyBarEl || !catalogData) return;
    const isEn = currentLang === 'en';
    const pills = [
      { id: 'all', label: isEn ? `All (${catalogData.styles.length})` : `الكل (${catalogData.styles.length})` },
      ...catalogData.families.map((f) => ({
        id: f.id,
        label: getFamilyLabel(f.id, f.titleAr, f.titleEn, isEn)
      }))
    ];
    catFamilyBarEl.innerHTML = pills.map((p) => `
      <button type="button" class="cat-chip${activeCatFamily === p.id ? ' is-active' : ''}" role="tab" aria-selected="${activeCatFamily === p.id ? 'true' : 'false'}" data-fam="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>
    `).join('');
  }

  function renderCatalogGrid() {
    if (!catGridEl || !catalogData) return;
    const isEn = currentLang === 'en';
    const q = catQuery.trim().toLowerCase();
    const list = catalogData.styles.filter((st) => {
      if (activeCatFamily !== 'all' && st.familyId !== activeCatFamily) return false;
      if (!q) return true;
      const hay = `${st.num} ${st.nameAr} ${st.nameEn} ${st.familyAr} ${st.familyEn} ${(st.swatches || []).map((s) => s.hex).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    if (catCountBadgeEl) {
      catCountBadgeEl.textContent = `${list.length} / ${catalogData.styles.length}`;
    }

    if (!list.length) {
      catGridEl.innerHTML = `<div class="cat-empty-state">${isEn ? 'No styles match your search.' : 'لا توجد أنماط مطابقة لبحثك.'}</div>`;
      if (catExpandWrapEl) catExpandWrapEl.hidden = true;
      return;
    }

    const visible = list;

    catGridEl.innerHTML = visible.map((st) => {
      const miniStage = window.AgentrySpecimens ? window.AgentrySpecimens.renderGridMiniPreview(st) : '';
      const displayName = isEn ? st.nameEn : st.nameAr;
      const categoryTag = getFamilyLabel(st.familyId, st.familyAr, st.familyEn, isEn);
      return `
        <button type="button" class="cat-card" data-style-num="${escapeHtml(st.num)}" data-cursor="${escapeHtml(st.nameEn.toUpperCase())}" style="--st-accent:${escapeHtml(st.colors.accent || '#38f2d6')}">
          ${miniStage}
          <div class="cat-card-meta">
            <h3 class="cat-name">${escapeHtml(displayName)}</h3>
            <span class="cat-tag-subtle">${escapeHtml(categoryTag)}</span>
          </div>
        </button>
      `;
    }).join('');

    if (catExpandWrapEl) {
      catExpandWrapEl.hidden = true;
    }
  }

  if (catFamilyBarEl) {
    catFamilyBarEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fam]');
      if (!btn) return;
      sfx.click();
      activeCatFamily = btn.getAttribute('data-fam') || 'all';
      renderCatalogFamilies();
      renderCatalogGrid();
    });
  }

  if (catSearchEl) {
    catSearchEl.addEventListener('input', () => {
      catQuery = catSearchEl.value || '';
      renderCatalogGrid();
    });
  }

  if (catExpandBtnEl) {
    catExpandBtnEl.addEventListener('click', () => {
      sfx.click();
      catExpanded = true;
      renderCatalogGrid();
    });
  }

  if (catGridEl) {
    catGridEl.addEventListener('click', (e) => {
      const card = e.target.closest('[data-style-num]');
      if (!card) return;
      openStyleInspector(card.getAttribute('data-style-num'));
    });
  }

  /* ========================================================================
     10. Connected Workflows Pipeline Live Simulation
     ======================================================================== */

  function initPipelineSimulation() {
    const btn = document.getElementById('runSimBtn');
    const termBody = document.getElementById('termBody');
    const termState = document.getElementById('termState');
    const nodes = Array.from(document.querySelectorAll('.pipe-node'));
    const pulses = [
      document.getElementById('pulse-0-1'),
      document.getElementById('pulse-1-2'),
      document.getElementById('pulse-2-3')
    ];

    if (!btn || !termBody || !termState) return;

    const STEPS = [
      { idx: 0, tag: 'SCANZERO', cls: 't-amber', msg: 'فحص مصدري ساكن لـ 14 ملفاً — 0 حقن أوامر، 0 أسرار مسرّبة (14ms).' },
      { idx: 1, tag: 'SKILLTRUST', cls: 't-cyan', msg: 'توثيق بصمة SHA-256: 9f4e…c82a — تم منح شارة Grade A (95/100).' },
      { idx: 2, tag: 'CARBONUM', cls: 't-cyan', msg: 'إقلاع وكيل ACP في حاوية معزولة + ربط خادم MCP + متصفح حي جاهز.' },
      { idx: 3, tag: 'AGENTRY LAB', cls: 't-ok', msg: 'توليد DESIGN.md + تحقق WCAG AAA + نشر الحزمة إلى Cloudflare Edge ✓' }
    ];

    function appendLog(tag, cls, msg) {
      const line = document.createElement('div');
      line.className = 'term-line';
      const ts = new Date().toTimeString().slice(0, 8);
      line.innerHTML = `<span class="t-dim">[${ts}]</span> <span class="${cls}">[${tag}]</span> ${escapeHtml(msg)}`;
      termBody.appendChild(line);
      termBody.scrollTop = termBody.scrollHeight;
    }

    function runSimulation() {
      if (simRunning) return;
      simRunning = true;
      btn.disabled = true;
      termState.textContent = 'RUNNING';
      termBody.innerHTML = '';

      nodes.forEach((n) => n.classList.remove('is-active', 'is-done'));
      pulses.forEach((p) => p && p.classList.remove('is-firing'));

      STEPS.forEach((step, i) => {
        setTimeout(() => {
          if (i > 0) {
            nodes[i - 1]?.classList.remove('is-active');
            nodes[i - 1]?.classList.add('is-done');
          }
          nodes[i]?.classList.add('is-active');
          sfx.pulse(i);
          appendLog(step.tag, step.cls, step.msg);

          if (pulses[i]) {
            pulses[i].classList.remove('is-firing');
            void pulses[i].offsetWidth;
            pulses[i].classList.add('is-firing');
          }

          if (i === STEPS.length - 1) {
            setTimeout(() => {
              nodes[i]?.classList.remove('is-active');
              nodes[i]?.classList.add('is-done');
              termState.textContent = 'VERIFIED ✓';
              simRunning = false;
              btn.disabled = false;
              showToast('اكتملت محاكاة خط إنتاج Agentry بنجاح (Grade A ✓)');
            }, 900);
          }
        }, i * 950);
      });
    }

    btn.addEventListener('click', runSimulation);
    window.__runAgentryPipelineSim = runSimulation;
  }

  /* ========================================================================
     11. Spatial Inspector Modal (Projects, Skills & 50 Design Styles)
     ======================================================================== */

  const inspectorModalEl = document.getElementById('inspectorModal');
  const inspKickerEl = document.getElementById('inspKicker');
  const inspTitleEl = document.getElementById('inspTitle');
  const inspBodyEl = document.getElementById('inspBody');
  const inspCloseEl = document.getElementById('inspClose');

  function syncModalBodyState() {
    const anyOpen = (!inspectorModalEl.hidden) || (!cmdModalEl.hidden);
    document.body.classList.toggle('modal-open', anyOpen);
  }

  function closeInspector() {
    if (!inspectorModalEl) return;
    inspectorModalEl.hidden = true;
    openStyleNum = null;
    syncModalBodyState();
  }

  function openNodeInspector(nodeId) {
    const node = getAllNodes().find((n) => n.id === nodeId);
    if (!node || !inspectorModalEl) return;
    sfx.click();
    inspKickerEl.textContent = `${node.num} // ${node.subtitle}`;
    inspTitleEl.textContent = node.title;

    const metricsHtml = (node.metrics || []).map((m) => `
      <div class="insp-metric-box">
        <span class="insp-metric-lbl">${escapeHtml(m.label)}</span>
        <strong class="insp-metric-val mono">${escapeHtml(m.value)}</strong>
      </div>
    `).join('');

    inspBodyEl.innerHTML = `
      <p class="insp-desc">${escapeHtml(node.desc)}</p>
      <div class="insp-metrics">${metricsHtml}</div>
      <div class="insp-code-box">
        <div class="insp-code-head mono">
          <span>READY COMMAND / ENDPOINT</span>
          <button type="button" class="quick-chip mono" id="inspCopyCmd">نسخ الأمر</button>
        </div>
        <pre class="insp-pre mono">${escapeHtml(node.command)}</pre>
      </div>
      <div class="insp-actions">
        <a href="${escapeHtml(node.primaryUrl)}" ${node.primaryUrl.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="btn-amber" id="inspPrimaryLink">${escapeHtml(node.primaryLabel)}</a>
        ${node.secondaryUrl ? `<a href="${escapeHtml(node.secondaryUrl)}" ${node.secondaryUrl.startsWith('http') ? 'target="_blank" rel="noopener"' : ''} class="btn-glass" id="inspSecLink">${escapeHtml(node.secondaryLabel)}</a>` : ''}
      </div>
    `;

    const copyBtn = document.getElementById('inspCopyCmd');
    if (copyBtn) {
      copyBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(node.command); } catch (_) {}
        sfx.click();
        showToast('تم نسخ الأمر إلى الحافظة');
      };
    }

    ['inspPrimaryLink', 'inspSecLink'].forEach((id) => {
      const a = document.getElementById(id);
      if (a && a.getAttribute('href')?.startsWith('#')) {
        a.onclick = () => closeInspector();
      }
    });

    inspectorModalEl.hidden = false;
    syncModalBodyState();
  }

  function hexLuminance(hex) {
    const c = String(hex || '#FFFFFF').replace('#', '');
    if (c.length !== 6) return 1;
    const r = parseInt(c.slice(0, 2), 16) || 0;
    const g = parseInt(c.slice(2, 4), 16) || 0;
    const b = parseInt(c.slice(4, 6), 16) || 0;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function buildStyleSkillPrompt(st, prof) {
    if (st.skillPrompt && String(st.skillPrompt).trim()) {
      return st.skillPrompt.trim();
    }
    const bg = prof?.stageBg?.startsWith('#') ? prof.stageBg : st.colors.bg;
    const surface = prof?.cardBg?.startsWith('#') ? prof.cardBg : st.colors.surface;
    const ink = prof?.text?.startsWith('#') ? prof.text : st.colors.ink;
    const accent = prof?.accent?.startsWith('#') ? prof.accent : st.colors.accent;
    const border = prof?.border?.startsWith('#') ? prof.border : st.colors.border;
    const radius = prof?.radius || st.radius || '12px';
    const useCase = st.guide?.whenToUse ? `\nBest for: ${st.guide.whenToUse}` : '';
    return [
      `Design System Skill — ${st.nameEn} (${st.nameAr})`,
      `Category: ${st.familyEn} | Style #${st.num}`,
      `Feel: ${String(st.essence || '').replace(/^جوهر النمط\s*/, '').trim()}${useCase}`,
      ``,
      `Color Palette (Use strictly):`,
      `- Background: ${bg}`,
      `- Surface: ${surface}`,
      `- Text / Ink: ${ink}`,
      `- Accent: ${accent}`,
      `- Border: ${border}`,
      ``,
      `Geometry & Typography:`,
      `- Border Radius: ${radius}`,
      `- Fonts: ${st.fonts || 'Cairo / IBM Plex Sans Arabic + Space Grotesk / JetBrains Mono'}`,
      ``,
      `Instructions for AI Agent (Carbonum / Claude Code / Cursor / Codex):`,
      `Apply this cohesive visual system to the requested UI. Keep generous spacing, clear visual hierarchy, strong contrast, and 44px+ touch targets on mobile. Avoid generic gradients or unstyled browser defaults.`
    ].join('\n');
  }

  function buildShortDescription(st, isEn = false) {
    if (isEn) {
      const enEss = String(st.essenceEn || '').trim();
      const enUse = String(st.guide?.whenToUseEn || '').trim();
      if (enEss && enUse) return `${enEss} Best for: ${enUse}`;
      return enEss || enUse || '';
    }
    const rawEssence = String(st.essence || '').replace(/^جوهر النمط\s*/, '').trim();
    const rawUse = String(st.guide?.whenToUse || '').trim();
    if (rawEssence && rawUse) {
      return `${rawEssence} مناسب لـ: ${rawUse}`;
    }
    return rawEssence || rawUse || '';
  }

  function setCopyFeedback(btn, labelText, ms = 1500) {
    if (!btn) return;
    if (!btn.dataset.origLabel) {
      btn.dataset.origLabel = btn.textContent.trim();
    }
    const lockedWidth = btn.getBoundingClientRect().width;
    if (lockedWidth > 0) btn.style.minWidth = `${Math.ceil(lockedWidth)}px`;
    btn.textContent = labelText;
    btn.classList.add('is-copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.textContent = btn.dataset.origLabel || labelText;
      btn.classList.remove('is-copied');
      btn.style.minWidth = '';
    }, ms);
  }

  function openStyleInspector(num) {
    if (!catalogData || !inspectorModalEl) return;
    const st = catalogData.styles.find((x) => x.num === num);
    if (!st) return;
    openStyleNum = num;
    sfx.click();

    const isEn = currentLang === 'en';
    const spec = window.AgentrySpecimens
      ? window.AgentrySpecimens.renderSpecimenPreview(st, currentLang)
      : null;
    const prof = spec?.profile;

    const categoryLabel = getFamilyLabel(st.familyId, st.familyAr, st.familyEn, isEn);
    inspKickerEl.textContent = `${categoryLabel} · #${st.num}`;
    inspKickerEl.classList.toggle('mono', isEn);
    inspKickerEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');

    inspTitleEl.innerHTML = isEn
      ? `${escapeHtml(st.nameEn)}`
      : `${escapeHtml(st.nameAr)}<span dir="ltr" style="display:block;font-size:0.72em;font-weight:500;opacity:0.68;margin-top:2px;unicode-bidi:isolate;">${escapeHtml(st.nameEn)}</span>`;
    inspTitleEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');

    const swatchesHtml = (st.swatches || []).slice(0, 5).map((s) => `
      <button type="button" class="insp-sw" data-copy-hex="${escapeHtml(s.hex)}" aria-label="${isEn ? 'Copy' : 'نسخ'} ${escapeHtml(s.hex)}">
        <i style="background:${escapeHtml(s.hex)};"></i>
        <span class="mono" dir="ltr">${escapeHtml(s.hex)}</span>
      </button>
    `).join('');

    const shortDesc = buildShortDescription(st, isEn);
    const skillPrompt = buildStyleSkillPrompt(st, prof);
    const cssTokens = spec?.cssTokens || `/* ${st.nameEn} Tokens */\n:root {\n  --bg: ${st.colors.bg};\n  --surface: ${st.colors.surface};\n  --ink: ${st.colors.ink};\n  --accent: ${st.colors.accent};\n  --border: ${st.colors.border};\n  --radius: ${st.radius || '12px'};\n}`;

    inspBodyEl.innerHTML = `
      ${spec ? spec.html : ''}
      ${shortDesc ? `<p class="insp-desc insp-desc-concise" dir="${isEn ? 'ltr' : 'rtl'}">${escapeHtml(shortDesc)}</p>` : ''}
      <div class="insp-swatches-block">
        <div class="insp-sub-label${isEn ? ' mono' : ''}" dir="${isEn ? 'ltr' : 'rtl'}">${isEn ? 'COLOR PALETTE — TAP TO COPY HEX' : 'لوحة الألوان — انقر لنسخ الكود'}</div>
        <div class="insp-swatches">${swatchesHtml}</div>
      </div>
      <div class="insp-sticky-actions">
        <button type="button" class="btn-amber insp-action-btn" id="inspCopyStylePrompt">
          ${isEn ? 'Copy Agent Skill' : 'نسخ مهارة الوكيل'}
        </button>
        <button type="button" class="btn-glass insp-action-btn" id="inspCopyCssTokens">
          ${isEn ? 'Copy Code / Tokens' : 'نسخ الكود / الرموز'}
        </button>
      </div>
    `;

    if (window.AgentrySpecimens) {
      window.AgentrySpecimens.bindSpecimenInteractions(inspBodyEl, (msg) => {
        sfx.click();
        showToast(msg);
      }, currentLang);
    }

    const copiedBadge = isEn ? 'Copied ✓' : 'تم النسخ ✓';

    inspBodyEl.querySelectorAll('[data-copy-hex]').forEach((b) => {
      b.onclick = async () => {
        const hx = b.getAttribute('data-copy-hex');
        const label = b.querySelector('span');
        await copyTextSafe(hx);
        sfx.click();
        if (label) {
          if (!label.dataset.origHex) label.dataset.origHex = hx;
          label.textContent = copiedBadge;
          b.classList.add('is-copied');
          clearTimeout(b._hexTimer);
          b._hexTimer = setTimeout(() => {
            label.textContent = label.dataset.origHex;
            b.classList.remove('is-copied');
          }, 1500);
        }
        showToast(isEn ? `Copied ${hx} ✓` : `تم نسخ اللون ${hx} ✓`);
      };
    });

    const cpPrompt = document.getElementById('inspCopyStylePrompt');
    if (cpPrompt) {
      cpPrompt.onclick = async () => {
        await copyTextSafe(skillPrompt);
        sfx.click();
        setCopyFeedback(cpPrompt, copiedBadge);
        showToast(isEn ? 'Agent Skill copied ✓' : 'تم نسخ مهارة الوكيل بنجاح ✓');
      };
    }

    const cpCss = document.getElementById('inspCopyCssTokens');
    if (cpCss) {
      cpCss.onclick = async () => {
        await copyTextSafe(cssTokens);
        sfx.click();
        setCopyFeedback(cpCss, copiedBadge);
        showToast(isEn ? 'Code / Tokens copied ✓' : 'تم نسخ الكود والرموز بنجاح ✓');
      };
    }

    inspectorModalEl.hidden = false;
    const sheetEl = document.getElementById('inspectorSheet');
    if (sheetEl) {
      sheetEl.style.transform = '';
      sheetEl.style.transition = '';
      sheetEl.scrollTop = 0;
    }
    syncModalBodyState();
  }

  if (inspCloseEl) inspCloseEl.addEventListener('click', closeInspector);
  if (inspectorModalEl) {
    inspectorModalEl.addEventListener('click', (e) => {
      if (e.target === inspectorModalEl) closeInspector();
    });
  }

  // Global delegated click/enter on any [data-inspect]
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-inspect]');
    if (!target) return;
    openNodeInspector(target.getAttribute('data-inspect'));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.activeElement?.hasAttribute('data-inspect')) {
      openNodeInspector(document.activeElement.getAttribute('data-inspect'));
    }
  });

  /* ========================================================================
     12. Command Palette (Ctrl+K / Cmd+K)
     ======================================================================== */

  const cmdModalEl = document.getElementById('cmdModal');
  const cmdInputEl = document.getElementById('cmdInput');
  const cmdResultsEl = document.getElementById('cmdResults');

  function getCommandEntries() {
    const actions = [
      { title: 'الانتقال إلى الأدوات (Carbonum · SkillTrust · Agensi)', sub: 'عرض البطاقات الثلاث المباشرة', kind: 'TAB', run: () => switchTab('tools') },
      { title: 'فتح مختبر Agentry Lab المجاني', sub: 'مولّد DESIGN.md وفاحص تباين WCAG وكود RTL', kind: 'LINK', run: () => { window.location.href = './lab/'; } },
      { title: 'فتح Carbonum', sub: 'carbonum.space', kind: 'LINK', run: () => window.open('https://carbonum.space', '_blank', 'noopener') },
      { title: 'تصفح متجر Agensi', sub: 'agensi.io/r/AGENTRYSPACE', kind: 'STORE', run: () => window.open('https://www.agensi.io/r/AGENTRYSPACE', '_blank', 'noopener') }
    ];

    const nodes = getAllNodes().map((n) => ({
      title: n.title,
      sub: n.subtitle,
      kind: n.num,
      search: `${n.title} ${n.subtitle} ${n.desc} ${n.keywords || ''}`,
      run: () => openNodeInspector(n.id)
    }));

    const styles = (catalogData?.styles || []).map((st) => ({
      title: `${st.nameAr} (${st.nameEn})`,
      sub: `${st.familyAr} · FREE`,
      kind: 'STYLE',
      search: `${st.num} ${st.nameAr} ${st.nameEn} ${st.familyAr} ${st.familyEn}`,
      run: () => openStyleInspector(st.num)
    }));

    return [...actions, ...nodes, ...styles];
  }

  function renderCmdResults(q = '') {
    if (!cmdResultsEl) return;
    const term = q.trim().toLowerCase();
    const all = getCommandEntries();
    cmdFiltered = all.filter((e) => {
      if (!term) return e.kind !== 'STYLE';
      const hay = `${e.title} ${e.sub} ${e.kind} ${e.search || ''}`.toLowerCase();
      return hay.includes(term);
    }).slice(0, 14);

    cmdSelectedIdx = 0;
    if (!cmdFiltered.length) {
      cmdResultsEl.innerHTML = `<div class="cmd-row-sub" style="padding:18px;text-align:center;">لا توجد نتائج مطابقة لـ «${escapeHtml(q)}»</div>`;
      return;
    }

    cmdResultsEl.innerHTML = cmdFiltered.map((e, i) => `
      <button type="button" class="cmd-row${i === 0 ? ' is-selected' : ''}" data-cmd-idx="${i}" role="option">
        <span class="cmd-row-main">
          <strong class="cmd-row-title">${escapeHtml(e.title)}</strong>
          <span class="cmd-row-sub">${escapeHtml(e.sub)}</span>
        </span>
        <span class="cmd-row-kind mono">${escapeHtml(e.kind)}</span>
      </button>
    `).join('');
  }

  function openCmdPalette() {
    if (!cmdModalEl || !cmdInputEl) return;
    sfx.click();
    cmdModalEl.hidden = false;
    syncModalBodyState();
    cmdInputEl.value = '';
    renderCmdResults('');
    setTimeout(() => cmdInputEl.focus(), 20);
  }

  function closeCmdPalette() {
    if (!cmdModalEl) return;
    cmdModalEl.hidden = true;
    syncModalBodyState();
  }

  function runSelectedCmd(idx) {
    const entry = cmdFiltered[idx];
    if (!entry) return;
    closeCmdPalette();
    entry.run();
  }

  if (cmdInputEl) {
    cmdInputEl.addEventListener('input', () => renderCmdResults(cmdInputEl.value));
    cmdInputEl.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdSelectedIdx = Math.min(cmdFiltered.length - 1, cmdSelectedIdx + 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdSelectedIdx = Math.max(0, cmdSelectedIdx - 1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        runSelectedCmd(cmdSelectedIdx);
        return;
      } else {
        return;
      }
      cmdResultsEl.querySelectorAll('.cmd-row').forEach((r, i) => {
        r.classList.toggle('is-selected', i === cmdSelectedIdx);
        if (i === cmdSelectedIdx) r.scrollIntoView({ block: 'nearest' });
      });
    });
  }

  if (cmdResultsEl) {
    cmdResultsEl.addEventListener('click', (e) => {
      const row = e.target.closest('[data-cmd-idx]');
      if (!row) return;
      runSelectedCmd(Number(row.getAttribute('data-cmd-idx')));
    });
  }

  if (cmdModalEl) {
    cmdModalEl.addEventListener('click', (e) => {
      if (e.target === cmdModalEl) closeCmdPalette();
    });
  }

  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmdPalette);
  document.getElementById('dockSearchBtn')?.addEventListener('click', openCmdPalette);
  document.getElementById('heroCmdCapsule')?.addEventListener('click', openCmdPalette);
  document.getElementById('coreSingularity')?.addEventListener('click', openCmdPalette);

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModalEl.hidden) openCmdPalette();
      else closeCmdPalette();
    } else if (e.key === 'Escape') {
      if (!cmdModalEl.hidden) closeCmdPalette();
      if (!inspectorModalEl.hidden) closeInspector();
    }
  });

  /* ========================================================================
     13. X-Ray Blueprint Mode, Sound Toggle, Portal Form & Scroll Spy
     ======================================================================== */

  const xrayBtn = document.getElementById('xrayToggle');
  const dockXrayBtn = document.getElementById('dockXrayBtn');
  const soundBtn = document.getElementById('soundToggle');

  function toggleXray() {
    const isXray = document.documentElement.dataset.mode === 'xray';
    const next = isXray ? 'spatial' : 'xray';
    document.documentElement.dataset.mode = next;
    const pressed = next === 'xray';
    xrayBtn?.setAttribute('aria-pressed', String(pressed));
    dockXrayBtn?.setAttribute('aria-pressed', String(pressed));
    sfx.xray();
    showToast(pressed ? 'تم تفعيل وضع الأشعة المعمارية (X-Ray Blueprint)' : 'العودة إلى الوضع المكاني (Liquid Glass 2.0)');
  }

  xrayBtn?.addEventListener('click', toggleXray);
  dockXrayBtn?.addEventListener('click', toggleXray);

  soundBtn?.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundBtn.setAttribute('aria-pressed', String(soundEnabled));
    if (soundEnabled) {
      sfx.click();
      showToast('تم تفعيل الصوت المكاني الخفيف 🔊');
    } else {
      showToast('تم كتم الصوت المكاني');
    }
  });

  // Direct Payment & Official Email Copy Buttons (#portal)
  async function copyTextSafe(val) {
    try {
      await navigator.clipboard.writeText(val);
      return true;
    } catch (_) {
      try {
        const ta = document.createElement('textarea');
        ta.value = val;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
        return true;
      } catch (__) {
        return false;
      }
    }
  }

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy-value]');
    if (!btn) return;
    const val = btn.getAttribute('data-copy-value') || '';
    const msg = btn.getAttribute('data-copy-label') || `تم النسخ: ${val}`;
    await copyTextSafe(val);
    sfx.click();
    setCopyFeedback(btn, currentLang === 'en' ? 'Copied ✓' : 'تم النسخ ✓', 1500);
    showToast(msg);
  });

  /* ========================================================================
     13b. Tab Mounting System + Curtain Wipe Transition + Drag-to-Close Sheet
     ======================================================================== */

  const tabStageEl = document.getElementById('tabStage');
  const curtainWipeEl = document.getElementById('curtainWipe');
  const VALID_TABS = ['catalog', 'tools'];
  const tabNodes = new Map();

  if (tabStageEl) {
    VALID_TABS.forEach((id) => {
      const el = document.getElementById(`view-${id}`);
      if (el) {
        tabNodes.set(id, el);
      }
    });
  }

  function syncDockActive(tabId) {
    document.querySelectorAll('.dock-item[data-tab]').forEach((btn) => {
      const isActive = btn.getAttribute('data-tab') === tabId;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-current', isActive ? 'page' : 'false');
    });
  }

  function mountOnlyTab(tabId) {
    if (!tabStageEl) return;
    const targetNode = tabNodes.get(tabId);
    if (!targetNode) return;

    // Unmount all other tabs from the live DOM to eliminate mobile scroll flicker
    tabNodes.forEach((node, id) => {
      if (id !== tabId && node.parentNode === tabStageEl) {
        node.hidden = true;
        node.remove();
      }
    });

    if (targetNode.parentNode !== tabStageEl) {
      targetNode.hidden = false;
      tabStageEl.appendChild(targetNode);
    } else {
      targetNode.hidden = false;
    }

    activeTab = tabId;
    syncDockActive(tabId);

    if (tabId === 'observatory') {
      requestAnimationFrame(() => positionLensIndicator(true));
    }
  }

  function switchTab(rawId, { animate = true, updateHash = true } = {}) {
    const id = VALID_TABS.includes(rawId) ? rawId : 'catalog';
    if (id === activeTab && tabNodes.get(id)?.parentNode === tabStageEl) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (isTabSwitching) return;
    closeInspector();
    closeCmdPalette();

    const finishSwap = () => {
      mountOnlyTab(id);
      window.scrollTo({ top: 0, behavior: 'auto' });
      if (updateHash && window.location.hash !== `#${id}`) {
        history.replaceState(null, '', `#${id}`);
      }
    };

    if (!animate || reducedMotion || !curtainWipeEl) {
      finishSwap();
      return;
    }

    isTabSwitching = true;
    sfx.click();
    curtainWipeEl.classList.remove('is-leaving');
    curtainWipeEl.classList.add('is-active');

    setTimeout(() => {
      finishSwap();
      curtainWipeEl.classList.remove('is-active');
      curtainWipeEl.classList.add('is-leaving');
      setTimeout(() => {
        curtainWipeEl.classList.remove('is-leaving');
        isTabSwitching = false;
      }, 260);
    }, 200);
  }

  document.addEventListener('click', (e) => {
    const tabBtn = e.target.closest('[data-tab], [data-switch-tab]');
    if (!tabBtn) return;
    const nextTab = tabBtn.getAttribute('data-tab') || tabBtn.getAttribute('data-switch-tab');
    if (!nextTab) return;
    e.preventDefault();
    switchTab(nextTab, { animate: true, updateHash: true });
  });

  function resolveTabFromHash() {
    const h = window.location.hash.replace('#', '').toLowerCase();
    if (h === 'tools' || h === 'observatory' || h === 'store' || h === 'index') return 'tools';
    return 'catalog';
  }

  window.addEventListener('hashchange', () => {
    const next = resolveTabFromHash();
    if (next !== activeTab) {
      switchTab(next, { animate: true, updateHash: false });
    }
  });

  // AR / EN Subtitle & Home UI Toggle
  const langToggleBtn = document.getElementById('langToggleBtn');
  const valuePropTextEl = document.getElementById('valuePropText');
  const softDiscoveryTextEl = document.getElementById('softDiscoveryText');

  function applyHomeLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'ar';
    const isEn = currentLang === 'en';
    try { localStorage.setItem('agentry_lang', currentLang); } catch (_) {}

    document.documentElement.lang = currentLang;
    document.documentElement.dir = isEn ? 'ltr' : 'rtl';
    document.title = isEn
      ? 'Agentry — Interactive Visual Systems Catalog (60 Free Styles) | agentry.space'
      : 'Agentry — الكتالوج التفاعلي للأنظمة البصرية (60 نمط مجاني) | agentry.space';

    if (langToggleBtn) {
      langToggleBtn.textContent = isEn ? 'AR' : 'EN';
      langToggleBtn.setAttribute('aria-label', isEn ? 'التبديل إلى العربية' : 'Switch to English');
    }
    if (valuePropTextEl) {
      valuePropTextEl.textContent = isEn
        ? 'Interactive Visual Systems Catalog — 60 Free Styles'
        : 'الكتالوج التفاعلي للأنظمة البصرية — 60 نمط مجاني';
      valuePropTextEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    }
    if (catSearchEl) {
      catSearchEl.placeholder = isEn
        ? 'Search by name, category, or HEX color...'
        : 'ابحث بالاسم أو التصنيف أو كود لون HEX...';
      catSearchEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    }
    if (softDiscoveryTextEl) {
      softDiscoveryTextEl.innerHTML = isEn
        ? 'All 60 visual systems are 100% free to explore and copy. To browse our tools, open <button type="button" class="soft-tab-link" data-switch-tab="tools">[Tools]</button> or visit <a href="./lab/" class="soft-tab-link">[Lab]</a> from the bottom dock.'
        : 'جميع الأنماط البصرية الـ 60 مجانية بالكامل للاستكشاف والنسخ المباشر. لاستكشاف أدواتنا يمكنك فتح <button type="button" class="soft-tab-link" data-switch-tab="tools">[الأدوات]</button> أو زيارة <a href="./lab/" class="soft-tab-link">[المختبر]</a> من الشريط السفلي.';
      softDiscoveryTextEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    }

    // Bottom Dock & Tools Tab & Footer & Command Palette
    const setTxt = (id, ar, en) => { const el = document.getElementById(id); if (el) el.textContent = isEn ? en : ar; };
    setTxt('dockCatalogLbl', 'الكتالوج', 'Catalog');
    setTxt('dockLabLbl', 'المختبر', 'Lab');
    setTxt('dockToolsLbl', 'الأدوات', 'Tools');
    setTxt('toolsTitle', 'الأدوات', 'Tools');
    setTxt('toolsDesc', 'أدوات ومنصات منظومة Agentry المباشرة — واضحة ومجانية الوصول.', 'Direct tools and platforms of the Agentry ecosystem — clear and free to access.');
    setTxt('toolCarbonumDesc', 'بيئة عمل سحابية وتطبيق Android لتشغيل وكلاء البرمجة وإدارتهم بسهولة.', 'Cloud workspace and Android app to run and manage AI coding agents effortlessly.');
    setTxt('toolCarbonumBtn', 'فتح Carbonum ↗', 'Open Carbonum ↗');
    setTxt('toolSkilltrustDesc', 'تدقيق أمني سريع لمهارات الوكلاء للتأكد من سلامتها قبل التشغيل.', 'Fast security auditing for AI agent skills before execution.');
    setTxt('toolSkilltrustBtn', 'فتح SkillTrust ↗', 'Open SkillTrust ↗');
    setTxt('toolAgensiDesc', 'المتجر الرسمي لاكتشاف وتحميل المهارات الجاهزة لوكلاء الذكاء الاصطناعي.', 'Official store to discover and install ready-to-use AI agent skills.');
    setTxt('toolAgensiBtn', 'فتح متجر Agensi ↗', 'Open Agensi Store ↗');
    setTxt('footCatalogBtn', 'الكتالوج', 'Catalog');
    setTxt('footLabLink', 'المختبر', 'Lab');
    setTxt('footToolsBtn', 'الأدوات', 'Tools');
    setTxt('cmdHintText', '↑↓ للتنقل · Enter للفتح · ESC للإغلاق', '↑↓ Navigate · Enter Open · ESC Close');
    if (cmdInputEl) {
      cmdInputEl.placeholder = isEn ? 'Search 60 styles or tools...' : 'ابحث في الأنماط الـ 60 أو الأدوات...';
      cmdInputEl.setAttribute('dir', isEn ? 'ltr' : 'rtl');
    }

    renderCatalogFamilies();
    renderCatalogGrid();
    if (openStyleNum && !inspectorModalEl.hidden) {
      openStyleInspector(openStyleNum);
    }
  }

  langToggleBtn?.addEventListener('click', () => {
    sfx.click();
    applyHomeLang(currentLang === 'ar' ? 'en' : 'ar');
  });

  // Smooth Drag-to-Close on Preview Sheet (Mobile / Touch / Pointer)
  function initSheetDragToClose() {
    const sheet = document.getElementById('inspectorSheet');
    const handle = document.getElementById('sheetDragHandle');
    if (!sheet || !handle) return;

    let startY = 0;
    let deltaY = 0;
    let dragging = false;

    const onStart = (y) => {
      if (inspectorModalEl.hidden) return;
      dragging = true;
      startY = y;
      deltaY = 0;
      sheet.style.transition = 'none';
    };

    const onMove = (y, e) => {
      if (!dragging) return;
      deltaY = Math.max(0, y - startY);
      if (deltaY > 0 && e?.cancelable) e.preventDefault();
      sheet.style.transform = `translateY(${deltaY}px)`;
    };

    const onEnd = () => {
      if (!dragging) return;
      dragging = false;
      sheet.style.transition = 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)';
      if (deltaY > 96) {
        sheet.style.transform = 'translateY(100%)';
        setTimeout(() => {
          closeInspector();
          sheet.style.transform = '';
          sheet.style.transition = '';
        }, 180);
      } else {
        sheet.style.transform = '';
        setTimeout(() => { sheet.style.transition = ''; }, 230);
      }
      deltaY = 0;
    };

    handle.addEventListener('touchstart', (e) => {
      if (e.touches[0]) onStart(e.touches[0].clientY);
    }, { passive: true });
    handle.addEventListener('touchmove', (e) => {
      if (e.touches[0]) onMove(e.touches[0].clientY, e);
    }, { passive: false });
    handle.addEventListener('touchend', onEnd);
    handle.addEventListener('touchcancel', onEnd);

    handle.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') return;
      handle.setPointerCapture?.(e.pointerId);
      onStart(e.clientY);
    });
    handle.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      onMove(e.clientY, e);
    });
    handle.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'touch') return;
      onEnd();
    });
    handle.addEventListener('pointercancel', onEnd);
  }

  // Legacy Portal Waitlist Form (kept safe if present)
  const portalForm = document.getElementById('portalWaitlistForm');
  const portalEmail = document.getElementById('portalEmail');
  const portalFeedback = document.getElementById('portalFeedback');

  if (portalForm && portalEmail && portalFeedback) {
    const saved = localStorage.getItem('agentry_waitlist_email');
    if (saved) portalEmail.value = saved;

    portalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = portalEmail.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
        portalFeedback.textContent = 'يرجى إدخال بريد إلكتروني صحيح.';
        portalFeedback.className = 'portal-feedback err';
        portalEmail.focus();
        return;
      }
      localStorage.setItem('agentry_waitlist_email', email);
      sfx.click();
      portalFeedback.textContent = `تم تسجيل بريدك في قائمة الإطلاق المبكر: ${email}`;
      portalFeedback.className = 'portal-feedback ok';
      showToast(`تم الحجز بنجاح: ${email}`);
    });
  }

  // Active Section Scroll Spy for HUD & Bottom Dock
  function initScrollSpy() {
    const sectionIds = ['orbit-stage', 'observatory', 'catalog', 'pipeline', 'portal'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const navItems = Array.from(document.querySelectorAll('[data-section]'));
    if (!sections.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        navItems.forEach((el) => {
          el.classList.toggle('is-active', el.getAttribute('data-section') === id);
        });
      });
    }, { rootMargin: '-38% 0px -48% 0px', threshold: 0.01 });

    sections.forEach((s) => io.observe(s));
  }

  /* ========================================================================
     14. Load JSON Data (products.json + catalog.json) & Boot
     ======================================================================== */

  async function loadExternalData() {
    try {
      const res = await fetch('./data/products.json?v=15', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.products) && data.products.length) {
          storeProducts = data.products;
          renderObservatory();
        }
      }
    } catch (_) {}

    try {
      const res = await fetch('./data/catalog.json?v=15', { cache: 'no-store' });
      if (res.ok) {
        catalogData = await res.json();
        renderCatalogFamilies();
        renderCatalogGrid();
      }
    } catch (_) {}
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Support legacy hash routes (#store -> #observatory, #access -> #portal, #index -> #observatory)
  function handleLegacyHash() {
    const h = window.location.hash.replace('#', '');
    if (h === 'store' || h === 'index') {
      document.getElementById('observatory')?.scrollIntoView({ behavior: 'auto' });
    } else if (h === 'access') {
      document.getElementById('portal')?.scrollIntoView({ behavior: 'auto' });
    }
  }

  // Boot sequence: mount only the initial active tab (default: #catalog)
  const savedLang = (() => { try { return localStorage.getItem('agentry_lang'); } catch (_) { return null; } })();
  if (savedLang === 'en') applyHomeLang('en');
  initNeuralCanvas();
  bindSpecularAndTilt();
  initOrbitSatellites();
  initSheetDragToClose();
  mountOnlyTab(resolveTabFromHash());
  loadExternalData();

  positionLensIndicator(true);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => positionLensIndicator(true));
  }
  const urlMode = new URLSearchParams(window.location.search).get('mode');
  if (urlMode === 'xray') {
    document.documentElement.dataset.mode = 'xray';
    xrayBtn?.setAttribute('aria-pressed', 'true');
    dockXrayBtn?.setAttribute('aria-pressed', 'true');
  }
})();

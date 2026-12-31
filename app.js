(() => {
  'use strict';

  const VIEWS = ['cover', 'index', 'store', 'access'];

  const I18N = {
    ar: {
      pageTitle: 'Agentry — مرسم وكلاء الذكاء الاصطناعي والأدوات الرقمية',
      skip: 'تخطّ إلى المحتوى الرئيسي',
      statusShort: 'ONLINE',
      dockCover: 'المرسم',
      dockIndex: 'النطاقات',
      dockStore: 'المتجر',
      dockAccess: 'الإطلاق',
      heroBadge: 'AI ATELIER · v2.1',
      heroMeta: 'متجر أدوات ووكلاء منتقى',
      heroTitleHtml:
        'مرسم موحّد لوكلاء <span class="marker-highlight">الذكاء الاصطناعي</span> والأدوات الرقمية',
      heroSubtitle:
        'تجمع Agentry مشاريعنا في أربع شاشات تحريرية مستقلة عبر خمسة نطاقات فرعية، وتفتح قريباً متجراً متخصصاً لأدوات الوكلاء المفحوصة.',
      ctaExplore: 'استعرض النطاقات 01–05',
      ctaStore: 'معاينة المتجر',
      ctaEarlyAccess: 'انضم لقائمة الإطلاق',
      inkHeroNoteHtml:
        'إصدار Q1 المنتظر: <span class="mono ink-domain">store.agentry.space</span>',
      featureCardTitle: 'متجر أدوات الوكلاء المنتقى',
      featureCardDesc:
        'حزم وكلاء، مهارات موثّقة (Grade A)، وقوالب أتمتة خفيفة تعمل مباشرة على بيئتك دون تعقيد.',
      specDomains: 'النطاقات',
      specEdge: 'الاستضافة',
      specQuality: 'الفحص',
      featureCardCta: 'احجز إشعار الوصول المبكر',
      ecoTitle: 'بوابة النطاقات الفرعية',
      ecoDesc: 'فهرس مرقّم يجمع كل مشروع مستقل ضمن معمارية Agentry الموحدة.',
      filterAll: 'الكل',
      filterLive: 'مباشر',
      filterSoon: 'قريباً',
      badgeLive: 'LIVE',
      badgeSoon: 'SOON',
      actionPreview: 'تنبيه',
      actionVisit: 'معاينة',
      storeTitle: 'متجر مهارات Agentry على Agensi',
      storeDesc: 'الأربع مهارات الرسمية المبنية والمفحوصة أمنياً من Agentry Studio — متاحة ومجدولة للنشر على Agensi.io.',
      catAll: 'الكل (4)',
      catUi: 'واجهات وتصميم',
      catAgents: 'وكلاء وMCP',
      ctaOpenLab: 'افتح المختبر المجاني',
      ctaAgensiAll: 'تصفّح على Agensi ↗',
      storeNote: 'جميع المهارات مفحوصة أمنياً مصدرياً على Agensi.io',
      waitlistTitle: 'كن أول من يدخل المرسم عند الإطلاق',
      waitlistDesc: 'سجّل بريدك الإلكتروني لنرسل لك تنبيهاً واحداً فور فتح متجر أدوات Agentry ودعوات الوصول المبكر.',
      emailLabel: 'البريد الإلكتروني',
      waitlistBtn: 'إشعارني عند الإطلاق',
      waitlistNote: 'بدون رسائل مزعجة — تحديث واحد فقط عند الإطلاق.',
      waitlistInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      waitlistSuccess: 'تم حفظ بريدك محلياً في قائمة الإطلاق:',
      toastPrefix: 'النطاق',
      toastSoon: 'قيد التجهيز وسيُطلق قريباً.',
      toastLang: 'تم التحويل إلى العربية (RTL)',
    },
    en: {
      pageTitle: 'Agentry — AI Atelier & Curated Agent Tools',
      skip: 'Skip to main content',
      statusShort: 'ONLINE',
      dockCover: 'Atelier',
      dockIndex: 'Index',
      dockStore: 'Store',
      dockAccess: 'Access',
      heroBadge: 'AI ATELIER · v2.1',
      heroMeta: 'Curated tools & agents storefront',
      heroTitleHtml:
        'A Quiet Atelier for <span class="marker-highlight">AI Agents</span> &amp; Digital Craft',
      heroSubtitle:
        'Agentry brings our projects into four independent editorial views across five subdomains and prepares a curated tools marketplace.',
      ctaExplore: 'Browse Index 01–05',
      ctaStore: 'Preview Store',
      ctaEarlyAccess: 'Join Launch List',
      inkHeroNoteHtml:
        'Upcoming Q1 launch: <span class="mono ink-domain">store.agentry.space</span>',
      featureCardTitle: 'Curated AI Tools Store',
      featureCardDesc:
        'Handpicked agent packs, source-scanned skills (Grade A), and lightweight automation templates ready for immediate use.',
      specDomains: 'Subdomains',
      specEdge: 'Hosting',
      specQuality: 'Audit',
      featureCardCta: 'Reserve Early Access',
      ecoTitle: 'Subdomains Directory',
      ecoDesc: 'A numbered editorial index connecting every independent project under Agentry.',
      filterAll: 'All',
      filterLive: 'Live',
      filterSoon: 'Coming Soon',
      badgeLive: 'LIVE',
      badgeSoon: 'SOON',
      actionPreview: 'Notify',
      actionVisit: 'Preview',
      storeTitle: 'Agentry Skills on Agensi',
      storeDesc: 'Four official, security-scanned agent skills by Agentry Studio — live and in review on Agensi.io.',
      catAll: 'All (4)',
      catUi: 'UI & Design',
      catAgents: 'Agents & MCP',
      ctaOpenLab: 'Open Free Lab',
      ctaAgensiAll: 'Browse on Agensi ↗',
      storeNote: 'Every skill passes source security scanning on Agensi.io',
      waitlistTitle: 'Be First Inside the Atelier',
      waitlistDesc: 'Leave your email for a single launch alert when the Agentry tools store opens.',
      emailLabel: 'Email address',
      waitlistBtn: 'Notify Me at Launch',
      waitlistNote: 'No spam — one launch update only.',
      waitlistInvalid: 'Please enter a valid email address.',
      waitlistSuccess: 'Saved locally to the launch list:',
      toastPrefix: 'Subdomain',
      toastSoon: 'is in preparation and launches soon.',
      toastLang: 'Switched to English (LTR)',
    },
  };

  const SUBDOMAINS = [
    {
      index: '01',
      subdomain: 'ai.agentry.space',
      status: 'live',
      version: 'v1.2',
      ar: { title: 'مركز الوكلاء', desc: 'واجهة تشغيل وإدارة وكلاء الذكاء الاصطناعي ومراقبة المهام الحية.' },
      en: { title: 'Agent Hub', desc: 'Control surface for running, inspecting, and coordinating active AI agents.' },
    },
    {
      index: '02',
      subdomain: 'store.agentry.space',
      status: 'soon',
      version: 'v0.9',
      ar: { title: 'متجر الأدوات والوكلاء', desc: 'سوق بوتيكي للوكلاء الجاهزين، السكلات المفحوصة، وحزم الأتمتة.' },
      en: { title: 'AI Tools Store', desc: 'Boutique marketplace for ready agents, verified skills, and automation packs.' },
    },
    {
      index: '03',
      subdomain: 'docs.agentry.space',
      status: 'live',
      version: 'v1.0',
      ar: { title: 'التوثيق والأدلة', desc: 'مراجع البناء، نظام التصميم التحريري، وأدلة الربط البرمجي.' },
      en: { title: 'Docs & Guides', desc: 'Architecture notes, editorial design tokens, and integration guides.' },
    },
    {
      index: '04',
      subdomain: 'lab.agentry.space',
      status: 'soon',
      version: 'v0.6',
      ar: { title: 'مختبر التجارب', desc: 'مساحة النماذج الأولية وأدوات التفاعل الحديثة قبل اعتمادها.' },
      en: { title: 'Agentry Lab', desc: 'Experimental studio for prototyping new interaction patterns before release.' },
    },
    {
      index: '05',
      subdomain: 'api.agentry.space',
      status: 'soon',
      version: 'v0.8',
      ar: { title: 'بوابة الواجهات البرمجية', desc: 'نقاط اتصال سريعة وموثّقة لربط الوكلاء بخدمات السحابة.' },
      en: { title: 'API Gateway', desc: 'Fast, documented endpoints linking agents to cloud infrastructure.' },
    },
  ];

  const STORE_ITEMS = {
    agents: [
      {
        num: 'A-01',
        tag: 'v1.0',
        ar: { name: 'وكيل البحث والتحليل', meta: 'يجمع المصادر ويستخلص تقارير مركزة بدقة عالية.' },
        en: { name: 'Research Analyst Agent', meta: 'Synthesizes sources into crisp executive briefs.' },
      },
      {
        num: 'A-02',
        tag: 'v0.9',
        ar: { name: 'وكيل إطلاق المنتجات', meta: 'يصوغ نصوص صفحات الهبوط وقوائم التحقق قبل النشر.' },
        en: { name: 'Launch Ops Agent', meta: 'Drafts landing copy and pre-flight QA checklists.' },
      },
      {
        num: 'A-03',
        tag: 'v1.1',
        ar: { name: 'وكيل الدعم الثنائي اللغة', meta: 'ينظم الاستفسارات ويجهز ردوداً طبيعية بالعربية والإنجليزية.' },
        en: { name: 'Bilingual Support Agent', meta: 'Triages inquiries with clear AR/EN responses.' },
      },
    ],
    skills: [
      {
        num: 'S-01',
        tag: 'GRADE A',
        ar: { name: 'هوية AI Atelier التحريرية', meta: 'متغيرات ألوان وطباعة جاهزة للمتاجر الرقمية الفاخرة.' },
        en: { name: 'AI Atelier Design System', meta: 'Editorial color tokens and typography scales.' },
      },
      {
        num: 'S-02',
        tag: 'GRADE A',
        ar: { name: 'تدقيق إتاحة الوصول', meta: 'فحص التباين WCAG AA، التركيز، ودعم RTL الكامل.' },
        en: { name: 'Accessibility Audit Kit', meta: 'WCAG AA contrast, focus rings, and RTL checks.' },
      },
      {
        num: 'S-03',
        tag: 'GRADE A',
        ar: { name: 'مراجعة التصميم الذاتية', meta: 'قائمة فحص نقدية لاكتشاف وإصلاح عيوب الواجهات قبل النشر.' },
        en: { name: 'Self-Critique QA Playbook', meta: 'Structured visual review before shipping.' },
      },
    ],
    workflows: [
      {
        num: 'W-01',
        tag: 'CF EDGE',
        ar: { name: 'نشر مباشر إلى Cloudflare', meta: 'رفع ثابت سريع عبر API بدون اعتماديات ثقيلة.' },
        en: { name: 'Cloudflare Direct Deploy', meta: 'Zero-bloat edge publishing via official API.' },
      },
      {
        num: 'W-02',
        tag: 'DNS/TLS',
        ar: { name: 'مراقبة النطاقات الفرعية', meta: 'تأكيد سلامة السجلات وشهادات HTTPS لكل نطاق.' },
        en: { name: 'Subdomain Health Monitor', meta: 'Periodic DNS and TLS certificate checks.' },
      },
      {
        num: 'W-03',
        tag: 'HOOK',
        ar: { name: 'تنبيهات الإصدارات الجديدة', meta: 'إشعار فوري عند نشر أي أداة أو تحديث في المتجر.' },
        en: { name: 'Release Alerts Pipeline', meta: 'Instant notifications when catalog items ship.' },
      },
    ],
  };

  let lang = localStorage.getItem('agentry_lang') || 'ar';
  let activeFilter = 'all';
  let activeCategory = 'all';
  let activeView = 'cover';
  let isTransitioning = false;
  let toastTimer = null;
  let catalogProducts = [
    {
      id: 'tactile-metaphor-spatial-ui-designer',
      num: '01',
      title_ar: 'Tactile Metaphor Spatial UI Designer',
      title_en: 'Tactile Metaphor Spatial UI Designer',
      price: 0,
      priceLabel: 'Free',
      priceLabel_ar: 'مجاني',
      status: 'live',
      category: 'ui',
      categoryLabel: 'UI / Design System',
      agensiUrl: 'https://agensi.io/skills/tactile-metaphor-spatial-ui-designer',
      getlyUrl: '',
      waylUrl: '',
      description_ar: 'نظام تصميم مكاني ولمسي جاهز لوكلاء البرمجة لتوليد واجهات غير نمطية.',
      description_en: 'Frameless spatial and tactile UI system for AI coding agents to generate bespoke interfaces.',
    },
    {
      id: 'carbonum-quickstart-ai-coding-agents-mcp',
      num: '02',
      title_ar: 'Carbonum Quickstart for AI Coding Agents & MCP',
      title_en: 'Carbonum Quickstart for AI Coding Agents & MCP',
      price: 0,
      priceLabel: 'Free',
      priceLabel_ar: 'مجاني',
      status: 'pending',
      category: 'agents',
      categoryLabel: 'Agents / MCP',
      agensiUrl: 'https://agensi.io/skills/carbonum-quickstart-for-ai-coding-agents-mcp',
      getlyUrl: '',
      waylUrl: '',
      description_ar: 'دليل التهيئة السريعة لـ OpenCode وGemini CLI وClaude Code وCursor وربط خوادم MCP بأمان.',
      description_en: 'Fast, safe setup guide for OpenCode, Gemini CLI, Claude Code, Cursor, and MCP servers.',
    },
    {
      id: 'ai-design-atelier-pack',
      num: '03',
      title_ar: 'AI Design Atelier Pack — 10 Anti-Slop UI Systems',
      title_en: 'AI Design Atelier Pack — 10 Anti-Slop UI Systems',
      price: 14,
      priceLabel: '$14',
      priceLabel_ar: '$14 · دفعة واحدة',
      status: 'pending',
      category: 'ui',
      categoryLabel: 'UI / Design Systems (LTR & RTL)',
      agensiUrl: 'https://agensi.io/skills/ai-design-atelier-pack-10-anti-slop-ui-systems',
      getlyUrl: '',
      waylUrl: '',
      description_ar: '10 أنظمة تصميم Anti-Slop جاهزة بصيغة DESIGN.md + SKILL.md مع دعم كامل للعربية والإنجليزية.',
      description_en: '10 cohesive Anti-Slop design systems (DESIGN.md + SKILL.md) with full LTR & RTL support.',
    },
    {
      id: 'carbonum-safe-loop',
      num: '04',
      title_ar: 'Carbonum Safe Loop — Autonomous Coding Guardrails',
      title_en: 'Carbonum Safe Loop — Autonomous Coding Guardrails',
      price: 12,
      priceLabel: '$12',
      priceLabel_ar: '$12 · دفعة واحدة',
      status: 'pending',
      category: 'agents',
      categoryLabel: 'Agents / Guardrails',
      agensiUrl: 'https://agensi.io/skills/carbonum-safe-loop-autonomous-coding-guardrails',
      getlyUrl: '',
      waylUrl: '',
      description_ar: 'قواعد أمان وسقف ميزانية وعزل git worktree لحماية الوكلاء من الحلقات المفرغة واستنزاف التوكنز.',
      description_en: 'Budget caps, atomic state, anti-cheat tests, and git worktree safety for AI coding loops.',
    },
  ];

  const listEl = document.getElementById('subdomains-list');
  const storeGridEl = document.getElementById('store-grid');
  const langBtn = document.getElementById('lang-toggle');
  const toastEl = document.getElementById('toast');
  const curtainEl = document.getElementById('curtain');
  const dockIndicator = document.getElementById('dock-indicator');
  const dockBtns = Array.from(document.querySelectorAll('.dock-btn'));
  const waitlistForm = document.getElementById('waitlist-form');
  const waitlistEmail = document.getElementById('waitlist-email');
  const waitlistFeedback = document.getElementById('waitlist-feedback');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function positionDockIndicator() {
    if (!dockIndicator) return;
    const activeBtn = dockBtns.find((btn) => btn.getAttribute('data-nav') === activeView);
    if (!activeBtn) return;
    dockIndicator.style.width = `${activeBtn.offsetWidth}px`;
    dockIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
  }

  function setActiveViewDOM(viewName) {
    activeView = viewName;
    document.body.setAttribute('data-active-view', viewName);

    VIEWS.forEach((name) => {
      const el = document.getElementById(`view-${name}`);
      if (!el) return;
      const isTarget = name === viewName;
      el.hidden = !isTarget;
      el.classList.toggle('is-active', isTarget);
      if (isTarget) {
        const scroller = el.querySelector('.view-scroll');
        if (scroller) scroller.scrollTop = 0;
      }
    });

    dockBtns.forEach((btn) => {
      const isTarget = btn.getAttribute('data-nav') === viewName;
      btn.classList.toggle('is-active', isTarget);
      if (isTarget) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });

    requestAnimationFrame(positionDockIndicator);
  }

  function navigateTo(target, { updateHash = true, instant = false } = {}) {
    if (!VIEWS.includes(target)) target = 'cover';
    if (target === activeView && !instant) return;
    if (isTransitioning) return;

    if (updateHash && window.location.hash !== `#${target}`) {
      history.pushState(null, '', `#${target}`);
    }

    if (instant || reducedMotion.matches || !curtainEl) {
      setActiveViewDOM(target);
      return;
    }

    isTransitioning = true;
    curtainEl.classList.remove('is-exiting');
    void curtainEl.offsetWidth;
    curtainEl.classList.add('is-entering');

    setTimeout(() => {
      setActiveViewDOM(target);
      curtainEl.classList.remove('is-entering');
      void curtainEl.offsetWidth;
      curtainEl.classList.add('is-exiting');

      setTimeout(() => {
        curtainEl.classList.remove('is-exiting');
        isTransitioning = false;
      }, 420);
    }, 340);
  }

  function applyStaticTranslations() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.pageTitle;
    if (langBtn) langBtn.textContent = lang === 'ar' ? 'EN' : 'ع';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (dict[key]) el.innerHTML = dict[key];
    });

    requestAnimationFrame(positionDockIndicator);
  }

  function renderSubdomains() {
    if (!listEl) return;
    const dict = I18N[lang];
    const items = SUBDOMAINS.filter((item) =>
      activeFilter === 'all' ? true : item.status === activeFilter
    );

    listEl.innerHTML = items
      .map((item) => {
        const copy = item[lang];
        const isLive = item.status === 'live';
        return `
          <li class="index-row">
            <span class="index-num" aria-hidden="true">${item.index}</span>
            <div class="index-main">
              <div class="index-domain-line">
                <span class="index-domain mono">${item.subdomain}</span>
                <span class="status-tag mono ${isLive ? 'live' : 'soon'}">${isLive ? dict.badgeLive : dict.badgeSoon}</span>
              </div>
              <h3 class="index-title">${copy.title}</h3>
              <p class="index-desc">${copy.desc}</p>
            </div>
            <div class="index-right">
              <span class="index-ver mono">${item.version}</span>
              <button type="button" class="index-action" data-subdomain="${item.subdomain}" data-status="${item.status}">
                ${isLive ? dict.actionVisit : dict.actionPreview}
              </button>
            </div>
          </li>
        `;
      })
      .join('');
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatStatusLabel(status) {
    if (lang === 'ar') {
      if (status === 'live') return 'متاح الآن · LIVE';
      return 'قيد المراجعة / قريباً';
    }
    if (status === 'live') return 'LIVE';
    return 'In Review / Coming Soon';
  }

  function renderStoreGrid() {
    if (!storeGridEl) return;
    const items = catalogProducts.filter((p) =>
      activeCategory === 'all' ? true : p.category === activeCategory
    );
    storeGridEl.innerHTML = items
      .map((item) => {
        const title = lang === 'ar' ? (item.title_ar || item.name) : (item.title_en || item.name);
        const desc = lang === 'ar' ? (item.description_ar || item.tagline_ar || '') : (item.description_en || item.tagline_en || '');
        const priceLabel = lang === 'ar' ? (item.priceLabel_ar || item.priceLabel || 'Free') : (item.priceLabel || 'Free');
        const isLive = item.status === 'live';
        const statusLabel = formatStatusLabel(item.status);
        const url = item.agensiUrl || item.getlyUrl || item.waylUrl || 'https://www.agensi.io/r/AGENTRYSPACE';
        const ctaLabel = isLive
          ? (lang === 'ar' ? 'احصل على المهارة ↗' : 'Get Skill ↗')
          : (lang === 'ar' ? 'عرض على Agensi ↗' : 'View on Agensi ↗');
        return `
          <article class="catalog-card">
            <div class="catalog-card-top">
              <span class="catalog-num mono">${escapeHtml(item.num || '')}</span>
              <span class="badge-amber mono" dir="ltr">${escapeHtml(priceLabel)}</span>
            </div>
            <span class="catalog-cat mono">${escapeHtml(item.categoryLabel || '')}</span>
            <h3 class="catalog-name">${escapeHtml(title)}</h3>
            <p class="catalog-meta">${escapeHtml(desc)}</p>
            <div class="catalog-card-foot">
              <span class="catalog-status mono ${isLive ? 'live' : 'pending'}">${escapeHtml(statusLabel)}</span>
              <a href="${escapeHtml(url)}" target="_blank" rel="noopener" class="catalog-link">${escapeHtml(ctaLabel)}</a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  async function loadCatalogProducts() {
    try {
      const res = await fetch('./data/products.json?v=4', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (Array.isArray(data.products) && data.products.length > 0) {
        catalogProducts = data.products;
        renderStoreGrid();
      }
    } catch (_) {
      // Keep inline fallback matching data/products.json
    }
  }

  // Global delegated navigation (zero scrollIntoView)
  document.addEventListener('click', (e) => {
    const navTrigger = e.target.closest('[data-nav]');
    if (!navTrigger) return;
    const target = navTrigger.getAttribute('data-nav');
    if (target) navigateTo(target);
  });

  // Sync with browser Back / Forward via URL Hash
  window.addEventListener('hashchange', () => {
    const hashView = window.location.hash.replace('#', '');
    navigateTo(VIEWS.includes(hashView) ? hashView : 'cover', { updateHash: false });
  });

  window.addEventListener('resize', positionDockIndicator, { passive: true });

  // Language switch
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('agentry_lang', lang);
      applyStaticTranslations();
      renderSubdomains();
      renderStoreGrid();
      showToast(I18N[lang].toastLang);
    });
  }

  // Subdomain filters
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.getAttribute('data-filter') || 'all';
      renderSubdomains();
    });
  });

  // Subdomain actions -> jump to #access via curtain wipe if soon
  if (listEl) {
    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.index-action');
      if (!btn) return;
      const domain = btn.getAttribute('data-subdomain');
      const status = btn.getAttribute('data-status');
      const dict = I18N[lang];
      if (domain === 'lab.agentry.space') {
        window.location.href = './lab/';
        return;
      }
      if (domain === 'store.agentry.space') {
        navigateTo('store');
        return;
      }
      if (status === 'soon') {
        showToast(`${dict.toastPrefix} ${domain} ${dict.toastSoon}`);
        navigateTo('access');
      } else {
        showToast(`${dict.toastPrefix} ${domain} — ${dict.badgeLive}`);
      }
    });
  }

  // Store category tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.getAttribute('data-category') || 'agents';
      renderStoreGrid();
    });
  });

  // Waitlist form
  if (waitlistForm && waitlistEmail && waitlistFeedback) {
    const saved = localStorage.getItem('agentry_waitlist_email');
    if (saved) waitlistEmail.value = saved;

    waitlistForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = waitlistEmail.value.trim();
      const dict = I18N[lang];
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      if (!valid) {
        waitlistFeedback.textContent = dict.waitlistInvalid;
        waitlistFeedback.className = 'waitlist-feedback error';
        waitlistEmail.focus();
        return;
      }

      localStorage.setItem('agentry_waitlist_email', email);
      waitlistFeedback.textContent = `${dict.waitlistSuccess} ${email}`;
      waitlistFeedback.className = 'waitlist-feedback success';
      showToast(`${dict.waitlistSuccess} ${email}`);
    });
  }

  // Init
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyStaticTranslations();
  renderSubdomains();
  renderStoreGrid();
  loadCatalogProducts();

  const initialHash = window.location.hash.replace('#', '');
  const isStoreSubdomain = window.location.hostname === 'store.agentry.space';
  const defaultView = isStoreSubdomain ? 'store' : 'cover';
  setActiveViewDOM(VIEWS.includes(initialHash) ? initialHash : defaultView);
  setTimeout(positionDockIndicator, 80);
})();

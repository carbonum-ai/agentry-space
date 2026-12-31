(() => {
  'use strict';

  const VIEWS = ['cover', 'index', 'catalog', 'store', 'access'];

  const I18N = {
    ar: {
      pageTitle: 'Agentry — مرسم وكلاء الذكاء الاصطناعي والأدوات الرقمية',
      skip: 'تخطّ إلى المحتوى الرئيسي',
      statusShort: 'ONLINE',
      dockCover: 'المرسم',
      dockIndex: 'النطاقات',
      dockCatalog: 'الكتالوك',
      dockStore: 'المتجر',
      dockAccess: 'الإطلاق',
      catalogTitle: 'الكتالوك التفاعلي (50 نمطاً)',
      catalogDesc: '5 أنماط مجانية مفتوحة بالكامل للنسخ والتجربة الفورية في المختبر، و45 نمطاً لمعاينة الهوية والألوان.',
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
      dockCatalog: 'Catalog',
      dockStore: 'Store',
      dockAccess: 'Access',
      catalogTitle: 'Interactive Catalog (50 Styles)',
      catalogDesc: '5 free unlocked styles ready to copy & launch in the Lab, plus 45 visual identity previews.',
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
  let catalogData = null;
  let catFamily = 'all';
  let catQuery = '';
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
  const catGridEl = document.getElementById('cat-50-grid');
  const catFiltersEl = document.getElementById('cat-filters');
  const catSearchEl = document.getElementById('cat-search');
  const styleModalEl = document.getElementById('style-modal');
  const smTitleEl = document.getElementById('sm-title');
  const smFamEl = document.getElementById('sm-fam');
  const smBodyEl = document.getElementById('sm-body');
  const smCloseEl = document.getElementById('sm-close');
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
      renderCatalogFilters();
      renderCatalogGrid();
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

  function hexLuminance(hex) {
    const c = String(hex || '#FFFFFF').replace('#', '');
    if (c.length !== 6) return 1;
    const r = parseInt(c.slice(0, 2), 16) || 0;
    const g = parseInt(c.slice(2, 4), 16) || 0;
    const b = parseInt(c.slice(4, 6), 16) || 0;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  function renderCatalogFilters() {
    if (!catFiltersEl || !catalogData) return;
    const pills = [
      { id: 'all', label: lang === 'ar' ? 'الكل (50)' : 'All (50)' },
      { id: 'free', label: lang === 'ar' ? 'المجانية (5)' : 'Free (5)' },
      ...catalogData.families.map((f) => ({
        id: f.id,
        label: lang === 'ar' ? `${f.num} ${f.titleAr}` : `${f.num} ${f.titleEn}`,
      })),
    ];
    catFiltersEl.innerHTML = pills
      .map(
        (p) =>
          `<button type="button" class="cat-chip${catFamily === p.id ? ' is-active' : ''}" data-fam="${escapeHtml(p.id)}">${escapeHtml(p.label)}</button>`
      )
      .join('');
    if (catSearchEl) {
      catSearchEl.placeholder = lang === 'ar' ? 'ابحث عن نمط أو لون HEX...' : 'Search style or HEX color...';
    }
  }

  function renderCatalogGrid() {
    if (!catGridEl || !catalogData) return;
    const q = catQuery.trim().toLowerCase();
    const list = catalogData.styles.filter((st) => {
      if (catFamily === 'free' && st.locked) return false;
      if (catFamily !== 'all' && catFamily !== 'free' && st.familyId !== catFamily) return false;
      if (!q) return true;
      const hay = `${st.num} ${st.nameAr} ${st.nameEn} ${st.familyAr} ${st.familyEn} ${(st.swatches || []).map((s) => s.hex).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
    catGridEl.innerHTML = list
      .map((st) => {
        const bg = st.colors.bg || '#FFFFFF';
        const dark = hexLuminance(bg) < 0.45;
        const txtColor = dark ? '#F5F1EB' : '#1C1917';
        const rad = st.radius || '12px';
        const badge = st.locked
          ? `<span class="st-badge lock mono">🔒 PRO</span>`
          : `<span class="st-badge free mono">${lang === 'ar' ? 'مجاني ✓' : 'FREE ✓'}</span>`;
        const dots = (st.swatches || [])
          .slice(0, 5)
          .map((s) => `<i style="background:${escapeHtml(s.hex)};"></i>`)
          .join('');
        return `
          <button type="button" class="st-card" data-style-num="${escapeHtml(st.num)}"
            style="background:${escapeHtml(bg)};color:${txtColor};border-radius:${escapeHtml(rad)};border-color:${escapeHtml(st.colors.border || 'rgba(0,0,0,0.14)')};">
            <div class="st-card-top">
              <span class="st-num mono" dir="ltr">#${escapeHtml(st.num)}</span>
              ${badge}
            </div>
            <h3 class="st-name">${escapeHtml(lang === 'ar' ? st.nameAr : st.nameEn)}</h3>
            <span class="st-en mono" dir="ltr">${escapeHtml(lang === 'ar' ? st.nameEn : st.nameAr)}</span>
            <div class="st-swatches">${dots}</div>
          </button>
        `;
      })
      .join('');
  }

  function closeStyleModal() {
    if (styleModalEl) styleModalEl.hidden = true;
  }

  function openStyleModal(num) {
    if (!styleModalEl || !catalogData) return;
    const st = catalogData.styles.find((x) => x.num === num);
    if (!st) return;
    const title = lang === 'ar' ? `${st.nameAr} (${st.nameEn})` : `${st.nameEn} (${st.nameAr})`;
    smFamEl.textContent = `#${st.num} · ${lang === 'ar' ? st.familyAr : st.familyEn} · P.${st.page}`;
    smTitleEl.textContent = title;

    const darkBg = hexLuminance(st.colors.bg) < 0.45;
    const darkSurf = hexLuminance(st.colors.surface) < 0.45;
    const surfText = darkSurf ? '#F5F1EB' : '#1C1917';
    const labUrl = `https://lab.agentry.space/?num=${encodeURIComponent(st.num)}&name=${encodeURIComponent(st.nameEn)}&bg=${encodeURIComponent(st.colors.bg)}&surface=${encodeURIComponent(st.colors.surface)}&accent=${encodeURIComponent(st.colors.accent)}&ink=${encodeURIComponent(st.colors.ink)}&border=${encodeURIComponent(st.colors.border)}&radius=${encodeURIComponent(parseInt(st.radius, 10) || 12)}`;

    const swatchesHtml = (st.swatches || [])
      .slice(0, 5)
      .map(
        (s) => `
      <button type="button" class="sm-sw" data-copy-hex="${escapeHtml(s.hex)}" title="Copy ${escapeHtml(s.hex)}">
        <i style="background:${escapeHtml(s.hex)};"></i>
        <span class="mono" dir="ltr">${escapeHtml(s.hex)}</span>
      </button>`
      )
      .join('');

    const promptSection = !st.locked && st.skillPrompt
      ? `
      <div class="sm-prompt-box">
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.7rem;color:#D49A3A;" class="mono">
          <span>AGENT SKILL / PROMPT</span>
          <span style="color:#34D399;">FREE UNLOCKED</span>
        </div>
        <pre class="sm-prompt-code mono">${escapeHtml(st.skillPrompt)}</pre>
      </div>
      <div class="sm-actions">
        <button type="button" class="btn btn-burgundy" id="sm-copy-prompt">${lang === 'ar' ? 'نسخ المهارة' : 'Copy Skill Prompt'}</button>
        <a href="${escapeHtml(labUrl)}" target="_blank" rel="noopener" class="btn btn-outline">${lang === 'ar' ? 'جرّبه في المختبر ↗' : 'Try in Lab ↗'}</a>
      </div>`
      : `
      <div class="sm-prompt-box">
        <div style="font-size:0.7rem;color:#D49A3A;" class="mono">AGENT SKILL / PROMPT · PRO</div>
        <pre class="sm-prompt-code mono sm-locked-blur">Use Style #${escapeHtml(st.num)} (${escapeHtml(st.nameEn)}): tokenized palette, typography scale, motion physics, concentric radii, and RTL/LTR guardrails...</pre>
        <div class="sm-lock-overlay">
          <strong style="font-size:0.9rem;">${lang === 'ar' ? '🔒 متاح ضمن الكتالوك الكامل (50 نمطاً)' : '🔒 Included in the Full 50-Style Catalog'}</strong>
          <button type="button" class="btn btn-burgundy" id="sm-unlock-cta" style="min-height:36px;padding:6px 16px;">${lang === 'ar' ? 'افتح الـ 50 مهارة والكتالوك الكامل' : 'Unlock All 50 Skills & Catalog'}</button>
        </div>
      </div>`;

    smBodyEl.innerHTML = `
      <div class="sm-preview" style="background:${escapeHtml(st.colors.bg)};border-color:${escapeHtml(st.colors.border)};color:${darkBg ? '#F5F1EB' : '#1C1917'};">
        <div style="background:${escapeHtml(st.colors.surface)};color:${surfText};border:1px solid ${escapeHtml(st.colors.border)};border-radius:${escapeHtml(st.radius || '12px')};padding:14px;">
          <div style="display:flex;justify-content:space-between;font-size:0.68rem;margin-bottom:6px;" class="mono">
            <span style="color:${escapeHtml(st.colors.accent)};font-weight:700;">#${escapeHtml(st.num)}</span>
            <span style="opacity:0.65;">RADIUS ${escapeHtml(st.radius || '12px')}</span>
          </div>
          <div style="font-weight:800;font-size:1.05rem;margin-bottom:4px;">${escapeHtml(lang === 'ar' ? st.nameAr : st.nameEn)}</div>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <span style="background:${escapeHtml(st.colors.accent)};color:${hexLuminance(st.colors.accent) < 0.5 ? '#F5F1EB' : '#111827'};padding:5px 12px;border-radius:999px;font-size:0.74rem;font-weight:700;">${lang === 'ar' ? 'زر رئيسي' : 'Primary'}</span>
            <span style="border:1px solid ${escapeHtml(st.colors.border)};padding:5px 12px;border-radius:999px;font-size:0.74rem;">${lang === 'ar' ? 'ثانوي' : 'Secondary'}</span>
          </div>
        </div>
      </div>
      <div class="sm-swatches">${swatchesHtml}</div>
      <div class="sm-guide">
        ${st.fonts ? `<div><strong>${lang === 'ar' ? 'الخطوط' : 'Typography'}</strong>${escapeHtml(st.fonts)}</div>` : ''}
        ${st.guide && st.guide.whenToUse ? `<div><strong>${lang === 'ar' ? 'متى أستخدمه؟' : 'When to use'}</strong>${escapeHtml(st.guide.whenToUse)}</div>` : ''}
        ${st.guide && st.guide.strengths ? `<div><strong>${lang === 'ar' ? 'نقاط القوة' : 'Strengths'}</strong>${escapeHtml(st.guide.strengths)}</div>` : ''}
      </div>
      ${promptSection}
    `;

    smBodyEl.querySelectorAll('[data-copy-hex]').forEach((b) => {
      b.onclick = async () => {
        const hx = b.getAttribute('data-copy-hex');
        try { await navigator.clipboard.writeText(hx); } catch (_) {}
        showToast(`${lang === 'ar' ? 'تم نسخ اللون' : 'Copied'} ${hx}`);
      };
    });
    const cpBtn = document.getElementById('sm-copy-prompt');
    if (cpBtn) {
      cpBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(st.skillPrompt); } catch (_) {}
        showToast(lang === 'ar' ? 'تم نسخ المهارة بالكامل' : 'Skill prompt copied');
      };
    }
    const ulBtn = document.getElementById('sm-unlock-cta');
    if (ulBtn) {
      ulBtn.onclick = () => { closeStyleModal(); navigateTo('store'); };
    }

    styleModalEl.hidden = false;
  }

  async function loadCatalogData() {
    try {
      const res = await fetch('./data/catalog.json?v=5', { cache: 'no-store' });
      if (!res.ok) return;
      catalogData = await res.json();
      renderCatalogFilters();
      renderCatalogGrid();
    } catch (_) {}
  }

  if (catFiltersEl) {
    catFiltersEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-fam]');
      if (!btn) return;
      catFamily = btn.getAttribute('data-fam') || 'all';
      renderCatalogFilters();
      renderCatalogGrid();
    });
  }
  if (catSearchEl) {
    catSearchEl.addEventListener('input', () => {
      catQuery = catSearchEl.value || '';
      renderCatalogGrid();
    });
  }
  if (catGridEl) {
    catGridEl.addEventListener('click', (e) => {
      const card = e.target.closest('[data-style-num]');
      if (!card) return;
      openStyleModal(card.getAttribute('data-style-num'));
    });
  }
  if (smCloseEl) smCloseEl.addEventListener('click', closeStyleModal);
  if (styleModalEl) {
    styleModalEl.addEventListener('click', (e) => {
      if (e.target === styleModalEl) closeStyleModal();
    });
  }

  applyStaticTranslations();
  renderSubdomains();
  renderStoreGrid();
  loadCatalogProducts();
  loadCatalogData();

  const initialHash = window.location.hash.replace('#', '');
  const isStoreSubdomain = window.location.hostname === 'store.agentry.space';
  const defaultView = isStoreSubdomain ? 'store' : 'cover';
  setActiveViewDOM(VIEWS.includes(initialHash) ? initialHash : defaultView);
  setTimeout(positionDockIndicator, 80);
})();

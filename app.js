(() => {
  'use strict';

  const I18N = {
    ar: {
      pageTitle: 'Agentry — مساحة وكلاء الذكاء الاصطناعي والأدوات الرقمية',
      skip: 'تخطّ إلى المحتوى الرئيسي',
      navEcosystem: 'المنظومة',
      navStore: 'المتجر القادم',
      navJoin: 'قائمة الإطلاق',
      heroBadge: 'v1.0 · ONLINE',
      heroTitle: 'المساحة الموحدة لوكلاء الذكاء الاصطناعي والأدوات الرقمية',
      heroSubtitle:
        'تجمع Agentry مشاريعنا المترابطة تحت نطاقات فرعية منظمة وتستعد لإطلاق متجر متخصص لأدوات ووكلاء الذكاء الاصطناعي الجاهزين للتشغيل.',
      ctaExplore: 'استكشف المنظومة',
      ctaWaitlist: 'انضم لقائمة الإطلاق',
      metricSubdomainsLabel: 'نطاقات فرعية',
      metricUptimeLabel: 'بنية سحابية',
      metricStoreLabel: 'إطلاق المتجر',
      ecoKicker: 'ECOSYSTEM',
      ecoTitle: 'بوابة المشاريع والنطاقات الفرعية',
      ecoDesc: 'كل مشروع يعمل على نطاقه المستقل ضمن هوية تقنية واحدة مترابطة وسريعة الوصول.',
      filterAll: 'الكل',
      filterLive: 'مباشر',
      filterSoon: 'قريباً',
      badgeLive: 'LIVE',
      badgeSoon: 'COMING SOON',
      actionPreview: 'قريباً',
      actionVisit: 'معاينة',
      storeKicker: 'STORE.AGENTRY.SPACE',
      storeTitle: 'معاينة متجر أدوات الوكلاء',
      storeDesc: 'اكتشف وفعّل وكلاء جاهزين، مهارات موثوقة، وقوالب أتمتة مصممة للتكامل الفوري مع بيئتك.',
      catAgents: 'وكلاء',
      catSkills: 'سكلات',
      catWorkflows: 'أتمتة',
      waitlistTitle: 'كن أول من يصل عند الإطلاق',
      waitlistDesc: 'سجّل بريدك الإلكتروني للحصول على إشعار فوري عند فتح متجر أدوات Agentry ودعوات الوصول المبكر.',
      emailLabel: 'البريد الإلكتروني',
      waitlistBtn: 'إشعارني عند الإطلاق',
      waitlistNote: 'بدون رسائل مزعجة — تحديث واحد فقط عند الإطلاق.',
      waitlistInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      waitlistSuccess: 'تم حفظ بريدك محلياً في قائمة الإشعارات المبكرة:',
      footerTagline: 'مبنية بهوية نيومورفية ناعمة ومصممة للسرعة والوضوح.',
      footerStatus: 'جميع الأنظمة جاهزة',
      toastPrefix: 'النطاق الفرعي',
      toastSoon: 'قيد التجهيز وسيتم تفعيله قريباً.',
      toastLang: 'تم التحويل إلى العربية (RTL)',
    },
    en: {
      pageTitle: 'Agentry — Unified Space for AI Agents & Digital Tools',
      skip: 'Skip to main content',
      navEcosystem: 'Ecosystem',
      navStore: 'Store Preview',
      navJoin: 'Waitlist',
      heroBadge: 'v1.0 · ONLINE',
      heroTitle: 'The Unified Space for AI Agents and Digital Tools',
      heroSubtitle:
        'Agentry connects our projects under clean subdomains and prepares to launch a dedicated marketplace for ready-to-run AI agents and tools.',
      ctaExplore: 'Explore Ecosystem',
      ctaWaitlist: 'Join Waitlist',
      metricSubdomainsLabel: 'Subdomains',
      metricUptimeLabel: 'Cloud Edge',
      metricStoreLabel: 'Store Launch',
      ecoKicker: 'ECOSYSTEM',
      ecoTitle: 'Projects & Subdomains Portal',
      ecoDesc: 'Every project lives on its own dedicated subdomain under one cohesive, fast technical identity.',
      filterAll: 'All',
      filterLive: 'Live',
      filterSoon: 'Coming Soon',
      badgeLive: 'LIVE',
      badgeSoon: 'COMING SOON',
      actionPreview: 'Notify',
      actionVisit: 'Preview',
      storeKicker: 'STORE.AGENTRY.SPACE',
      storeTitle: 'AI Tools Store Preview',
      storeDesc: 'Discover and activate verified agents, trusted skills, and automation templates built for instant workflow integration.',
      catAgents: 'Agents',
      catSkills: 'Skills',
      catWorkflows: 'Workflows',
      waitlistTitle: 'Be First at Launch',
      waitlistDesc: 'Leave your email to get notified as soon as the Agentry AI Tools Store opens for early access.',
      emailLabel: 'Email address',
      waitlistBtn: 'Notify Me at Launch',
      waitlistNote: 'No spam — one launch notification only.',
      waitlistInvalid: 'Please enter a valid email address.',
      waitlistSuccess: 'Saved locally to early launch notifications:',
      footerTagline: 'Crafted with soft neumorphic clarity for speed and focus.',
      footerStatus: 'All systems ready',
      toastPrefix: 'Subdomain',
      toastSoon: 'is being prepared and will launch soon.',
      toastLang: 'Switched to English (LTR)',
    },
  };

  const SUBDOMAINS = [
    {
      id: 'ai',
      subdomain: 'ai.agentry.space',
      status: 'live',
      version: 'v1.2',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9h6v6H9z"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/></svg>',
      ar: { title: 'مركز الوكلاء', desc: 'واجهة تشغيل وإدارة وكلاء الذكاء الاصطناعي ومراقبة المهام الحية.' },
      en: { title: 'Agent Hub', desc: 'Command surface to run, inspect, and orchestrate active AI agents.' },
    },
    {
      id: 'store',
      subdomain: 'store.agentry.space',
      status: 'soon',
      version: 'v0.9',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
      ar: { title: 'متجر الأدوات والوكلاء', desc: 'سوق منتقى للوكلاء الجاهزين، السكلات المفحوصة، وحزم الأتمتة.' },
      en: { title: 'AI Tools Store', desc: 'Curated marketplace for ready-made agents, verified skills, and bundles.' },
    },
    {
      id: 'docs',
      subdomain: 'docs.agentry.space',
      status: 'live',
      version: 'v1.0',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
      ar: { title: 'التوثيق والأدلة', desc: 'مراجع البناء، معايير التصميم، وأدلة ربط النطاقات والـ APIs.' },
      en: { title: 'Docs & Guides', desc: 'Architecture references, design tokens, and integration guides.' },
    },
    {
      id: 'lab',
      subdomain: 'lab.agentry.space',
      status: 'soon',
      version: 'v0.6',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.6 18.2A2 2 0 0 0 6.3 21h11.4a2 2 0 0 0 1.7-2.8L14 9.31V2"/><line x1="8.5" y1="2" x2="15.5" y2="2"/><line x1="7" y1="15" x2="17" y2="15"/></svg>',
      ar: { title: 'مختبر التجارب', desc: 'مساحة اختبار النماذج الأولية وأدوات التفاعل الحديثة قبل الإطلاق.' },
      en: { title: 'Agentry Lab', desc: 'Sandbox for testing experimental prototypes and tactile interfaces.' },
    },
    {
      id: 'api',
      subdomain: 'api.agentry.space',
      status: 'soon',
      version: 'v0.8',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      ar: { title: 'بوابة الواجهات البرمجية', desc: 'نقاط اتصال سريعة وموثقة لربط الوكلاء بخدمات السحابة.' },
      en: { title: 'API Gateway', desc: 'Fast, documented endpoints linking agents to cloud services.' },
    },
    {
      id: 'status',
      subdomain: 'status.agentry.space',
      status: 'live',
      version: 'v1.1',
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      ar: { title: 'مراقبة الحالة', desc: 'تتبع لحظي لتوفر جميع النطاقات الفرعية وخدمات المنصة.' },
      en: { title: 'System Status', desc: 'Real-time availability monitoring across every subdomain.' },
    },
  ];

  const STORE_ITEMS = {
    agents: [
      {
        tag: 'v1.0',
        ar: { name: 'وكيل البحث والتحليل', meta: 'يجمع المصادر ويستخلص تقارير مركزة خلال دقائق.' },
        en: { name: 'Research Analyst Agent', meta: 'Synthesizes sources into focused briefs in minutes.' },
      },
      {
        tag: 'v0.9',
        ar: { name: 'وكيل إطلاق المنتجات', meta: 'يجهز نصوص صفحات الهبوط وقوائم التحقق قبل النشر.' },
        en: { name: 'Launch Ops Agent', meta: 'Drafts landing copy and pre-flight release checklists.' },
      },
      {
        tag: 'v1.1',
        ar: { name: 'وكيل الدعم الذكي', meta: 'ينظم الاستفسارات ويقترح ردوداً دقيقة ثنائية اللغة.' },
        en: { name: 'Bilingual Support Agent', meta: 'Triages requests and drafts crisp AR/EN responses.' },
      },
    ],
    skills: [
      {
        tag: 'GRADE A',
        ar: { name: 'حزمة النيومورفيزم الناعم', meta: 'متغيرات ألوان وظلال مزدوجة جاهزة لواجهات الويب.' },
        en: { name: 'Soft Neumorphism Tokens', meta: 'Dual-shadow tokens and accessible focus utilities.' },
      },
      {
        tag: 'GRADE A',
        ar: { name: 'تدقيق إتاحة الوصول', meta: 'فحص التباين، التنقل بلوحة المفاتيح، ودعم RTL.' },
        en: { name: 'Accessibility Audit Kit', meta: 'Contrast, keyboard order, and RTL layout checks.' },
      },
      {
        tag: 'GRADE A',
        ar: { name: 'هندسة صفحات الهبوط', meta: 'قواعد بناء صفحات سريعة التحميل واضحة التحويل.' },
        en: { name: 'Landing Page Architecture', meta: 'Patterns for fast, high-clarity conversion pages.' },
      },
    ],
    workflows: [
      {
        tag: 'CF EDGE',
        ar: { name: 'نشر تلقائي إلى Cloudflare', meta: 'ربط مباشر مع GitHub وبناء سريع على الحافة العالمية.' },
        en: { name: 'Cloudflare Auto-Deploy', meta: 'Direct GitHub pipeline to global edge hosting.' },
      },
      {
        tag: 'JSON',
        ar: { name: 'مراقبة النطاقات الفرعية', meta: 'فحص دوري لحالة DNS وشهادات TLS لكل مشروع.' },
        en: { name: 'Subdomain Health Monitor', meta: 'Scheduled DNS and TLS certificate checks.' },
      },
      {
        tag: 'WEBHOOK',
        ar: { name: 'تنبيهات الإطلاق الفورية', meta: 'إشعارات مباشرة عند تحديث الإصدارات الجديدة.' },
        en: { name: 'Release Alerts Pipeline', meta: 'Instant notifications whenever a version ships.' },
      },
    ],
  };

  let lang = localStorage.getItem('agentry_lang') || 'ar';
  let activeFilter = 'all';
  let activeCategory = 'agents';
  let toastTimer = null;

  const gridEl = document.getElementById('subdomains-grid');
  const trayEl = document.getElementById('store-tray');
  const langBtn = document.getElementById('lang-toggle');
  const menuBtn = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const header = document.querySelector('.site-header');
  const toastEl = document.getElementById('toast');
  const waitlistForm = document.getElementById('waitlist-form');
  const waitlistEmail = document.getElementById('waitlist-email');
  const waitlistFeedback = document.getElementById('waitlist-feedback');

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 3200);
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
  }

  function renderSubdomains() {
    if (!gridEl) return;
    const dict = I18N[lang];
    const items = SUBDOMAINS.filter((item) =>
      activeFilter === 'all' ? true : item.status === activeFilter
    );

    gridEl.innerHTML = items
      .map((item) => {
        const copy = item[lang];
        const isLive = item.status === 'live';
        const badgeLabel = isLive ? dict.badgeLive : dict.badgeSoon;
        const actionLabel = isLive ? dict.actionVisit : dict.actionPreview;

        return `
          <article class="sub-card">
            <div class="sub-card-top">
              <div class="sub-icon" aria-hidden="true">${item.icon}</div>
              <span class="sub-badge mono ${isLive ? 'live' : 'soon'}">
                <span class="status-dot ${isLive ? 'live' : 'soon'}" aria-hidden="true"></span>
                ${badgeLabel}
              </span>
            </div>
            <div>
              <p class="sub-domain mono">${item.subdomain}</p>
              <h3 class="sub-title">${copy.title}</h3>
              <p class="sub-desc">${copy.desc}</p>
            </div>
            <div class="sub-card-foot">
              <span class="sub-ver mono">${item.version}</span>
              <button type="button" class="card-action" data-subdomain="${item.subdomain}" data-status="${item.status}">
                ${actionLabel}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function renderStoreTray() {
    if (!trayEl) return;
    const items = STORE_ITEMS[activeCategory] || [];
    trayEl.innerHTML = items
      .map((item) => {
        const copy = item[lang];
        return `
          <div class="tool-item">
            <div>
              <h3 class="tool-name">${copy.name}</h3>
              <p class="tool-meta">${copy.meta}</p>
            </div>
            <span class="tool-tag mono">${item.tag}</span>
          </div>
        `;
      })
      .join('');
  }

  // Events: Language toggle
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'ar' ? 'en' : 'ar';
      localStorage.setItem('agentry_lang', lang);
      applyStaticTranslations();
      renderSubdomains();
      renderStoreTray();
      showToast(I18N[lang].toastLang);
    });
  }

  // Events: Mobile menu toggle
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.hidden = true;
      });
    });
  }

  // Events: Sticky header subtle depth on scroll
  window.addEventListener(
    'scroll',
    () => {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 12);
    },
    { passive: true }
  );

  // Events: Ecosystem filter tabs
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

  // Events: Subdomain card actions
  if (gridEl) {
    gridEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.card-action');
      if (!btn) return;
      const domain = btn.getAttribute('data-subdomain');
      const status = btn.getAttribute('data-status');
      const dict = I18N[lang];
      if (status === 'soon') {
        const waitlistSection = document.getElementById('waitlist');
        if (waitlistSection) waitlistSection.scrollIntoView({ behavior: 'smooth' });
        showToast(`${dict.toastPrefix} ${domain} ${dict.toastSoon}`);
      } else {
        showToast(`${dict.toastPrefix} ${domain} — ${dict.badgeLive}`);
      }
    });
  }

  // Events: Store preview tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeCategory = btn.getAttribute('data-category') || 'agents';
      renderStoreTray();
    });
  });

  // Events: Waitlist form with validation & local persistence
  if (waitlistForm && waitlistEmail && waitlistFeedback) {
    const saved = localStorage.getItem('agentry_waitlist_email');
    if (saved) {
      waitlistEmail.value = saved;
    }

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

  // Current year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initial render
  applyStaticTranslations();
  renderSubdomains();
  renderStoreTray();
})();

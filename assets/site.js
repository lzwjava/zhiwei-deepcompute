/* Zhiwei DeepCompute — mobile menu + zh/en language switch. No dependencies. */
(() => {
  'use strict';

  /* ------------------------------------------------------------------ *
   * Mobile menu
   * ------------------------------------------------------------------ */

  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');

  if (menuBtn && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      menuBtn.setAttribute('aria-expanded', String(open));
    };

    menuBtn.addEventListener('click', () => {
      setOpen(menuBtn.getAttribute('aria-expanded') !== 'true');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        setOpen(false);
        menuBtn.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------ *
   * Language switch — Chinese is in the HTML; English lives in data-en.
   * ------------------------------------------------------------------ */

  const STORE_KEY = 'zhiwei-lang';

  const META = {
    zh: {
      title: '智维深算 — 让 AI 真正解决问题',
      description: '智维深算（Zhiwei DeepCompute）是一家 AI 原生的产品与软件公司，总部位于广州，并在香港设有公司。旗下产品：TruthAI 求真智能、求真咨询 Truth Consulting、Fun Live 趣直播。',
      ogTitle: '智维深算 — 让 AI 真正解决问题',
      ogDescription: '一家 AI 原生的产品与软件公司。广州 · 香港。旗下产品：TruthAI 求真智能、求真咨询、Fun Live 趣直播。',
      ogLocale: 'zh_CN',
    },
    en: {
      title: 'Zhiwei DeepCompute — Make AI do real work',
      description: 'Zhiwei DeepCompute is an AI-native product and software company based in Guangzhou and Hong Kong. Products: TruthAI, Truth Consulting and Fun Live.',
      ogTitle: 'Zhiwei DeepCompute — Make AI do real work',
      ogDescription: 'An AI-native product and software company. Guangzhou · Hong Kong. Products: TruthAI, Truth Consulting and Fun Live.',
      ogLocale: 'en',
    },
  };

  const textNodes = Array.from(document.querySelectorAll('[data-en]'));
  const htmlNodes = Array.from(document.querySelectorAll('[data-en-html]'));
  const ariaNodes = Array.from(document.querySelectorAll('[data-en-aria-label]'));
  const images = Array.from(document.querySelectorAll('[data-en-alt]'));
  const langBtn = document.getElementById('lang-toggle');

  textNodes.forEach((el) => { el.dataset.zh = el.textContent.trim(); });
  htmlNodes.forEach((el) => { el.dataset.zhHtml = el.innerHTML; });
  ariaNodes.forEach((el) => { el.dataset.zhAriaLabel = el.getAttribute('aria-label') || ''; });
  images.forEach((img) => { img.dataset.zhAlt = img.alt; });

  const setMeta = (lang) => {
    const meta = META[lang];
    const description = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const ogLocale = document.querySelector('meta[property="og:locale"]');

    document.title = meta.title;
    if (description) description.content = meta.description;
    if (ogTitle) ogTitle.content = meta.ogTitle;
    if (ogDescription) ogDescription.content = meta.ogDescription;
    if (ogLocale) ogLocale.content = meta.ogLocale;
  };

  const applyLang = (lang) => {
    const isEnglish = lang === 'en';

    textNodes.forEach((el) => {
      el.textContent = isEnglish ? el.dataset.en.trim() : el.dataset.zh;
    });

    htmlNodes.forEach((el) => {
      el.innerHTML = isEnglish ? el.dataset.enHtml : el.dataset.zhHtml;
    });

    ariaNodes.forEach((el) => {
      el.setAttribute('aria-label', isEnglish ? el.dataset.enAriaLabel : el.dataset.zhAriaLabel);
    });

    images.forEach((img) => {
      img.alt = isEnglish ? img.dataset.enAlt : img.dataset.zhAlt;
    });

    document.documentElement.lang = isEnglish ? 'en' : 'zh-CN';
    document.documentElement.dataset.lang = lang;
    setMeta(lang);

    if (langBtn) {
      langBtn.textContent = isEnglish ? '中文' : 'EN';
      langBtn.setAttribute('aria-label', isEnglish ? 'Switch to Chinese' : 'Switch to English');
    }
  };

  let stored = 'zh';
  try {
    stored = localStorage.getItem(STORE_KEY) === 'en' ? 'en' : 'zh';
  } catch (error) {
    stored = 'zh';
  }

  applyLang(stored);

  langBtn?.addEventListener('click', () => {
    const next = document.documentElement.lang === 'en' ? 'zh' : 'en';
    applyLang(next);
    try {
      localStorage.setItem(STORE_KEY, next);
    } catch (error) {
      /* localStorage unavailable — the switch still works for this page. */
    }
  });
})();

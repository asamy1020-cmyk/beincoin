(function () {
  'use strict';

  const DICT = window.BEINCOIN_I18N_EN || {};
  const STORAGE_KEY = 'beincoin_lang';
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt', 'content'];
  const textOriginals = new WeakMap();
  const attrOriginals = new WeakMap();
  const originalTitle = document.title;

  let lang = 'ar';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') lang = saved;
  } catch (_) { /* storage may be unavailable */ }

  const RULES = [
    [/^(\d+) حوائط نشطة متاحة لحسابك$/, m => m[1] === '1' ? '1 active wall available for your account' : `${m[1]} active walls available for your account`],
    [/^من (\d+) مزودين$/, m => `From ${m[1]} providers`],
    [/^(\d+) عرض متاح$/, m => `${m[1]} available offers`],
    [/^⚠ يوجد (\d+) طلب سحب يحتاج مراجعة$/, m => m[1] === '1' ? '⚠ 1 withdrawal request needs review' : `⚠ ${m[1]} withdrawal requests need review`],
    [/^(.+) · (\d+) دقائق$/, m => `${m[1]} · ${m[2]} minutes`],
    [/^(.+) · (\d+) دقيقة$/, m => `${m[1]} · ${m[2]} minutes`],
    [/^(.+) · دقيقتان$/, m => `${m[1]} · 2 minutes`],
    [/^(.+) · نشط$/, m => `${m[1]} · active`],
    [/^(.+) · متوقف$/, m => `${m[1]} · inactive`],
    [/^(\d+) طلبات$/, m => `${m[1]} requests`],
    [/^(\d+) بانتظار المراجعة$/, m => `${m[1]} awaiting review`],
    [/^(\d+) دفعات مؤكدة$/, m => `${m[1]} confirmed payments`],
    [/^(\d+) حسابات$/, m => `${m[1]} accounts`],
    [/^(\d+) نشط$/, m => `${m[1]} active`],
    [/^الحد الأدنى \$([\d.]+)$/, m => `Minimum $${m[1]}`],
    [/^الحد الأدنى للسحب هو \$([\d.]+)\.$/, m => `Minimum withdrawal is $${m[1]}.`],
    [/^البريد الحالي للدعم: (.+)\.$/, m => `Current support email: ${m[1]}.`],
    [/^تم فتح برنامج البريد لإرسال رسالتك إلى (.+)$/, m => `Mail app opened to send your message to ${m[1]}`],
    [/^تعذر تحميل الحساب: (.+)$/, m => `Could not load account: ${m[1]}`],
    [/^تعذر تحميل لوحة الإدارة: (.+)$/, m => `Could not load admin dashboard: ${m[1]}`],
    [/^للطلب (.+)$/, m => `For request ${m[1]}`]
  ];

  function normalize(value) {
    return String(value).replace(/\s+/g, ' ').trim();
  }

  function lookup(raw) {
    const source = String(raw);
    const key = normalize(source);
    if (!key) return source;
    if (Object.prototype.hasOwnProperty.call(DICT, key)) return DICT[key];
    for (const [pattern, replace] of RULES) {
      const match = key.match(pattern);
      if (match) return replace(match);
    }
    return source;
  }

  function translated(raw) {
    return lang === 'ar' ? raw : lookup(raw);
  }

  function skipped(element) {
    return !!(element && element.closest && element.closest('[data-no-i18n]'));
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3 || skipped(node.parentElement)) return;
    if (!textOriginals.has(node)) textOriginals.set(node, node.nodeValue);
    const original = textOriginals.get(node);
    const next = translated(original);
    if (node.nodeValue !== next) node.nodeValue = next;
  }

  function translateAttribute(element, name) {
    if (!element || element.nodeType !== 1 || skipped(element)) return;
    let store = attrOriginals.get(element);
    if (!store) { store = {}; attrOriginals.set(element, store); }
    if (!(name in store)) store[name] = element.getAttribute(name) || '';
    const next = translated(store[name]);
    if (element.getAttribute(name) !== next) element.setAttribute(name, next);
  }

  function translateTree(root) {
    if (!root) return;
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1 && root.nodeType !== 9 && root.nodeType !== 11) return;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_ACCEPT;
        if (/^(SCRIPT|STYLE|NOSCRIPT)$/.test(parent.tagName)) return NodeFilter.FILTER_REJECT;
        if (skipped(parent)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    let node;
    while ((node = walker.nextNode())) translateTextNode(node);

    if (root.nodeType === 1) {
      for (const name of ATTRS) if (root.hasAttribute(name)) translateAttribute(root, name);
    }
    if (root.querySelectorAll) {
      for (const element of root.querySelectorAll('*')) {
        if (skipped(element)) continue;
        for (const name of ATTRS) if (element.hasAttribute(name)) translateAttribute(element, name);
      }
    }
  }

  let observer = null;
  function observe() {
    observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'childList') {
          for (const node of record.addedNodes) translateTree(node);
          if (record.target.nodeType === 1) {
            for (const name of ATTRS) if (record.target.hasAttribute(name)) translateAttribute(record.target, name);
          }
        } else if (record.type === 'characterData') {
          translateTextNode(record.target);
        } else if (record.type === 'attributes') {
          translateAttribute(record.target, record.attributeName);
        }
      }
    });
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
html[lang="en"] body,
html[lang="en"] button,
html[lang="en"] input,
html[lang="en"] select,
html[lang="en"] textarea{font-family:"DM Sans",system-ui,sans-serif}
html[lang="en"] .btn,html[lang="en"] .brand{font-family:"DM Sans",sans-serif}
html[lang="en"] .faq-q{text-align:left}
html[lang="en"] .menu-button{margin-left:6px;margin-right:0}
html[lang="en"] .float-card.one{left:6px;right:auto}
html[lang="en"] .float-card.two{right:10px;left:auto}
html[lang="en"] .hero:before{right:-170px;left:auto}
html[lang="en"] .payout-panel:after{right:15px;left:auto}
html[lang="en"] .intro:after{right:-40px;left:auto}
html[lang="en"] .sidebar{left:0;right:auto}
html[lang="en"] .main{margin-left:254px;margin-right:0;width:calc(100% - 254px)}
html[lang="en"] .side-nav a,html[lang="en"] .side-nav button{text-align:left}
html[lang="en"] .crumb small{margin-left:9px;margin-right:0}
html[lang="en"] .top-icon:after{left:-2px;right:auto}
html[lang="en"] .data-table th{text-align:left}
html[lang="en"] .data-table td:first-child,
html[lang="en"] .data-table th:first-child{padding-left:0;padding-right:9px}
html[lang="en"] .toggle i:after{left:2px;right:auto}
html[lang="en"] .toggle input:checked+i:after{left:15px;right:auto}
@media(max-width:1100px){html[lang="en"] .main{margin-left:220px;margin-right:0;width:calc(100% - 220px)}}
@media(max-width:720px){html[lang="en"] .sidebar{transform:translateX(-105%)}html[lang="en"] .sidebar.open{transform:translateX(0)}html[lang="en"] .main{margin-left:0;margin-right:0;width:100%}}
.lang-toggle{display:inline-flex;align-items:center;justify-content:center;min-width:38px;height:32px;padding:0 9px;border:1px solid var(--line,#e5eae1);border-radius:9px;background:#fff;color:var(--ink,#10151f);font:800 11px "DM Sans",sans-serif;cursor:pointer;white-space:nowrap;transition:.2s}
.lang-toggle:hover{border-color:#9bc653;background:#f7fbf0}
.lang-toggle .lt-en{display:none}
html[lang="en"] .lang-toggle .lt-ar{display:none}
html[lang="en"] .lang-toggle .lt-en{display:inline}
`;
    document.head.appendChild(style);
  }

  let toggleButton = null;
  function updateToggle() {
    if (!toggleButton) return;
    const label = lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية';
    toggleButton.setAttribute('aria-label', label);
    toggleButton.title = label;
  }

  function mountToggle() {
    toggleButton = document.createElement('button');
    toggleButton.type = 'button';
    toggleButton.className = 'lang-toggle';
    toggleButton.setAttribute('data-no-i18n', '');
    toggleButton.innerHTML = '<span class="lt-ar">EN</span><span class="lt-en">ع</span>';
    toggleButton.addEventListener('click', () => apply(lang === 'ar' ? 'en' : 'ar'));

    const host = document.querySelector('.top-actions') ||
      document.querySelector('.nav-actions') ||
      document.querySelector('.form-area') ||
      document.body;
    host.insertBefore(toggleButton, host.firstChild);
  }

  function apply(next) {
    lang = next === 'en' ? 'en' : 'ar';
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) { /* ignore */ }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (observer) observer.disconnect();
    document.title = lang === 'ar' ? originalTitle : lookup(originalTitle);
    translateTree(document.documentElement);
    updateToggle();
    if (observer) observe();
    window.dispatchEvent(new CustomEvent('beincoin:languagechange', { detail: { lang } }));
  }

  injectStyles();
  mountToggle();
  apply(lang);
  observe();

  window.beincoinI18n = {
    lang: () => lang,
    set: apply,
    t: lookup
  };
})();

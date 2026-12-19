/* Shared demo data for the static GitHub Pages build. Replace these helpers with API calls in production. */
(function () {
    const KEY = 'beincoin-demo-state-v2';
  const today = new Date().toISOString().slice(0, 10);
  const seed = {
    settings: { minWithdrawal: 0.10, minimumMigratedToCents: true, supportEmail: 'hello@beincoin.example', brand: 'beincoin', socialLinks: { telegram: '', facebook: '', youtube: '', whatsapp: '' }, withdrawalMethods: [
      { id: 'paypal', name: 'PayPal', destinationLabel: 'البريد الإلكتروني', active: true },
      { id: 'gift-card', name: 'بطاقة هدايا', destinationLabel: 'البريد الإلكتروني', active: true },
      { id: 'wallet', name: 'محفظة رقمية', destinationLabel: 'عنوان المحفظة', active: true }
    ] },
    user: { name: 'مستخدم beincoin', email: 'demo@beincoin.example', memberSince: '2026-12-01', country: 'مصر' },
    balance: 0,
    pending: 0,
    lifetime: 0,
    referralEarnings: 0,
    streak: 0,
    walls: [
      { id: 'wall-ayet', name: 'Ayet Studios', provider: 'Ayet', icon: '✦', tone: 'lime', active: true, offers: 42, payout: 'حتى $8.50', countries: 'متاح في 90+ دولة', url: '', description: 'استبيانات ومهام سريعة بمكافآت يومية.' },
      { id: 'wall-cpx', name: 'CPX Research', provider: 'CPX', icon: '◎', tone: 'purple', active: true, offers: 28, payout: 'حتى $4.20', countries: 'متاح في 70+ دولة', url: '', description: 'استبيانات رأي من شركاء بحث موثوقين.' },
      { id: 'wall-offer', name: 'OfferToro', provider: 'OfferToro', icon: '◈', tone: 'orange', active: true, offers: 36, payout: 'حتى $12.00', countries: 'متاح في 110+ دولة', url: '', description: 'ألعاب وتطبيقات وعروض تسجيل متنوعة.' },
      { id: 'wall-adgem', name: 'AdGem', provider: 'AdGem', icon: '◆', tone: 'blue', active: false, offers: 19, payout: 'حتى $6.75', countries: 'حسب الدولة', url: '', description: 'حائط احتياطي يمكن تفعيله من الإدارة.' }
    ],
    offers: [
      { id: 'offer-1', title: 'شارك رأيك في استبيان قصير', provider: 'Ayet Studios', type: 'استبيان', reward: 1.25, time: '5 دقائق', active: true, featured: true },
      { id: 'offer-2', title: 'جرّب تطبيقًا جديدًا لمدة يوم', provider: 'OfferToro', type: 'تطبيق', reward: 3.80, time: '10 دقائق', active: true, featured: true },
      { id: 'offer-3', title: 'استبيان تجربة التسوق', provider: 'CPX Research', type: 'استبيان', reward: 0.85, time: '4 دقائق', active: true, featured: false },
      { id: 'offer-4', title: 'افتح المستوى الخامس في اللعبة', provider: 'OfferToro', type: 'لعبة', reward: 6.40, time: '25 دقيقة', active: true, featured: false },
      { id: 'offer-5', title: 'استبيان العادات الرقمية', provider: 'Ayet Studios', type: 'استبيان', reward: 1.90, time: '8 دقائق', active: true, featured: false },
      { id: 'offer-6', title: 'سجّل في نشرة Bein Weekly', provider: 'Ayet Studios', type: 'تسجيل', reward: 0.45, time: 'دقيقتان', active: true, featured: false }
    ],
    activities: [],
    withdrawals: [],
    payments: [],
    users: []
  };
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function normalize(state) {
    const base = clone(seed);
    const saved = state && typeof state === 'object' ? state : {};
    const out = Object.assign(base, saved);
    out.settings = Object.assign(clone(seed.settings), saved.settings && typeof saved.settings === 'object' ? saved.settings : {});
    if (!Array.isArray(out.settings.withdrawalMethods)) out.settings.withdrawalMethods = clone(seed.settings.withdrawalMethods);
    out.settings.socialLinks = Object.assign(clone(seed.settings.socialLinks), saved.settings?.socialLinks && typeof saved.settings.socialLinks === 'object' ? saved.settings.socialLinks : {});
    ['telegram', 'facebook', 'youtube', 'whatsapp'].forEach(function (key) {
      out.settings.socialLinks[key] = String(out.settings.socialLinks[key] || '').trim();
    });
    if (saved.settings?.minimumMigratedToCents !== true) {
      if (Number(out.settings.minWithdrawal) === 5) out.settings.minWithdrawal = 0.10;
      out.settings.minimumMigratedToCents = true;
    }
    out.settings.minWithdrawal = Number(out.settings.minWithdrawal) > 0 ? Number(out.settings.minWithdrawal) : seed.settings.minWithdrawal;
    if (!out.settings.supportEmail) out.settings.supportEmail = seed.settings.supportEmail;
    if (!out.settings.brand) out.settings.brand = seed.settings.brand;
    out.user = Object.assign(clone(seed.user), saved.user && typeof saved.user === 'object' ? saved.user : {});
    out.walls = (Array.isArray(saved.walls) ? saved.walls : clone(seed.walls)).map(function (w) {
      return Object.assign({ id: '', name: '', provider: '', icon: '✦', tone: 'lime', active: false, offers: 0, payout: '', countries: '', url: '', description: '' }, w);
    });
    out.offers = Array.isArray(saved.offers) ? saved.offers : clone(seed.offers);
    out.activities = Array.isArray(saved.activities) ? saved.activities : clone(seed.activities);
    out.withdrawals = Array.isArray(saved.withdrawals) ? saved.withdrawals : clone(seed.withdrawals);
    out.payments = Array.isArray(saved.payments) ? saved.payments : clone(seed.payments);
    out.users = Array.isArray(saved.users) ? saved.users : clone(seed.users);
    ['balance', 'pending', 'lifetime', 'referralEarnings', 'streak'].forEach(function (key) {
      out[key] = Number.isFinite(Number(out[key])) ? Number(out[key]) : seed[key];
    });
    return out;
  }
  function getState() {
    try { const saved = localStorage.getItem(KEY); return normalize(saved ? JSON.parse(saved) : null); }
    catch (_) { return normalize(null); }
  }
  function saveState(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch (_) { /* storage may be full or blocked; keep UI usable */ }
    try { window.dispatchEvent(new CustomEvent('beincoin:updated')); } catch (_) { /* ignore */ }
    return state;
  }
  function money(value) { return '$' + Number(value || 0).toFixed(2); }
  function todayISO() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dateLabel(value) {
    if (!value) return '';
    try {
      const raw = String(value);
      const date = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? new Date(raw + 'T12:00:00') : new Date(raw);
      if (isNaN(date.getTime())) return raw;
      return new Intl.DateTimeFormat(window.beincoinI18n && window.beincoinI18n.lang() === 'en' ? 'en-US' : 'ar-EG', { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (_) { return String(value); }
  }
  function esc(value) { return String(value ?? '').replace(/[&<>'"]/g, function (char) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]; }); }
  function uid(prefix) { return prefix + '-' + Math.random().toString(36).slice(2, 8).toUpperCase(); }
  window.Beincoin = { KEY, seed, clone, normalize, getState, saveState, money, today: todayISO, dateLabel, esc, uid };
})();

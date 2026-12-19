/* Shared demo data for the static GitHub Pages build. Replace these helpers with API calls in production. */
(function () {
  const KEY = 'beincoin-demo-state-v1';
  const today = new Date().toISOString().slice(0, 10);
  const seed = {
    settings: { minWithdrawal: 5, supportEmail: 'hello@beincoin.example', brand: 'beincoin', withdrawalMethods: [
      { id: 'paypal', name: 'PayPal', destinationLabel: 'البريد الإلكتروني', active: true },
      { id: 'gift-card', name: 'بطاقة هدايا', destinationLabel: 'البريد الإلكتروني', active: true },
      { id: 'wallet', name: 'محفظة رقمية', destinationLabel: 'عنوان المحفظة', active: true }
    ] },
    user: { name: 'مستخدم beincoin', email: 'demo@beincoin.example', memberSince: '2026-12-01', country: 'مصر' },
    balance: 28.45,
    pending: 6.25,
    lifetime: 128.75,
    referralEarnings: 16.40,
    streak: 7,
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
    activities: [
      { id: 'act-1', title: 'استبيان تجربة التسوق', provider: 'CPX Research', amount: 0.85, date: today, kind: 'earning' },
      { id: 'act-2', title: 'جرّب تطبيقًا جديدًا لمدة يوم', provider: 'OfferToro', amount: 3.80, date: today, kind: 'earning' },
      { id: 'act-3', title: 'مكافأة الإحالة', provider: 'beincoin', amount: 1.50, date: today, kind: 'referral' },
      { id: 'act-4', title: 'شارك رأيك في استبيان قصير', provider: 'Ayet Studios', amount: 1.25, date: '2026-12-16', kind: 'earning' }
    ],
    withdrawals: [
      { id: 'WD-1048', user: 'مستخدم beincoin', method: 'PayPal', destination: 'demo@beincoin.example', amount: 8.50, status: 'processing', date: today },
      { id: 'WD-1047', user: 'سارة م.', method: 'بطاقة هدايا', destination: 'sara@example.com', amount: 10.00, status: 'completed', date: '2026-12-16' },
      { id: 'WD-1046', user: 'عمر ح.', method: 'محفظة رقمية', destination: '0x••••8a21', amount: 5.00, status: 'pending', date: '2026-12-16' },
      { id: 'WD-1045', user: 'مريم ع.', method: 'PayPal', destination: 'mariam@example.com', amount: 12.75, status: 'completed', date: '2026-12-15' }
    ],
    payments: [
      { id: 'PAY-2028', withdrawalId: 'WD-1047', user: 'سارة م.', method: 'بطاقة هدايا', amount: 10, reference: 'GC-84K2M', date: '2026-12-16', status: 'sent' },
      { id: 'PAY-2027', withdrawalId: 'WD-1045', user: 'مريم ع.', method: 'PayPal', amount: 12.75, reference: 'PP-79144', date: '2026-12-15', status: 'sent' }
    ],
    users: [
      { name: 'مستخدم beincoin', email: 'demo@beincoin.example', country: 'مصر', balance: 28.45, status: 'نشط' },
      { name: 'سارة م.', email: 'sara@example.com', country: 'السعودية', balance: 14.20, status: 'نشط' },
      { name: 'عمر ح.', email: 'omar@example.com', country: 'الأردن', balance: 5.00, status: 'مراجعة' },
      { name: 'مريم ع.', email: 'mariam@example.com', country: 'مصر', balance: 21.60, status: 'نشط' }
    ]
  };
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function normalize(state) {
    const base = clone(seed);
    const saved = state && typeof state === 'object' ? state : {};
    const out = Object.assign(base, saved);
    out.settings = Object.assign(clone(seed.settings), saved.settings && typeof saved.settings === 'object' ? saved.settings : {});
    if (!Array.isArray(out.settings.withdrawalMethods)) out.settings.withdrawalMethods = clone(seed.settings.withdrawalMethods);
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

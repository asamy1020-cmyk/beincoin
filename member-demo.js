/* Per-account preview data. Real balances and provider credits live on the server. */
(() => {
  const B = window.Beincoin, auth = window.BeincoinAuth;
  const session = () => auth.currentSession();
  const key = () => 'beincoin-member-state-v1:' + encodeURIComponent(session()?.email || 'guest');
  const clone = value => JSON.parse(JSON.stringify(value));
  function getState() {
    const shared = B.getState(), member = session(), demo = clone(B.seed);
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(key()) || 'null'); } catch (_) { /* new preview */ }
    const guestWithdrawals = demo.withdrawals.filter(w => w.user === demo.user.name);
    const guestOffers = demo.activities.filter(a => a.kind === 'earning').map(a => ({ id: a.id, title: a.title, provider: a.provider, transactionId: a.id, amount: a.amount, status: 'credited', createdAt: a.date + 'T12:00:00Z' }));
    const initial = member ? { balance: 0, pending: 0, lifetime: 0, referralEarnings: 0, streak: 0, withdrawals: [], offerCompletions: [], notifications: [] } : { balance: demo.balance, pending: guestWithdrawals.reduce((total, w) => total + w.amount, 0), lifetime: demo.lifetime, referralEarnings: demo.referralEarnings, streak: demo.streak, withdrawals: guestWithdrawals, offerCompletions: guestOffers, notifications: guestOffers.map(o => ({ id: 'notice-' + o.id, kind: 'offer_credited', entityId: o.id, label: o.title, amount: o.amount, createdAt: o.createdAt, readAt: null })) };
    const own = { ...initial, ...(saved || {}) };
    return { ...shared, ...own, user: { name: member?.username || demo.user.name, username: member?.username || demo.user.name, email: member?.email || demo.user.email, country: member?.country || demo.user.country, createdAt: member?.createdAt || demo.user.memberSince, balance: own.balance, lifetime: own.lifetime }, demo: true, editable: !!member, unreadCount: own.notifications.filter(n => !n.readAt).length };
  }
  function saveState(state) {
    const own = {};
    for (const field of ['balance', 'pending', 'lifetime', 'referralEarnings', 'streak', 'withdrawals', 'offerCompletions', 'notifications']) own[field] = state[field];
    localStorage.setItem(key(), JSON.stringify(own));
    return getState();
  }
  async function saveProfile(values) {
    const before = getState(), previousKey = key();
    await auth.updateProfile(values);
    saveState(before);
    if (previousKey !== key()) localStorage.removeItem(previousKey);
  }
  async function markRead(id) {
    const state = getState();
    for (const notice of state.notifications) if ((id === 'all' || notice.id === id) && !notice.readAt) notice.readAt = new Date().toISOString();
    saveState(state);
  }
  function requestWithdrawal(values) {
    const state = getState(), method = state.settings.withdrawalMethods.find(m => m.active && m.name === values.method);
    const amount = Number(Number(values.amount).toFixed(2)), destination = String(values.destination || '').trim();
    if (!method) throw new Error('طريقة السحب غير متاحة');
    if (!destination) throw new Error('أدخل بيانات الاستلام');
    if (!Number.isFinite(amount) || amount < state.settings.minWithdrawal || amount > state.balance) throw new Error('تحقق من المبلغ: الحد الأدنى أو الرصيد غير صحيح');
    const createdAt = new Date().toISOString(), id = B.uid('WD');
    state.balance = Number((state.balance - amount).toFixed(2)); state.pending = Number((state.pending + amount).toFixed(2));
    state.withdrawals.unshift({ id, user: state.user.username, userEmail: state.user.email, method: method.name, destination, amount, status: 'pending', date: B.today(), createdAt });
    state.notifications.unshift({ id: B.uid('NOTICE'), kind: 'withdrawal_requested', entityId: id, label: method.name, amount, createdAt, readAt: null });
    saveState(state);
  }
  window.MemberDemo = { getState, saveState, saveProfile, markRead, requestWithdrawal };
})();

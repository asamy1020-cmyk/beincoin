/* Per-account preview data. Real balances and provider credits live on the server. */
(() => {
  const B = window.Beincoin, auth = window.BeincoinAuth;
  const session = () => auth.currentSession();
  const memberKey = email => 'beincoin-member-state-v2:' + encodeURIComponent(String(email || 'guest').toLowerCase());
  const key = () => memberKey(session()?.email || 'guest');
  const clone = value => JSON.parse(JSON.stringify(value));
  function getState() {
    const shared = B.getState(), member = session(), demo = clone(B.seed);
    let saved = null;
    try { saved = JSON.parse(localStorage.getItem(key()) || 'null'); } catch (_) { /* new preview */ }
    const initial = { balance: 0, pending: 0, lifetime: 0, referralEarnings: 0, streak: 0, withdrawals: [], offerCompletions: [], referralRewards: [], notifications: [] };
    const own = { ...initial, ...(saved || {}) };
    own.offerCompletions = Array.isArray(own.offerCompletions) ? own.offerCompletions : [];
    own.referralRewards = Array.isArray(own.referralRewards) ? own.referralRewards : [];
    own.withdrawals = Array.isArray(own.withdrawals) ? own.withdrawals : [];
    own.notifications = Array.isArray(own.notifications) ? own.notifications : [];
    const referred = member ? auth.listAccounts().filter(account => String(account.referredBy || '').toLowerCase() === String(member.email).toLowerCase()) : [];
    const referrals = referred.map(account => {
      let child = null;
      try { child = JSON.parse(localStorage.getItem(memberKey(account.email)) || 'null'); } catch (_) { /* new referred account */ }
      const reward = own.referralRewards.filter(item => String(item.referredEmail || '').toLowerCase() === String(account.email).toLowerCase()).reduce((sum, item) => sum + Number(item.amount || 0), 0);
      return { email: account.email, name: account.username, active: !!child?.offerCompletions?.length, earnings: Number(reward.toFixed(2)) };
    });
    const activities = [...own.offerCompletions.map(o => ({ id: o.id, title: o.title, provider: o.provider, amount: o.amount, date: String(o.createdAt || '').slice(0, 10), kind: 'earning' })), ...own.referralRewards.map(o => ({ id: o.id, title: o.title || 'مكافأة الإحالة', provider: 'beincoin', amount: o.amount, date: String(o.createdAt || '').slice(0, 10), kind: 'referral' }))].sort((a, b) => String(b.date).localeCompare(String(a.date)));
    return { ...shared, ...own, referrals, referralCode: member?.referralCode || '', activities, user: { name: member?.username || demo.user.name, username: member?.username || demo.user.name, email: member?.email || demo.user.email, country: member?.country || demo.user.country, createdAt: member?.createdAt || demo.user.memberSince, balance: own.balance, lifetime: own.lifetime }, demo: true, editable: !!member, unreadCount: own.notifications.filter(n => !n.readAt).length };
  }
  function saveState(state) {
    const own = {};
    for (const field of ['balance', 'pending', 'lifetime', 'referralEarnings', 'streak', 'withdrawals', 'offerCompletions', 'referralRewards', 'notifications']) own[field] = state[field];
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
    const minimum = Number(method.minWithdrawal) > 0 ? Number(method.minWithdrawal) : Number(state.settings.minWithdrawal);
    if (!Number.isFinite(amount) || amount < minimum || amount > state.balance) throw new Error('تحقق من المبلغ: الحد الأدنى أو الرصيد غير صحيح');
    const createdAt = new Date().toISOString(), id = B.uid('WD');
    state.balance = Number((state.balance - amount).toFixed(2)); state.pending = Number((state.pending + amount).toFixed(2));
    state.withdrawals.unshift({ id, user: state.user.username, userEmail: state.user.email, method: method.name, destination, amount, status: 'pending', date: B.today(), createdAt });
    state.notifications.unshift({ id: B.uid('NOTICE'), kind: 'withdrawal_requested', entityId: id, label: method.name, amount, createdAt, readAt: null });
    saveState(state);
  }
  window.MemberDemo = { getState, saveState, saveProfile, markRead, requestWithdrawal };
})();

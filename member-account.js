/* Account views shared by the static preview and the authenticated server. */
(() => {
  'use strict';
  const strings = {
    'إعدادات الحساب': 'Account settings', 'العروض المكتملة': 'Completed offers', 'الإشعارات': 'Notifications',
    'بيانات حسابك': 'Your account details', 'عدّل بياناتك وتابع مكافآتك وسحوباتك.': 'Edit your details and track rewards and withdrawals.',
    'اسم المستخدم': 'Username', 'البريد الإلكتروني': 'Email address', 'الدولة': 'Country', 'تاريخ الانضمام': 'Joined',
    'كلمة المرور الحالية': 'Current password', 'كلمة المرور الجديدة': 'New password', 'تأكيد كلمة المرور الجديدة': 'Confirm new password',
    'مطلوبة عند تغيير البريد أو كلمة المرور فقط.': 'Required only when changing your email or password.',
    'اتركها فارغة للاحتفاظ بكلمة المرور الحالية.': 'Leave blank to keep your current password.',
    'حفظ بيانات الحساب': 'Save account details', 'جارٍ الحفظ...': 'Saving...', 'تم حفظ بيانات الحساب.': 'Account details saved.',
    'كلمتا المرور الجديدتان غير متطابقتين.': 'The new passwords do not match.',
    'اسم المستخدم يجب أن يكون من 3 إلى 24 حرفًا أو رقمًا.': 'Username must contain 3 to 24 letters or numbers.',
    'اكتب بريدًا إلكترونيًا صحيحًا.': 'Enter a valid email address.', 'اسم الدولة أطول من المسموح.': 'Country name is too long.',
    'كلمة المرور الجديدة يجب أن تكون من 8 إلى 128 حرفًا.': 'New password must contain 8 to 128 characters.',
    'أدخل كلمة المرور الحالية الصحيحة لتغيير البريد أو كلمة المرور.': 'Enter the correct current password to change your email or password.',
    'هذا البريد الإلكتروني مسجل بالفعل.': 'This email address is already registered.',
    'اسم المستخدم محجوز بالفعل، اختر اسمًا آخر.': 'This username is taken. Choose another one.',
    'بيانات حساب الإدارة تُعدّل من إعدادات الخادم.': 'Admin account details are managed in server settings.',
    'تعذر حفظ بيانات الحساب.': 'Could not save account details.', 'سجّل الدخول لتعديل بيانات حسابك.': 'Log in to edit your account details.',
    'بيانات تجريبية محفوظة في هذا المتصفح فقط.': 'Preview data saved only in this browser.',
    'الرصيد المتاح للسحب': 'Available to withdraw', 'إجمالي المكافآت': 'Total rewards', 'عدد العروض المحتسبة': 'Credited offers',
    'طلب سحب': 'Request withdrawal', 'سجل العروض المحتسبة': 'Credited offer history',
    'العروض التي تم تأكيدها وإضافة مكافآتها إلى رصيدك.': 'Offers confirmed and credited to your balance.',
    'العرض': 'Offer', 'المزود': 'Provider', 'مرجع الشركة': 'Provider reference', 'المكافأة': 'Reward', 'التاريخ': 'Date', 'الحالة': 'Status',
    'تمت إضافة المكافأة': 'Reward credited', 'لا توجد عروض محتسبة حتى الآن.': 'No offers have been credited yet.',
    'ستظهر هنا مكافآت العروض بعد تأكيدها، وتصبح متاحة للسحب.': 'Confirmed offer rewards will appear here and become available to withdraw.',
    'آخر تحديثات المكافآت وطلبات السحب الخاصة بحسابك.': 'Your latest reward and withdrawal updates.',
    'تم احتساب مكافأة عرض': 'Offer reward credited', 'تم استلام طلب السحب': 'Withdrawal request received',
    'طلب السحب قيد المعالجة': 'Withdrawal is being processed', 'تم تسجيل دفع السحب': 'Withdrawal marked as paid',
    'تم رفض السحب وإعادة الرصيد': 'Withdrawal rejected and balance refunded',
    'تحديد الكل كمقروء': 'Mark all as read', 'عرض كل الإشعارات': 'View all notifications',
    'لا توجد إشعارات حتى الآن.': 'No notifications yet.', 'غير مقروء': 'Unread', 'اختر إشعارًا صحيحًا.': 'Choose a valid notification.',
    'تعذر تحديث الإشعارات.': 'Could not update notifications.',
    'احتساب عرض': 'Credit an offer', 'احتساب مكافأة عرض': 'Credit an offer reward',
    'سجّل المكافأة بعد تأكيدها من مزود العرض. نفس المرجع لا يُحتسب مرتين.': 'Record a reward after provider confirmation. The same reference cannot be credited twice.',
    'اختر حساب عضو صحيحًا.': 'Choose a valid member account.',
    'أدخل اسم العرض والمزود ومرجع الشركة.': 'Enter the offer title, provider, and provider reference.',
    'أدخل مكافأة موجبة بدقتين عشريتين.': 'Enter a positive reward with up to two decimal places.',
    'تم احتساب مرجع هذا العرض من قبل.': 'This offer reference has already been credited.',
    'تم احتساب العرض وإشعار المستخدم.': 'Offer credited and member notified.',
    'طلب السحب نهائي ولا يمكن تغيير حالته.': 'This withdrawal is final and its status cannot be changed.'
  };
  Object.assign(window.BEINCOIN_I18N_EN || (window.BEINCOIN_I18N_EN = {}), strings);
  const t = text => window.beincoinI18n?.lang() === 'en' ? (strings[text] || window.beincoinI18n.t(text)) : text;
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const money = value => '$' + Number(value || 0).toFixed(2);
  const date = value => {
    const d = new Date(value);
    return !value || isNaN(d.getTime()) ? '—' : new Intl.DateTimeFormat(window.beincoinI18n?.lang() === 'en' ? 'en-US' : 'ar-EG', { dateStyle: 'medium', timeStyle: 'short' }).format(d);
  };
  const titles = { account: 'إعدادات الحساب', history: 'العروض المكتملة', notifications: 'الإشعارات' };
  const kinds = { offer_credited: 'تم احتساب مكافأة عرض', withdrawal_requested: 'تم استلام طلب السحب', withdrawal_processing: 'طلب السحب قيد المعالجة', withdrawal_completed: 'تم تسجيل دفع السحب', withdrawal_rejected: 'تم رفض السحب وإعادة الرصيد' };

  function create(options) {
    const bell = document.getElementById('notify-btn');
    const chip = document.querySelector('.user-chip');
    if (chip) chip.setAttribute('href', '#account');
    bell.setAttribute('data-no-i18n', '');
    const panel = document.createElement('section');
    panel.id = 'notification-panel'; panel.className = 'notification-panel'; panel.hidden = true;
    panel.setAttribute('data-no-i18n', '');
    panel.setAttribute('aria-labelledby', 'notification-panel-title');
    bell.parentElement.appendChild(panel);
    bell.setAttribute('aria-controls', panel.id); bell.setAttribute('aria-expanded', 'false');
    bell.innerHTML = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg><span class="notification-count" hidden></span>';
    const heading = (title, description) => `<div class="page-heading"><div><h1>${t(title)}</h1><p>${t(description)}</p></div></div>`;
    const data = () => options.state() || {};
    const summary = () => {
      const s = data();
      return `<div class="account-summary"><article><small>${t('الرصيد المتاح للسحب')}</small><strong data-account-balance data-no-i18n>${money(s.user?.balance)}</strong></article><article><small>${t('إجمالي المكافآت')}</small><strong data-account-lifetime data-no-i18n>${money(s.user?.lifetime)}</strong></article><article><small>${t('عدد العروض المحتسبة')}</small><strong data-account-credit-count data-no-i18n>${(s.offerCompletions || []).length}</strong></article><a class="btn dark" href="#withdrawals">${t('طلب سحب')}</a></div>`;
    };
    const noticeRows = limit => {
      const notices = (data().notifications || []).slice(0, limit);
      return notices.length ? notices.map(n => `<button type="button" class="notification-item ${n.readAt ? '' : 'unread'}" data-read-notice="${esc(n.id)}" data-notice-view="${n.kind === 'offer_credited' ? 'history' : 'withdrawals'}"><span class="notification-symbol" aria-hidden="true">${n.kind === 'offer_credited' ? '✓' : '↗'}</span><span class="notification-copy"><b>${t(kinds[n.kind] || 'الإشعارات')}</b><span data-no-i18n>${esc(n.label)} · ${money(n.amount)}</span><small data-no-i18n>${esc(date(n.createdAt))}</small>${n.readAt ? '' : `<small class="unread-label">${t('غير مقروء')}</small>`}</span></button>`).join('') : `<div class="empty">${t('لا توجد إشعارات حتى الآن.')}</div>`;
    };
    function render(view) {
      const s = data(), u = s.user || {};
      if (view === 'history') return heading('العروض المكتملة', 'العروض التي تم تأكيدها وإضافة مكافآتها إلى رصيدك.') + summary() + `<section class="section-card"><div class="panel-head"><h2>${t('سجل العروض المحتسبة')}</h2></div><div class="table-scroll"><table class="data-table"><thead><tr>${['العرض', 'المزود', 'مرجع الشركة', 'المكافأة', 'التاريخ', 'الحالة'].map(label => `<th>${t(label)}</th>`).join('')}</tr></thead><tbody>${(s.offerCompletions || []).map(o => `<tr><td class="primary" data-no-i18n>${esc(o.title)}</td><td data-no-i18n>${esc(o.provider)}</td><td dir="ltr" data-no-i18n>${esc(o.transactionId || o.id)}</td><td class="data-amount" data-no-i18n>+${money(o.amount)}</td><td data-no-i18n>${esc(date(o.createdAt))}</td><td><span class="status completed">${t('تمت إضافة المكافأة')}</span></td></tr>`).join('') || `<tr><td colspan="6"><div class="empty">${t('لا توجد عروض محتسبة حتى الآن.')}<p>${t('ستظهر هنا مكافآت العروض بعد تأكيدها، وتصبح متاحة للسحب.')}</p></div></td></tr>`}</tbody></table></div></section>`;
      if (view === 'notifications') return heading('الإشعارات', 'آخر تحديثات المكافآت وطلبات السحب الخاصة بحسابك.') + `<section class="section-card notification-page"><div class="panel-head"><h2>${t('الإشعارات')}</h2><button type="button" class="btn small soft" data-read-all ${s.unreadCount ? '' : 'disabled'}>${t('تحديد الكل كمقروء')}</button></div>${noticeRows(100)}</section>`;
      return heading('إعدادات الحساب', 'عدّل بياناتك وتابع مكافآتك وسحوباتك.') + (s.demo ? `<div class="notice account-demo">${t('بيانات تجريبية محفوظة في هذا المتصفح فقط.')}</div>` : '') + summary() + `<div class="account-layout"><section class="section-card"><div class="panel-head"><h2>${t('بيانات حسابك')}</h2></div>${s.editable === false ? `<p class="notice"><a href="login.html">${t('سجّل الدخول لتعديل بيانات حسابك.')}</a></p>` : ''}<form id="account-form" class="account-form"><fieldset ${s.editable === false ? 'disabled' : ''}><div class="form-field"><label for="account-username">${t('اسم المستخدم')}</label><input id="account-username" name="username" value="${esc(u.username)}" minlength="3" maxlength="24" autocomplete="username" required></div><div class="form-field"><label for="account-email">${t('البريد الإلكتروني')}</label><input id="account-email" name="email" value="${esc(u.email)}" type="email" maxlength="254" autocomplete="email" dir="ltr" required></div><div class="form-field"><label for="account-country">${t('الدولة')}</label><input id="account-country" name="country" value="${esc(u.country === '-' ? '' : u.country)}" maxlength="80" autocomplete="country-name"></div><div class="form-field"><label for="account-current-password">${t('كلمة المرور الحالية')}</label><input id="account-current-password" name="currentPassword" type="password" maxlength="1024" autocomplete="current-password" aria-describedby="current-password-hint"><small id="current-password-hint">${t('مطلوبة عند تغيير البريد أو كلمة المرور فقط.')}</small></div><div class="form-field"><label for="account-new-password">${t('كلمة المرور الجديدة')}</label><input id="account-new-password" name="newPassword" type="password" minlength="8" maxlength="128" autocomplete="new-password" aria-describedby="new-password-hint"><small id="new-password-hint">${t('اتركها فارغة للاحتفاظ بكلمة المرور الحالية.')}</small></div><div class="form-field"><label for="account-confirm-password">${t('تأكيد كلمة المرور الجديدة')}</label><input id="account-confirm-password" name="confirmPassword" type="password" maxlength="128" autocomplete="new-password"></div><div class="account-form-footer"><p id="account-feedback" role="status" aria-live="polite"></p><button class="btn dark" type="submit">${t('حفظ بيانات الحساب')}</button></div></fieldset></form></section><aside class="section-card account-side"><h2>${t('تاريخ الانضمام')}</h2><p data-no-i18n>${esc(date(u.createdAt))}</p><a href="#history">${t('العروض المكتملة')} ←</a><a href="#withdrawals">${t('طلب سحب')} ←</a><a href="#notifications">${t('الإشعارات')} ←</a></aside></div>`;
    }
    function close(restoreFocus = false) { panel.hidden = true; bell.setAttribute('aria-expanded', 'false'); if (restoreFocus) bell.focus(); }
    function sync() {
      const s = data(), count = Number(s.unreadCount) || 0, badge = bell.querySelector('.notification-count');
      badge.hidden = !count; badge.textContent = count > 99 ? '99+' : String(count);
      bell.setAttribute('aria-label', `${t('الإشعارات')}${count ? ` (${count})` : ''}`);
      if (chip) chip.setAttribute('aria-label', t('إعدادات الحساب'));
      for (const [id, value] of [['member-name', s.user?.username], ['member-email', s.user?.email], ['member-avatar', s.user?.username?.trim()[0]?.toUpperCase()]]) { if (value && document.getElementById(id)) document.getElementById(id).textContent = value; }
      for (const [selector, value] of [['[data-account-balance]', money(s.user?.balance)], ['[data-account-lifetime]', money(s.user?.lifetime)], ['[data-account-credit-count]', String((s.offerCompletions || []).length)]]) {
        const element = document.querySelector(selector); if (element) element.textContent = value;
      }
      if (!panel.hidden) {
        const next = `<div class="panel-head"><h2 id="notification-panel-title">${t('الإشعارات')}</h2><button type="button" class="notice-read-all" data-read-all ${count ? '' : 'disabled'}>${t('تحديد الكل كمقروء')}</button></div>${noticeRows(5)}<a class="notification-all" href="#notifications">${t('عرض كل الإشعارات')}</a>`;
        if (panel.dataset.content !== next) { panel.innerHTML = next; panel.dataset.content = next; }
      }
    }
    function bind() {
      const form = document.getElementById('account-form');
      if (!form) return;
      document.getElementById('account-feedback').setAttribute('data-no-i18n', '');
      form.addEventListener('submit', async event => {
        event.preventDefault(); const values = Object.fromEntries(new FormData(form));
        const feedback = document.getElementById('account-feedback'), button = form.querySelector('[type=submit]');
        feedback.textContent = '';
        if (values.newPassword !== values.confirmPassword) { feedback.textContent = t('كلمتا المرور الجديدتان غير متطابقتين.'); feedback.setAttribute('role', 'alert'); return; }
        delete values.confirmPassword;
        button.disabled = true; button.textContent = t('جارٍ الحفظ...');
        try { await options.saveProfile(values); options.render(); options.toast(t('تم حفظ بيانات الحساب.')); }
        catch (error) { feedback.textContent = t(error.message || 'تعذر حفظ بيانات الحساب.'); feedback.setAttribute('role', 'alert'); }
        finally { button.disabled = false; button.textContent = t('حفظ بيانات الحساب'); }
      });
    }
    bell.addEventListener('click', () => { const open = panel.hidden; panel.hidden = !open; bell.setAttribute('aria-expanded', String(open)); if (open) sync(); });
    document.addEventListener('click', async event => {
      if (!panel.hidden && !panel.contains(event.target) && !bell.contains(event.target)) close();
      const action = event.target.closest('[data-read-notice], [data-read-all]');
      if (!action || action.disabled) return;
      action.disabled = true;
      try {
        await options.markRead(action.dataset.readNotice || 'all'); sync();
        if (action.dataset.noticeView) { close(); if (location.hash === '#' + action.dataset.noticeView) options.render(); else location.hash = action.dataset.noticeView; }
        else if (location.hash === '#notifications') options.render();
      } catch (error) { options.toast(t(error.message || 'تعذر تحديث الإشعارات.')); }
      finally { action.disabled = false; }
    });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !panel.hidden) close(true); });
    window.addEventListener('hashchange', () => close());
    return { render, bind, sync, hasView: view => Object.hasOwn(titles, view), title: view => t(titles[view]) };
  }
  window.MemberAccount = { create, t, esc };
})();

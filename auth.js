/* Shared local demo authentication for the static beincoin site.
   Stores SHA-256 password hashes and multiple accounts in localStorage.
   Replace with a real server-side auth API before production. */
(function () {
  const ACCOUNTS_KEY = 'beincoin-accounts-v1';
  const SESSION_KEY = 'beincoin-auth-v1';

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_) {
      return false;
    }
  }

  function referralCodeFor(email) {
    const bytes = new TextEncoder().encode(String(email || '').trim().toLowerCase());
    let hex = '';
    for (const byte of bytes) hex += byte.toString(16).padStart(2, '0');
    return 'bc-' + hex.slice(0, 20);
  }

  function sha256Bytes(bytes) {
    const K = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
    ];
    let H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
    const len = bytes.length;
    const bitLen = len * 8;
    const paddedLen = (((len + 9 + 63) >> 6) << 6);
    const msg = new Uint8Array(paddedLen);
    msg.set(bytes);
    msg[len] = 0x80;
    const hi = Math.floor(bitLen / 0x100000000);
    const lo = bitLen >>> 0;
    msg[paddedLen - 8] = (hi >>> 24) & 255;
    msg[paddedLen - 7] = (hi >>> 16) & 255;
    msg[paddedLen - 6] = (hi >>> 8) & 255;
    msg[paddedLen - 5] = hi & 255;
    msg[paddedLen - 4] = (lo >>> 24) & 255;
    msg[paddedLen - 3] = (lo >>> 16) & 255;
    msg[paddedLen - 2] = (lo >>> 8) & 255;
    msg[paddedLen - 1] = lo & 255;
    const w = new Uint32Array(64);
    for (let i = 0; i < paddedLen; i += 64) {
      for (let t = 0; t < 16; t++) {
        w[t] = (msg[i + t * 4] << 24) | (msg[i + t * 4 + 1] << 16) | (msg[i + t * 4 + 2] << 8) | msg[i + t * 4 + 3];
      }
      for (let t = 16; t < 64; t++) {
        const x = w[t - 15], y = w[t - 2];
        const s0 = ((x >>> 7) | (x << 25)) ^ ((x >>> 18) | (x << 14)) ^ (x >>> 3);
        const s1 = ((y >>> 17) | (y << 15)) ^ ((y >>> 19) | (y << 13)) ^ (y >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
      }
      let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (let t = 0; t < 64; t++) {
        const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
        const ch = (e & f) ^ (~e & g);
        const t1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
        const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const t2 = (S0 + maj) >>> 0;
        h = g; g = f; f = e; e = (d + t1) >>> 0; d = c; c = b; b = a; a = (t1 + t2) >>> 0;
      }
      H = [(H[0] + a) >>> 0, (H[1] + b) >>> 0, (H[2] + c) >>> 0, (H[3] + d) >>> 0, (H[4] + e) >>> 0, (H[5] + f) >>> 0, (H[6] + g) >>> 0, (H[7] + h) >>> 0];
    }
    return H.map(function (x) { return x.toString(16).padStart(8, '0'); }).join('');
  }

  async function hash(value) {
    const bytes = new TextEncoder().encode(String(value));
    try {
      if (window.crypto && window.crypto.subtle) {
        const digest = await crypto.subtle.digest('SHA-256', bytes);
        return Array.from(new Uint8Array(digest)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
      }
    } catch (_) { /* fall through to the pure JS implementation */ }
    return sha256Bytes(bytes);
  }

  function readAccounts() {
    const raw = readJson(ACCOUNTS_KEY, {});
    const accounts = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    // Migrate the old single-account session format to the accounts map.
    const legacy = readJson(SESSION_KEY, null);
    if (legacy && legacy.email && legacy.passwordHash) {
      const key = String(legacy.email).trim().toLowerCase();
      if (key && !accounts[key]) {
        accounts[key] = {
          username: String(legacy.username || key.split('@')[0]).trim(),
          email: key,
          passwordHash: legacy.passwordHash,
          createdAt: legacy.createdAt || new Date().toISOString(),
          referralCode: referralCodeFor(key)
        };
      }
      if (accounts[key]) writeJson(ACCOUNTS_KEY, accounts);
      writeJson(SESSION_KEY, { username: accounts[key].username, email: key, createdAt: accounts[key].createdAt });
    }
    let changed = false;
    Object.keys(accounts).forEach(function (key) {
      if (accounts[key] && !accounts[key].referralCode) { accounts[key].referralCode = referralCodeFor(accounts[key].email || key); changed = true; }
    });
    if (changed) writeJson(ACCOUNTS_KEY, accounts);
    return accounts;
  }

  function findAccount(accounts, identifier) {
    const id = String(identifier || '').trim().toLowerCase();
    if (!id) return null;
    if (accounts[id]) return Object.assign({ key: id }, accounts[id]);
    const entry = Object.keys(accounts).find(function (key) {
      return String(accounts[key] && accounts[key].username || '').trim().toLowerCase() === id;
    });
    return entry ? Object.assign({ key: entry }, accounts[entry]) : null;
  }

  function currentSession() {
    const saved = readJson(SESSION_KEY, null);
    if (!saved || !String(saved.username || '').trim() || !String(saved.email || '').trim()) return null;
    return { username: String(saved.username).trim(), email: String(saved.email).trim().toLowerCase(), createdAt: saved.createdAt || '', country: saved.country || '-' };
  }

  async function register(input) {
    const username = String(input.username || '').trim();
    const email = String(input.email || '').trim().toLowerCase();
    const password = String(input.password || '');
    const accounts = readAccounts();
    if (accounts[email]) return { ok: false, error: 'هذا البريد الإلكتروني مسجل بالفعل. استخدم صفحة تسجيل الدخول بدلًا من ذلك.' };
    const taken = Object.keys(accounts).some(function (key) {
      return String(accounts[key].username || '').trim().toLowerCase() === username.toLowerCase();
    });
    if (taken) return { ok: false, error: 'اسم المستخدم محجوز بالفعل، اختر اسمًا آخر.' };
    const referralCode = String(input.referralCode || '').trim();
    const referrer = referralCode ? Object.values(accounts).find(function (item) { return item && item.referralCode === referralCode; }) : null;
    if (referralCode && !referrer) return { ok: false, error: 'رمز الإحالة غير صالح.' };
    const passwordHash = await hash(password);
    const account = { username: username, email: email, passwordHash: passwordHash, createdAt: new Date().toISOString(), referralCode: referralCodeFor(email), referredBy: referrer ? referrer.email : '' };
    accounts[email] = account;
    if (!writeJson(ACCOUNTS_KEY, accounts)) return { ok: false, error: 'تعذر حفظ الحساب في هذا المتصفح. تأكد من السماح بالتخزين المحلي ثم حاول مجددًا.' };
    const session = { username: username, email: email, createdAt: account.createdAt };
    if (!writeJson(SESSION_KEY, session)) return { ok: false, error: 'تعذر بدء الجلسة في هذا المتصفح. تأكد من السماح بالتخزين المحلي ثم حاول مجددًا.' };
    return { ok: true, account: session };
  }

  async function login(identifier, password) {
    const accounts = readAccounts();
    const account = findAccount(accounts, identifier);
    if (!account) return { ok: false, error: 'بيانات الدخول غير صحيحة أو لا يوجد حساب مسجل بهذا المتصفح.' };
    const passwordHash = await hash(password);
    if (passwordHash !== account.passwordHash) return { ok: false, error: 'بيانات الدخول غير صحيحة أو لا يوجد حساب مسجل بهذا المتصفح.' };
    const session = { username: account.username, email: account.email, createdAt: account.createdAt || '', country: account.country || '-' };
    if (!writeJson(SESSION_KEY, session)) return { ok: false, error: 'تعذر بدء الجلسة في هذا المتصفح. تأكد من السماح بالتخزين المحلي ثم حاول مجددًا.' };
    return { ok: true, account: session };
  }

  async function updateProfile(input) {
    const session = currentSession();
    if (!session) throw new Error('سجّل الدخول لتعديل بيانات حسابك.');
    const accounts = readAccounts(), account = accounts[session.email];
    if (!account) throw new Error('سجّل الدخول لتعديل بيانات حسابك.');
    const username = String(input.username || '').trim(), email = String(input.email || '').trim().toLowerCase();
    const country = String(input.country || '').trim() || '-', newPassword = String(input.newPassword || '');
    if (!/^[\u0600-\u06FFA-Za-z0-9_.-]{3,24}$/.test(username)) throw new Error('اسم المستخدم يجب أن يكون من 3 إلى 24 حرفًا أو رقمًا.');
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('اكتب بريدًا إلكترونيًا صحيحًا.');
    if (country.length > 80) throw new Error('اسم الدولة أطول من المسموح.');
    if (newPassword && (newPassword.length < 8 || newPassword.length > 128)) throw new Error('كلمة المرور الجديدة يجب أن تكون من 8 إلى 128 حرفًا.');
    if ((email !== session.email || newPassword) && await hash(String(input.currentPassword || '')) !== account.passwordHash) throw new Error('أدخل كلمة المرور الحالية الصحيحة لتغيير البريد أو كلمة المرور.');
    if (email !== session.email && accounts[email]) throw new Error('هذا البريد الإلكتروني مسجل بالفعل.');
    if (Object.entries(accounts).some(([key, other]) => key !== session.email && other.username.toLowerCase() === username.toLowerCase())) throw new Error('اسم المستخدم محجوز بالفعل، اختر اسمًا آخر.');
    const updated = { ...account, username, email, country, passwordHash: newPassword ? await hash(newPassword) : account.passwordHash };
    delete accounts[session.email]; accounts[email] = updated;
    const nextSession = { username, email, country, createdAt: account.createdAt || session.createdAt };
    const previousAccounts = readJson(ACCOUNTS_KEY, {});
    if (!writeJson(ACCOUNTS_KEY, accounts)) throw new Error('تعذر حفظ بيانات الحساب.');
    if (!writeJson(SESSION_KEY, nextSession)) { writeJson(ACCOUNTS_KEY, previousAccounts); throw new Error('تعذر حفظ بيانات الحساب.'); }
    return nextSession;
  }

  function logout() {
    try { localStorage.removeItem(SESSION_KEY); } catch (_) { /* ignore */ }
  }

  function listAccounts() {
    return Object.keys(readAccounts()).map(function (key) { return readAccounts()[key]; });
  }

  window.BeincoinAuth = {
    ACCOUNTS_KEY: ACCOUNTS_KEY,
    SESSION_KEY: SESSION_KEY,
    hash: hash,
    register: register,
    login: login,
    logout: logout,
    currentSession: currentSession,
    updateProfile: updateProfile,
    listAccounts: listAccounts
  };
})();

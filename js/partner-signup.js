/* Freedom LifeX — Become a Partner sign-up (5 fields: name, mobile, email, state, city).

   Sends the sign-up straight to FreedomLifeX BOSS (Partner Journey › PPS):
   POST /api/public/partner-signup. BOSS stores it as a new prospect, makes the
   person a free L0 partner account for the Skill Development Center, and
   emails their partner ID and sign-in details. A Thank You popup says so.
   If BOSS can't be reached, WhatsApp is offered so no sign-up is lost.

   The BOSS address can be overridden per site with window.FLX_BOSS_URL, and
   the site's name (stored on the prospect) with window.FLX_SITE_NAME. */
(function () {
  var BOSS_URL = String(window.FLX_BOSS_URL || 'https://one.freedomlifex.in').replace(/\/+$/, '');
  var SITE = window.FLX_SITE_NAME || 'FreedomLifeX';
  var PARTNER_LOGIN = window.FLX_PARTNER_LOGIN || 'https://partner.freedomlifex.in/login';
  var WA_NUMBER = '917977879976';
  var form = document.getElementById('partnerSignupForm');
  if (!form) return;
  var msg = document.getElementById('psMsg');
  var btn = form.querySelector('.ps-submit');
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function show(html, kind) { msg.innerHTML = html; msg.className = 'ps-msg ' + kind; }
  function waLink(d) {
    var text = 'Hi Freedom LifeX, I would like to become a partner.\nName: ' + d.name + '\nMobile: ' + d.phone +
      '\nEmail: ' + d.email + '\nState: ' + d.state + '\nCity: ' + d.city;
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }

  /* ---------- the Thank You popup ---------- */
  function closePopup() {
    var el = document.getElementById('psThanks');
    if (el) el.remove();
    document.body.classList.remove('ps-modal-open');
    document.removeEventListener('keydown', onKey);
    if (btn) btn.focus();
  }
  function onKey(e) { if (e.key === 'Escape') closePopup(); }
  function popup(d, res) {
    closePopup();
    var first = esc(d.name.split(' ')[0]);
    var fresh = res.created !== false;
    var withLogin = fresh ? res.login !== false : res.hasLogin;
    var steps = withLogin
      ? '<ol class="ps-steps">' +
          '<li><b>Check your email</b><span>Your partner ID and a temporary password are on their way to <b>' + esc(d.email) + '</b>. Do check the spam folder too.</span></li>' +
          '<li><b>Sign in to the Partner Platform</b><span>Choose your own password when you first sign in.</span></li>' +
          '<li><b>Explore the Skill Development Center</b><span>Browse every course and video, and subscribe to the ones you want to watch.</span></li>' +
        '</ol>'
      : '<p class="ps-thanks-sub">Our partner team will call you on <b>' + esc(d.phone) + '</b> shortly with the next steps.</p>';
    var wrap = document.createElement('div');
    wrap.id = 'psThanks';
    wrap.className = 'ps-modal';
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-modal', 'true');
    wrap.setAttribute('aria-labelledby', 'psThanksTitle');
    wrap.innerHTML =
      '<div class="ps-modal-card">' +
        '<button type="button" class="ps-modal-x" aria-label="Close" data-ps-close>&times;</button>' +
        '<div class="ps-thanks-ico" aria-hidden="true">' + (fresh ? '✓' : '👋') + '</div>' +
        '<h3 id="psThanksTitle">' + (fresh ? 'Welcome aboard, ' + first + '!' : 'Welcome back, ' + first + '!') + '</h3>' +
        '<p class="ps-thanks-sub">' + esc(fresh
          ? (withLogin ? 'Thank you for signing up to become a Freedom LifeX partner. Your free partner account is ready.' : 'Thank you for signing up to become a Freedom LifeX partner. Your registration is received.')
          : String(res.message || 'You are already registered with us.').replace(/^Welcome back,[^!]*!\s*/, '')) + '</p>' +
        (fresh || !withLogin ? steps : '') +
        '<div class="ps-modal-acts">' +
          (withLogin ? '<a class="btn btn-primary" href="' + esc(PARTNER_LOGIN) + '" target="_blank" rel="noopener">Go to Partner Login</a>' : '') +
          '<button type="button" class="btn btn-outline-dark" data-ps-close>Close</button>' +
        '</div>' +
      '</div>';
    wrap.addEventListener('click', function (e) { if (e.target === wrap || e.target.hasAttribute('data-ps-close')) closePopup(); });
    document.body.appendChild(wrap);
    document.body.classList.add('ps-modal-open');
    document.addEventListener('keydown', onKey);
    var x = wrap.querySelector('.ps-modal-x');
    if (x) x.focus();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { name: val('psName'), phone: val('psPhone').replace(/\D/g, ''), email: val('psEmail'), state: val('psState'), city: val('psCity') };
    if (!d.name || !d.phone || !d.email || !d.state || !d.city) { show('Please fill in all 5 details.', 'err'); return; }
    if (!/^[6-9]\d{9}$/.test(d.phone)) { show('Please enter a valid 10-digit mobile number.', 'err'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { show('Please enter a valid email ID.', 'err'); return; }
    show('', '');
    btn.disabled = true; btn.textContent = 'Signing you up…';
    var payload = { name: d.name, phone: d.phone, email: d.email, state: d.state, city: d.city, site: SITE, page: location.pathname };
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch(BOSS_URL + '/api/public/partner-signup', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j }; }); })
      .then(function (x) {
        if (x.status === 400 && x.j && x.j.message) { show(esc(x.j.message), 'err'); return; }
        if (!(x.status >= 200 && x.status < 300 && x.j && x.j.ok)) throw new Error('HTTP ' + x.status);
        form.reset();
        popup(d, x.j);
      })
      .catch(function () {
        show('<strong>Thank you!</strong> Our sign-up desk is briefly offline. Please send your details on WhatsApp and we will set up your free partner account. <a class="ps-wa" href="' + waLink(d) + '" target="_blank" rel="noopener">Send on WhatsApp</a>', 'info');
      })
      .finally(function () { clearTimeout(timer); btn.disabled = false; btn.textContent = 'Sign Up — It’s Free'; });
  });
})();

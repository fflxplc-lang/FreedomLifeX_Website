/* Freedom LifeX — Become a Partner sign-up (5 fields: name, mobile, email, state, city).
   Sends to the Freedom LifeX CRM; if the CRM can't be reached, offers WhatsApp so no sign-up is lost. */
(function () {
  var CRM_URL = 'https://boss.freedomlifex.in/api/v1/public/inquiry';
  var WA_NUMBER = '917977879976';
  var form = document.getElementById('partnerSignupForm');
  if (!form) return;
  var msg = document.getElementById('psMsg');
  var btn = form.querySelector('.ps-submit');
  function val(id) { return (document.getElementById(id).value || '').trim(); }
  function show(html, kind) { msg.innerHTML = html; msg.className = 'ps-msg ' + kind; }
  function waLink(d) {
    var text = 'Hi Freedom LifeX, I would like to become a partner.\nName: ' + d.name + '\nMobile: ' + d.phone +
      '\nEmail: ' + d.email + '\nState: ' + d.state + '\nCity: ' + d.city;
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(text);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = { name: val('psName'), phone: val('psPhone').replace(/\D/g, ''), email: val('psEmail'), state: val('psState'), city: val('psCity') };
    if (!d.name || !d.phone || !d.email || !d.state || !d.city) { show('Please fill in all 5 details.', 'err'); return; }
    if (!/^[6-9]\d{9}$/.test(d.phone)) { show('Please enter a valid 10-digit mobile number.', 'err'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) { show('Please enter a valid email ID.', 'err'); return; }
    btn.disabled = true; btn.textContent = 'Signing you up…';
    var payload = { name: d.name, phone: d.phone, email: d.email, city: d.city, type: 'become-a-partner',
      message: 'Partner sign-up | State: ' + d.state + ' | City: ' + d.city + ' | Page: ' + location.pathname };
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 12000);
    fetch(CRM_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); })
      .then(function () {
        form.reset();
        show('<strong>Welcome aboard, ' + d.name.split(' ')[0] + '!</strong> Your sign-up is received. Our team will share your free LMS user ID and password on your email and mobile shortly.', 'ok');
      })
      .catch(function () {
        show('<strong>Thank you!</strong> Our sign-up desk is briefly offline. Please send your details on WhatsApp and we will set up your free LMS login. <a class="ps-wa" href="' + waLink(d) + '" target="_blank" rel="noopener">Send on WhatsApp</a>', 'info');
      })
      .finally(function () { clearTimeout(timer); btn.disabled = false; btn.textContent = 'Sign Up — It’s Free'; });
  });
})();

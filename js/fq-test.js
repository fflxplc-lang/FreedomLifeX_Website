/* Take Your FQ Test — the website's copy of the Finowise BOSS LMS FQ
   assessment: same questions (js/fq-bank.js), same scoring, same screens and
   styling (css/fq-boss.css), plus the website's own flow:

     landing → personalise (life stage, referral code, occupation, city)
     → stage reveal → 20 questions, one at a time, with a celebration
     (confetti + pop) after every 5 → "Congratulations" with the result
     blurred until basic details → the full report straight away, with a
     "When suits you?" card in it: "Select Preferred Time" (1-3 times) or
     "Any Time".  BOSS LMS gets the lead the moment the details are given
     (step "details"); "When suits you?", if they fill it, updates that same
     lead with the call time (step "call"), matched by the test's attemptId.
   Progress is kept in sessionStorage, so a refresh carries on where the
   client was (same tab only; Back to Start clears it).                  */
(function () {
  var BANK = window.FQ_BANK;
  var WEIGHTS = BANK.weights;
  var LMS_URL = String(window.FINOWISE_LMS_URL || "").replace(/\/+$/, "");
  var WHATSAPP = "917977879976";   // Freedom LifeX, as on the rest of the site
  var TRUST = "Trusted by 2000+ happy families";
  var main = document.getElementById("fqMain");

  var run = {
    screen: "landing", stage: "", i: 0, picks: {}, mo: null,
    profile: { referralCode: "", occupation: "", city: "" },
    client: null, result: null, completedAt: null,
    slots: ["", "", ""], note: "", sent: false, declined: false,
    timePref: "", slotCount: 1, attemptId: "", moEnded: false,
    banner: null, err: ""
  };

  /* ---------------- keep progress across a refresh (this tab only) ---------------- */
  var SAVE_KEY = "fqRunV1";
  var SAVED_FIELDS = ["screen", "stage", "i", "picks", "mo", "moEnded", "profile", "client", "result", "completedAt", "attemptId",
    "slots", "note", "sent", "declined", "timePref", "slotCount", "banner", "detailsSaved"];
  function saveRun() {
    try {
      var o = { savedAt: Date.now() };
      SAVED_FIELDS.forEach(function (k) { o[k] = run[k]; });
      window.sessionStorage.setItem(SAVE_KEY, JSON.stringify(o));
    } catch (e) {}
  }
  function clearSaved() { try { window.sessionStorage.removeItem(SAVE_KEY); } catch (e) {} }
  function restoreRun() {
    try {
      var o = JSON.parse(window.sessionStorage.getItem(SAVE_KEY) || "null");
      if (!o || Date.now() - (o.savedAt || 0) > 12 * 3600000) return;
      SAVED_FIELDS.forEach(function (k) { if (o[k] !== undefined) run[k] = o[k]; });
      if (run.stage && !stage()) { run.screen = "landing"; run.stage = ""; }
      if (run.screen === "meet") run.screen = "result";
      if (run.screen === "result" && !run.result) run.screen = "landing";
    } catch (e) {}
  }

  /* ---------------- celebration: confetti + a soft pop (sound can be muted) ---------------- */
  function soundOn() { try { return window.localStorage.getItem("fqSound") !== "off"; } catch (e) { return true; } }
  function toggleSound() { try { window.localStorage.setItem("fqSound", soundOn() ? "off" : "on"); } catch (e) {} render(); }
  function soundBtnHtml(light) {
    var on = soundOn();
    return '<button type="button" class="fx-sound' + (light ? " light" : "") + '" data-act="sound" aria-pressed="' + on + '" aria-label="' +
      (on ? "Celebration sound on, tap to mute" : "Celebration sound off, tap to turn on") + '" data-testid="fq-sound-btn">' + (on ? "🔊" : "🔇") + '</button>';
  }
  var audioCtx = null;
  function popSound() {
    if (!soundOn()) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      var t0 = audioCtx.currentTime;
      // a quick "pop" then two bright notes
      [[0, 420, 900, 0.09], [0.1, 880, 880, 0.12], [0.2, 1320, 1320, 0.18]].forEach(function (n) {
        var o = audioCtx.createOscillator(), g = audioCtx.createGain();
        o.type = n[0] === 0 ? "triangle" : "sine";
        o.frequency.setValueAtTime(n[1], t0 + n[0]);
        o.frequency.exponentialRampToValueAtTime(n[2], t0 + n[0] + 0.06);
        g.gain.setValueAtTime(0.0001, t0 + n[0]);
        g.gain.exponentialRampToValueAtTime(0.18, t0 + n[0] + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + n[0] + n[3]);
        o.connect(g); g.connect(audioCtx.destination);
        o.start(t0 + n[0]); o.stop(t0 + n[0] + n[3] + 0.02);
      });
    } catch (e) {}
  }
  function confetti() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    var old = document.getElementById("fqConfetti");
    if (old) old.parentNode.removeChild(old);
    var cv = document.createElement("canvas");
    cv.id = "fqConfetti"; cv.className = "fq-confetti"; cv.setAttribute("aria-hidden", "true");
    document.body.appendChild(cv);
    var dpr = Math.min(window.devicePixelRatio || 1, 2), W = window.innerWidth, H = window.innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    var ctx = cv.getContext("2d"); ctx.scale(dpr, dpr);
    var colors = ["#F25C2A", "#164B5E", "#F6B73C", "#3C9A5F", "#E85D26", "#1E6B85", "#FFFFFF"];
    var n = W < 640 ? 90 : 150, parts = [];
    for (var k = 0; k < n; k++) {
      var fromLeft = k % 2 === 0;
      parts.push({
        x: fromLeft ? -10 : W + 10, y: H * (0.55 + Math.random() * 0.25),
        vx: (fromLeft ? 1 : -1) * (4 + Math.random() * 7), vy: -(9 + Math.random() * 9),
        w: 6 + Math.random() * 6, h: 4 + Math.random() * 5, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.35,
        c: colors[k % colors.length], round: Math.random() < 0.3
      });
    }
    var start = null, LIFE = 2600;
    function frame(ts) {
      if (start === null) start = ts;
      var el = ts - start;
      ctx.clearRect(0, 0, W, H);
      ctx.globalAlpha = el > LIFE - 600 ? Math.max(0, (LIFE - el) / 600) : 1;
      parts.forEach(function (p) {
        p.vy += 0.32; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c;
        if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.w / 2.4, 0, 6.28); ctx.fill(); }
        else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (el < LIFE) window.requestAnimationFrame(frame);
      else if (cv.parentNode) cv.parentNode.removeChild(cv);
    }
    window.requestAnimationFrame(frame);
  }
  function celebrate() { confetti(); popSound(); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  /* "Why take the FQ test?" video: a compact card on the landing, beside the
     life-stage picker. The YouTube link is #fqApp's data-youtube (any form);
     with none, no card. A tap plays it right there (youtube-nocookie). */
  var VIDEO_ID = (function () {
    var app = document.getElementById("fqApp"), v = String((app && app.getAttribute("data-youtube")) || "").trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
    var m = v.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : "";
  })();
  var videoPlaying = false;
  /* The card turns into the video only once YouTube shows the video to the
     public. A private (or removed) video has no public thumbnail: YouTube
     answers with a 120x90 grey stand-in or an error, and then the card stays
     "Video coming soon". Make the video Unlisted or Public and the same link
     starts working on its own. */
  var videoOk = false;
  if (VIDEO_ID) {
    var probe = new Image();
    probe.onload = function () {
      if (probe.naturalWidth > 120) { videoOk = true; if (run.screen === "landing") render(); }
    };
    probe.src = "https://i.ytimg.com/vi/" + VIDEO_ID + "/hqdefault.jpg";
  }
  function videoCardHtml() {
    // No link yet: keep the space with a plain "coming soon" card (no link, not clickable).
    if (!VIDEO_ID || !videoOk) {
      return '<div class="fx-vid fx-glass fx-soft" id="why-fq-test" data-testid="fq-video">' +
        '<div class="fx-vid-thumb fx-vid-soon" role="img" aria-label="Why take the FQ test? Video coming soon">' +
          '<span class="fx-vid-play soon" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="rgba(255,255,255,.22)"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></span>' +
          '<span class="fx-vid-cap"><span class="k">VIDEO COMING SOON</span><span class="t">Why take the FQ test?</span></span>' +
        '</div></div>';
    }
    if (videoPlaying) {
      return '<div class="fx-vid playing fx-glass fx-soft" id="why-fq-test" data-testid="fq-video"><div class="fx-vid-frame">' +
        '<iframe src="https://www.youtube-nocookie.com/embed/' + VIDEO_ID + '?autoplay=1&rel=0&playsinline=1" title="Why take the FQ test?" ' +
        'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div></div>';
    }
    return '<div class="fx-vid fx-glass fx-soft" id="why-fq-test" data-testid="fq-video">' +
      '<button type="button" class="fx-vid-thumb" data-act="play-video" aria-label="Play video: Why take the FQ test?" data-testid="fq-video-play">' +
        '<img src="https://i.ytimg.com/vi/' + VIDEO_ID + '/hqdefault.jpg" alt="" loading="lazy">' +
        '<span class="fx-vid-shade" aria-hidden="true"></span>' +
        '<span class="fx-vid-play" aria-hidden="true"><svg viewBox="0 0 68 48" width="68" height="48"><path d="M66.5 7.7a8.5 8.5 0 0 0-6-6C55.2.3 34 .3 34 .3s-21.2 0-26.5 1.4a8.5 8.5 0 0 0-6 6C.1 13 .1 24 .1 24s0 11 1.4 16.3a8.5 8.5 0 0 0 6 6C12.8 47.7 34 47.7 34 47.7s21.2 0 26.5-1.4a8.5 8.5 0 0 0 6-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#F25C2A"/><path d="M45 24 27 14v20z" fill="#fff"/></svg></span>' +
        '<span class="fx-vid-cap"><span class="k">▶ WATCH FIRST</span><span class="t">Why take the FQ test?</span></span>' +
      '</button></div>';
  }
  function stage(k) { return BANK.stages.filter(function (s) { return s.key === (k || run.stage); })[0] || null; }
  function questions() { var s = stage(); return s ? s.questions : []; }
  function firstName(n) { return String(n || "").trim().split(/\s+/)[0] || "Champion"; }
  function points(idx) { return Number(WEIGHTS[idx] !== undefined ? WEIGHTS[idx] : WEIGHTS[WEIGHTS.length - 1]) || 0; }
  function sectionNames() {
    var out = [];
    questions().forEach(function (q) { if (out.indexOf(q.section) < 0) out.push(q.section); });
    return out;
  }
  function quadOf(i) {
    var qs = questions(), q = qs[i];
    if (!q) return { name: "", pos: 0, of: 0 };
    var mates = qs.filter(function (x) { return x.section === q.section; });
    return { name: q.section, pos: mates.indexOf(q) + 1, of: mates.length };
  }
  function motivateFor(section) { return (BANK.motivate || []).filter(function (m) { return m.section === section; })[0] || null; }

  function render() {
    var body = run.screen === "landing" ? landingHtml()
      : run.screen === "lead" ? leadHtml()
      : run.screen === "reveal" ? revealHtml()
      : run.screen === "quiz" ? quizHtml()
      : run.screen === "milestone" ? milestoneHtml()
      : run.screen === "meet" ? meetHtml()
      : resultScreenHtml();
    main.innerHTML = body;
    saveRun();
    fitLanding();
    if (run.screen === lastScreen && run.screen !== "quiz") return; // same screen redrawn: stay where they are
    lastScreen = run.screen;
    var app = document.getElementById("fqApp");
    var top = app.getBoundingClientRect().top + window.scrollY - 110;
    if (window.scrollY > top) window.scrollTo({ top: top, behavior: "smooth" });
  }
  var lastScreen = "";
  function go(screen) { run.screen = screen; render(); }

  /* Landing on desktop (60:40): the heading is sized to stay on one line in
     its column, and the video is sized so its lower edge sits level with the
     "Personalized situation-based questions" strip in the picker card. */
  function fitLanding() {
    if (run.screen !== "landing") return;
    var h = main.querySelector(".fx-hero-left .fx-h1"), col = main.querySelector(".fx-hero-left");
    var facts = main.querySelector(".fx-hero-left .fx-facts"), strip = main.querySelector(".fx-picker .fx-strip");
    var list = main.querySelector(".fx-picker .fx-stage") && main.querySelector(".fx-picker .fx-stage").parentNode;
    if (!h || !col) return;
    h.style.fontSize = "";
    if (facts) facts.style.marginTop = "";
    if (list) { list.style.gap = ""; for (var j = 0; j < list.children.length; j++) list.children[j].style.minHeight = ""; }
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    // heading on one line in its column
    var size = parseFloat(getComputedStyle(h).fontSize);
    if (h.scrollWidth > col.clientWidth) h.style.fontSize = Math.max(28, Math.floor(size * col.clientWidth / h.scrollWidth) - 1) + "px";
    if (!facts || !strip) return;
    // video keeps the full column width; line the facts box up with the strip
    var diff = facts.getBoundingClientRect().bottom - strip.getBoundingClientRect().bottom;
    if (diff > 1 && list) {
      // left side is taller: a little more space between the four life stages
      // (up to 32px), and the rest shared out as taller life-stage cards
      var items = list.children, n = items.length, base = parseFloat(getComputedStyle(list).rowGap) || 0;
      var gap = Math.min(32, base + diff / Math.max(1, n - 1));
      list.style.gap = gap + "px";
      var rest = diff - (gap - base) * (n - 1);
      if (rest > 1) for (var k = 0; k < n; k++) items[k].style.minHeight = (items[k].offsetHeight + rest / n) + "px";
    } else if (diff < -1) {
      facts.style.marginTop = Math.round(-diff) + "px";
    }
  }
  window.addEventListener("resize", fitLanding);

  /* ---------------- landing (as the LMS) ---------------- */
  function landingHtml() {
    var stages = BANK.stages;
    return '<div style="display:flex;flex-direction:column;gap:40px">' +
      '<div class="fx-hero"><div class="fx-hero-left">' +
        '<h1 class="fx-h1">Discover Your <span class="g">Financial</span> Quotient</h1>' +
        '<p class="fx-lede">Your life stage defines your financial pain. Your quotient defines your freedom.</p>' +
        videoCardHtml() +
        '<div class="fx-facts"><div><div class="n">20</div><div class="d">Precision questions per life stage</div></div>' +
        '<div><div class="n">4</div><div class="d">Indexes: Awareness • Clarity • Preparedness • Readiness</div></div>' +
        '<div><div class="n">5 min</div><div class="d">Get your FQ score + blueprint</div></div></div>' +
      '</div>' +
      '<div style="position:relative"><div style="position:absolute;inset:-24px;border-radius:32px;pointer-events:none;filter:blur(40px);background:linear-gradient(135deg,rgba(22,75,94,.1),rgba(242,92,42,.1),rgba(255,248,243,1))"></div>' +
        '<div class="fx-picker fx-glass fx-soft" style="position:relative">' +
          '<div style="display:flex;align-items:center;justify-content:space-between"><div style="font-size:14px;font-weight:600;letter-spacing:.02em">CHOOSE YOUR LIFE STAGE</div>' +
          '<div style="font-size:10px;padding:4px 8px;border-radius:999px;background:var(--fx-teal);color:#fff">4 BRACKETS</div></div>' +
          '<p style="font-size:12px;color:rgba(0,0,0,.6);margin:-12px 0 0">Tap any bracket to start - your questions adapt instantly</p>' +
          '<div style="display:grid;gap:16px">' + stages.map(function (s) {
            return '<button type="button" class="fx-stage fx-3d" data-act="pick" data-stage="' + s.key + '" data-testid="fq-pick-' + s.key + '">' +
              '<span class="ico" style="background:' + esc(s.color) + '12">' + stageIcon(s) + '</span>' +
              '<span style="min-width:0;flex:1;text-align:left"><span class="lbl" style="display:block">' + esc(s.label) + '</span>' +
              '<span class="tag" style="display:block">' + esc(s.tagline) + '</span></span><span class="go">→</span></button>';
          }).join("") + '</div>' +
          '<div class="fx-strip fxg"><div class="b">✦</div><div><div style="font-size:13px;font-weight:600">Personalized situation-based questions</div>' +
          '<div style="font-size:12px;opacity:.8">Not a generic quiz. Built for the stage you are actually in.</div></div></div>' +
        '</div></div>' +
      '</div>' +
      '</div>';
  }
  var ICONS = { FQ_YOUNG: "🚀", FQ_YOUNGMARRIED: "💑", FQ_MARRIEDCHILD: "👨‍👩‍👧", FQ_GOLDEN: "👑" };
  function stageIcon(s) { return ICONS[s.key] || "✦"; }

  /* ---------------- personalise: life stage + the website's three fields ---------------- */
  var OCCUPATIONS = ["Salaried", "Business Owner", "Self-Employed Professional", "Government Employee", "Retired", "Homemaker", "Student", "Other"];
  function leadHtml() {
    var P = run.profile;
    return '<div class="fx-lead fx-glass fx-soft">' +
      '<div style="display:flex;gap:16px;align-items:flex-start;justify-content:space-between"><div>' +
        '<div style="font-size:12px;font-weight:600;letter-spacing:.12em;color:var(--fx-or)">PERSONALIZATION FIRST</div>' +
        '<h2 style="font-size:28px;font-weight:700;line-height:1.15;margin:4px 0 0">Let\'s Personalize Your Journey</h2>' +
        '<p style="color:rgba(0,0,0,.6);margin:8px 0 0;font-size:15px">We ask your life stage first because what matters at one stage is not what matters at another. Your questions will adapt.</p>' +
      '</div><div class="fxg" style="width:56px;height:56px;border-radius:16px;display:grid;place-items:center;color:#fff;font-size:20px;flex-shrink:0">✦</div></div>' +
      '<form class="fx-form" id="fqLeadForm" style="margin-top:20px" novalidate>' +
        '<div class="wide"><label for="fqStage">Choose Your Life Stage *</label>' +
          '<select class="fx-in" id="fqStage" data-testid="fq-stage-select"><option value="">Select your life stage</option>' +
          BANK.stages.map(function (s) { return '<option value="' + s.key + '"' + (run.stage === s.key ? " selected" : "") + '>' + esc(s.label) + ' — ' + esc(s.tagline) + '</option>'; }).join("") +
          '</select></div>' +
        '<div><label for="fqReferral">Referral Code <span style="font-weight:400;opacity:.65">(optional)</span></label><input class="fx-in" id="fqReferral" maxlength="40" autocapitalize="characters" spellcheck="false" value="' + esc(P.referralCode || "") + '" placeholder="e.g. FLX-P-0001" data-testid="fq-referral-input"></div>' +
        '<div><label for="fqOccupation">Occupation *</label><select class="fx-in" id="fqOccupation" data-testid="fq-occupation-select"><option value="">Select your occupation</option>' +
          OCCUPATIONS.map(function (o) { return '<option' + (P.occupation === o ? " selected" : "") + '>' + o + '</option>'; }).join("") + '</select></div>' +
        '<div class="wide"><label for="fqCity">City *</label><input class="fx-in" id="fqCity" maxlength="60" value="' + esc(P.city) + '" placeholder="e.g. Pune" data-testid="fq-city-input"></div>' +
        (run.err ? '<div class="wide"><div class="fx-note warn" style="margin:0;font-size:12.5px" data-testid="fq-form-error">' + run.err + '</div></div>' : "") +
        '<div class="wide" style="padding-top:8px"><button type="submit" class="fx-btn grad" style="width:100%" data-testid="fq-start-btn">Continue to Assessment →</button>' +
        '<div style="font-size:11px;color:rgba(0,0,0,.5);text-align:center;margin-top:12px">🔒 Your data is safe. We personalise the questions from the life stage you choose.</div></div>' +
      '</form></div>';
  }
  function leadSubmit() {
    var P = run.profile;
    run.stage = document.getElementById("fqStage").value;
    P.referralCode = document.getElementById("fqReferral").value.replace(/\s+/g, "").toUpperCase();
    P.occupation = document.getElementById("fqOccupation").value;
    P.city = document.getElementById("fqCity").value.trim();
    var errs = [];
    if (!stage()) errs.push("Please choose your life stage.");
    if (!P.occupation) errs.push("Please select your occupation.");
    if (P.city.length < 2) errs.push("Please enter your city.");
    run.err = errs.map(esc).join("<br>");
    if (errs.length) { render(); return; }
    run.picks = {}; run.i = 0;
    go("reveal");
  }

  /* ---------------- stage reveal ---------------- */
  function revealHtml() {
    var s = stage(), n = questions().length, names = sectionNames();
    var asks = [["Awareness Index", "Do you see the leak?"], ["Clarity Index", "Do you know the number?"], ["Preparedness Index", "Are you protected?"]];
    return '<div class="fx-reveal fx-glass fx-soft fx-float"><div class="tile fxg">' + stageIcon(s) + '</div>' +
      '<div class="fx-chip" style="margin-top:20px">' + stageIcon(s) + ' ' + esc(s.label) + ' — ' + esc(s.tagline) + '</div>' +
      '<h2>You are in: ' + esc(s.label) + '</h2>' +
      '<p style="color:rgba(0,0,0,.6);margin:8px 0 0">We built ' + n + ' situation-based questions just for your life stage. Not generic finance gyaan.</p>' +
      '<div class="three">' + asks.filter(function (a) { return names.indexOf(a[0]) >= 0; }).map(function (a) {
        return '<div><div class="k">' + esc(a[0]) + '</div><div class="d">' + esc(a[1]) + '</div></div>'; }).join("") + '</div>' +
      '<button class="fx-btn grad" style="width:100%;margin-top:32px" data-act="begin" data-testid="fq-begin-btn">Start ' + n + ' Questions • 5 mins →</button>' +
      '<div style="margin-top:12px"><button class="fx-btn ghost" data-act="to-lead">← Change my details</button></div></div>';
  }

  /* ---------------- the questions: one at a time, in sets by index ---------------- */
  function quizHtml() {
    var s = stage(), qs = questions(), q = qs[run.i], total = qs.length, picked = run.picks[run.i], quad = quadOf(run.i);
    return '<div class="fx-quiz"><div class="fx-quiz-head">' +
        '<span class="fx-pill"><span style="width:24px;height:24px;border-radius:999px;display:grid;place-items:center;background:' + esc(s.color) + '15">' + stageIcon(s) + '</span> ' + esc(s.label) + '</span>' +
        '<div style="display:flex;align-items:center;gap:8px">' + soundBtnHtml() + '</div></div>' +
      '<div class="fx-quiz-card fx-glass fx-soft">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px">' +
          '<div class="fx-dots">' + qs.map(function (_, i) { return '<i class="' + (i < run.i ? "done" : i === run.i ? "now" : "") + '"></i>'; }).join("") + '</div>' +
          '<div class="fx-qidx" data-testid="fq-counter">Q ' + (run.i + 1) + ' of ' + total + ' • ' + esc(quad.name) + '</div></div>' +
        '<div style="margin-top:24px"><div class="fx-qsec" data-testid="fq-pillar-label">' + esc(quad.name) + '</div>' +
          '<h3 class="fx-q" data-testid="fq-question">' + esc(q.q) + '</h3></div>' +
        '<div class="fx-opts">' + q.a.map(function (o, i) {
          return '<button class="fx-opt' + (picked === i ? " sel" : "") + '" data-act="answer" data-i="' + i + '" data-testid="fq-option-' + i + '">' +
            '<span class="rad">' + (picked === i ? "<i></i>" : "") + '</span><span class="txt">' + esc(o) + '</span><span class="ltr">' + "ABCDEF"[i] + '</span></button>';
        }).join("") + '</div>' +
        '<div class="fx-qnav"><button class="fx-btn ghost" data-act="prev"' + (run.i === 0 ? " disabled" : "") + '>← Previous</button>' +
          '<div style="font-size:11px;color:rgba(0,0,0,.5)">' + esc(quad.name) + ' • ' + quad.pos + ' of ' + quad.of + '</div></div>' +
      '</div></div>';
  }
  function answer(i) {
    var qs = questions(), q = qs[run.i];
    run.picks[run.i] = i;
    render();
    var done = run.i + 1, next = qs[done];
    // A celebration after every 5 answers. Where an index also ends there, its
    // own message; otherwise a cheer for the next five.
    var ended = !!(next && next.section !== q.section);
    var five = done % 5 === 0 && done < qs.length;
    var mo = five ? (ended && motivateFor(q.section)) || {
      icon: "🎉", title: "High five! " + done + " questions done.",
      msg: "You are " + Math.round(done / qs.length * 100) + "% of the way there. Keep going — your Freedom Blueprint is taking shape."
    } : null;
    setTimeout(function () {
      if (run.screen !== "quiz") return;
      if (done >= qs.length) { finish(); return; }
      if (mo) { run.mo = mo; run.moEnded = ended; go("milestone"); celebrate(); return; }
      run.i++; render();
    }, 350);
  }
  function milestoneHtml() {
    var m = run.mo || {}, quad = quadOf(run.i);
    return '<div class="fx-mile" data-testid="fq-milestone"><div class="top fxg"><div class="blob"></div>' +
      '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px"><div class="kick">🎉 MILESTONE UNLOCKED</div>' + soundBtnHtml(true) + '</div>' +
      '<h3>' + esc(String(m.title || "").replace("{Name}", "Champion").replace(", Champion", "")) + '</h3><p>' + esc(m.msg || "") + '</p></div>' +
      '<div class="bot"><div style="display:flex;align-items:center;gap:12px"><div class="bolt">⚡</div>' +
        '<div><div style="font-size:13px;font-weight:600">' + (run.i + 1) + ' of ' + questions().length + ' completed</div>' +
        '<div style="font-size:12px;color:rgba(0,0,0,.6)">' + (run.moEnded ? esc(quad.name) + ' done' : 'Next five coming up') + '</div></div></div>' +
      '<button class="fx-btn grad" style="padding:12px 24px;font-size:15px;box-shadow:none" data-act="continue" data-testid="fq-continue-btn">Continue →</button></div></div>';
  }

  /* ---------------- scoring: the LMS's arithmetic ---------------- */
  function compute() {
    var s = stage(), top = Math.max.apply(null, WEIGHTS), sections = [], by = {}, raw = 0, max = 0;
    questions().forEach(function (q, i) {
      var pts = points(run.picks[i]);
      if (!by[q.section]) { by[q.section] = { name: q.section, score: 0, max: 0 }; sections.push(by[q.section]); }
      by[q.section].score += pts; by[q.section].max += top; raw += pts; max += top;
    });
    var pct = max > 0 ? Math.round(raw / max * 100) : 0;
    var band = s.bands.filter(function (b) { return pct >= b.minPct && pct <= b.maxPct; })[0] || s.bands[s.bands.length - 1];
    sections.forEach(function (q) { q.percent = q.max ? Math.round(q.score / q.max * 100) : 0; });
    var lowest = sections.reduce(function (a, b) { return b.percent < a.percent ? b : a; }, sections[0]);
    return { score: pct, raw: raw, max: max, band: band, sections: sections, lowest: lowest };
  }
  function sectionNote(q) { var n = BANK.sectionNotes[q.name]; return n ? (q.percent < 50 ? n.under : n.over) || "" : ""; }
  function analysisText(r) {
    var a = stage().analysis || {}, t = (r.lowest.percent < 50 ? a.under : a.over) || "";
    t = t.replace(/^At \{Age\},\s*(.)/, function (m, ch) { return ch.toUpperCase(); }).replace(/\{Age\}/g, "");
    return t.replace(/\{Lowest\}/g, r.lowest.name).replace(/\{lowest\}/g, r.lowest.name.toLowerCase()).replace(/\{Percent\}/g, String(r.lowest.percent));
  }
  // Life / health insurance step from the user's own answers (BANK insurance rules).
  // Advisory wording only, never an amount. Same outcome for both covers -> one combined step.
  function insuranceSteps(s) {
    var cfg = s.insurance, adv = BANK.insuranceAdvice;
    if (!cfg || !adv) return [];
    var byStatus = {}, order = [];
    (cfg.checks || []).forEach(function (c) {
      var pick = run.picks[c.q];
      if (pick === undefined || !s.questions[c.q]) return;
      var status = c.status[pick] || "review";
      if (!byStatus[status]) { byStatus[status] = []; order.push(status); }
      byStatus[status].push(c.type);
    });
    return order.map(function (status) {
      var types = byStatus[status], text = adv[status] || adv.review;
      return String(types.length > 1 ? text.many : text.one).replace("{cover}", types.join(" and "));
    });
  }
  function actionSteps(s) {
    var steps = (s.actions || []).slice(), ins = insuranceSteps(s);
    var at = s.insurance && typeof s.insurance.at === "number" ? Math.min(s.insurance.at, steps.length) : steps.length;
    Array.prototype.splice.apply(steps, [at, 0].concat(ins));
    return steps;
  }
  function newAttemptId() {
    var r = "";
    try { var a = new Uint8Array(9); window.crypto.getRandomValues(a); for (var k = 0; k < a.length; k++) r += ("0" + a[k].toString(16)).slice(-2); }
    catch (e) { r = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2); }
    return "fq-" + Date.now().toString(36) + "-" + r.slice(0, 18);
  }
  function finish() {
    run.result = compute();
    run.completedAt = new Date().toISOString();
    run.attemptId = newAttemptId();
    run.sent = false; run.declined = false; run.banner = null; run.slots = ["", "", ""]; run.note = ""; run.detailsSaved = false;
    run.timePref = ""; run.slotCount = 1;
    go("result");
    celebrate();
  }

  /* ---------------- the result ---------------- */
  function ringHtml(score) {
    var circ = 326.56;
    return '<div class="fx-ring"><svg viewBox="0 0 120 120" aria-label="FQ score ' + score + ' out of 100">' +
      '<defs><linearGradient id="fxg1" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#164B5E"></stop><stop offset="100%" stop-color="#F25C2A"></stop></linearGradient></defs>' +
      '<circle cx="60" cy="60" r="52" fill="none" stroke="#EEE8E2" stroke-width="12"></circle>' +
      '<circle cx="60" cy="60" r="52" fill="none" stroke="url(#fxg1)" stroke-width="12" stroke-linecap="round" stroke-dasharray="' + (score / 100 * circ).toFixed(2) + ' ' + circ + '"></circle></svg>' +
      '<div class="mid"><div><div class="num" data-testid="fq-score">' + esc(String(score)) + '</div><div class="cap">FQ SCORE</div></div></div></div>';
  }
  function radarHtml(quads) {
    var n = Math.max(3, quads.length);
    function at(i, r) { var a = (i * (360 / n) - 45) * Math.PI / 180; return [Math.cos(a) * r, Math.sin(a) * r]; }
    function poly(r) { return quads.map(function (q, i) { var p = at(i, r === null ? q.percent / 100 * 80 : r); return p[0].toFixed(2) + "," + p[1].toFixed(2); }).join(" "); }
    return '<svg viewBox="0 0 200 200" width="100%" height="220" style="max-width:300px"><defs><linearGradient id="fxg2" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#164B5E"></stop><stop offset="100%" stop-color="#F25C2A"></stop></linearGradient></defs><g transform="translate(100,100)">' +
      [1, 2, 3, 4].map(function (k) { return '<polygon points="' + poly(k * 20) + '" fill="none" stroke="#EEE8E2" stroke-width="1"></polygon>'; }).join("") +
      quads.map(function (q, i) { var p = at(i, 80); return '<line x1="0" y1="0" x2="' + p[0].toFixed(2) + '" y2="' + p[1].toFixed(2) + '" stroke="#EEE8E2" stroke-width="1"></line>'; }).join("") +
      '<polygon points="' + poly(null) + '" fill="url(#fxg2)" fill-opacity="0.25" stroke="url(#fxg2)" stroke-width="2"></polygon>' +
      quads.map(function (q, i) { var p = at(i, q.percent / 100 * 80); return '<circle cx="' + p[0].toFixed(2) + '" cy="' + p[1].toFixed(2) + '" r="4" fill="#F25C2A" stroke="white" stroke-width="2"></circle>'; }).join("") +
      '</g>' + quads.map(function (q, i) { var p = at(i, 98);
        return '<text x="' + (100 + p[0]).toFixed(2) + '" y="' + (100 + p[1]).toFixed(2) + '" text-anchor="middle" dominant-baseline="middle" font-size="11" font-weight="700" fill="#0A1931">' + esc(q.name.replace(" Index", "")) + '</text>'; }).join("") +
      '</svg>';
  }
  function logoHtml() { return '<img src="../images/logo.png" alt="Freedom LifeX" class="fq-logo">'; }

  // Left panel: ring, category, stage chip. With full=true, the radar too.
  function leftPanelHtml(r, full, scoreShown) {
    var s = stage();
    return '<div class="fx-res-left fx-glass fx-soft"><div style="display:flex;align-items:center;gap:12px">' + logoHtml() +
      '<div style="font-size:11px;padding:4px 10px;border-radius:999px;background:var(--fx-teal);color:#fff;font-weight:600;letter-spacing:.02em">FQ REPORT</div></div>' +
      '<div style="margin-top:24px;display:flex;flex-direction:column;align-items:center;text-align:center">' +
        ringHtml(scoreShown ? r.score : 0).replace('data-testid="fq-score">0<', scoreShown ? 'data-testid="fq-score">' + r.score + '<' : 'data-testid="fq-score">??<') +
        '<h3 class="fx-band" data-testid="fq-band">' + esc(scoreShown ? r.band.category : "Your category") + '</h3>' +
        '<p class="fx-banddesc">' + esc(scoreShown ? r.band.note : "Submit your basic details to see where you stand.") + '</p>' +
        '<div class="fx-chip" style="margin-top:16px">' + stageIcon(s) + ' ' + esc(s.label) + (run.client ? ' • ' + esc(firstName(run.client.name)) : "") + '</div></div>' +
      (full ? '<div style="margin-top:32px"><div class="fx-sechead" style="margin-bottom:12px">YOUR ' + r.sections.length + '-AXIS RADAR</div>' +
        '<div style="background:#fff;border:1px solid rgba(0,0,0,.05);border-radius:20px;padding:16px;display:flex;justify-content:center">' + radarHtml(r.sections) + '</div></div>' : "") +
      '</div>';
  }
  // Right side of the full report: index cards, analysis, action steps.
  function fullRightHtml(r) {
    var s = stage(), steps = actionSteps(s);
    return '<div style="display:flex;flex-direction:column;gap:24px" data-testid="fq-full-result">' +
      '<div class="fx-quads">' + r.sections.map(function (q) {
        var tag = q.percent >= 75 ? ["s", "Strong"] : q.percent >= 50 ? ["a", "Average"] : ["w", "Needs Work"];
        return '<div class="fx-quad"><div class="row"><div class="nm">' + esc(q.name) + '</div><div class="tag ' + tag[0] + '">' + tag[1] + '</div></div>' +
          '<div style="margin-top:8px;display:flex;align-items:flex-end;gap:8px"><div class="big">' + q.percent + '%</div><div class="of">' + q.score + '/' + q.max + '</div></div>' +
          '<div class="bar"><i class="fxg" style="width:' + q.percent + '%"></i></div><div class="say">' + esc(sectionNote(q)) + '</div></div>';
      }).join("") + '</div>' +
      '<div class="fx-anal"><div class="kick">PERSONALIZED ANALYSIS FOR ' + esc(s.label.toUpperCase()) + '</div>' +
        '<h4 data-testid="fq-lowest">Your lowest is ' + esc(r.lowest.name) + ' — that\'s your freedom bottleneck</h4>' +
        '<p>' + esc(analysisText(r)) + '</p>' +
        (steps.length ? '<div style="margin-top:20px"><div class="fx-sechead">YOUR ' + steps.length + ' IMMEDIATE ACTION STEPS</div><div style="margin-top:12px;display:grid;gap:8px">' +
          steps.map(function (a, i) { return '<div class="fx-step"><div class="n fxg">' + (i + 1) + '</div><div class="t">' + esc(a) + '</div></div>'; }).join("") + '</div></div>' : "") +
      '</div>' +
      (run.sent
        ? '<div class="fx-cta fxg"><div class="in"><h4>Your Freedom Blueprint is waiting</h4>' + bannerHtml() +
          '<div class="sub">Our team has your full report and will reach out for your personalised 1:1 blueprint with exact numbers, not generic advice.</div>' +
          '<div style="margin-top:16px;display:flex;align-items:center;gap:8px;font-size:11px;color:rgba(0,0,0,.5);justify-content:center"><span class="fx-dot"></span> ' + TRUST + '</div></div></div>'
        : meetHtml(true)) +
      '</div>';
  }

  function detailsFormHtml() {
    return '<div class="fx-lead fx-glass fx-soft" style="max-width:none">' +
      '<div style="font-size:12px;font-weight:600;letter-spacing:.12em;color:var(--fx-or)">ONE LAST STEP</div>' +
      '<h2 style="font-size:24px;font-weight:700;line-height:1.2;margin:4px 0 0">Unlock your FQ score</h2>' +
      '<p style="color:rgba(0,0,0,.6);margin:8px 0 0;font-size:14px">Share your basic details to see your score.</p>' +
      '<form class="fx-form" id="fqDetailsForm" style="margin-top:20px" novalidate data-testid="fq-details-form">' +
        '<div class="wide"><label for="fqName">Full Name *</label><input class="fx-in" id="fqName" maxlength="80" placeholder="e.g. Aarav Mehta" data-testid="fq-name-input"></div>' +
        '<div><label for="fqPhone">Mobile (+91) *</label><input class="fx-in" id="fqPhone" type="tel" maxlength="16" placeholder="98765 43210" data-testid="fq-phone-input"></div>' +
        '<div><label for="fqEmail">Email ID</label><input class="fx-in" id="fqEmail" type="email" maxlength="120" placeholder="aarav@email.com" data-testid="fq-email-input"></div>' +
        (run.err ? '<div class="wide"><div class="fx-note warn" style="margin:0;font-size:12.5px" data-testid="fq-form-error">' + run.err + '</div></div>' : "") +
        '<div class="wide" style="padding-top:4px"><button type="submit" class="fx-btn grad" style="width:100%" data-testid="fq-unlock-btn">🔓 Unlock My FQ Score</button></div>' +
      '</form></div>';
  }
  function bannerHtml() {
    if (!run.banner) return "";
    return '<div class="fq-banner ' + run.banner.cls + '" data-testid="fq-save-msg">' + run.banner.html + '</div>';
  }
  function footHtml() {
    return '<div class="fx-foot"><button class="fx-btn ghost" data-act="retake" data-testid="fq-retake-btn">Retake Assessment</button>' +
      '<button class="fx-btn ghost" data-act="home">Back to Start</button></div>';
  }

  function resultScreenHtml() {
    var r = run.result;
    if (!run.client) {
      // Their own result sits blurred behind the congratulations until they give their details.
      return '<div class="fx-res"><div class="fx-res-grid">' +
        '<div class="fq-lock is-locked"><div class="fq-lock-body" aria-hidden="true">' + leftPanelHtml(r, false, true) + '</div>' +
        '<div class="fq-lock-badge" data-testid="fq-lock-note">🎉 Congratulations, you have completed the FQ test!</div></div>' +
        detailsFormHtml() + '</div>' + footHtml() + '</div>';
    }
    // Details given: the full report at once, with the "When suits you?" card in it.
    return '<div class="fx-res"><div class="fx-res-grid">' + leftPanelHtml(r, true, true) + fullRightHtml(r) + '</div>' + footHtml() + '</div>';
  }
  function detailsSubmit() {
    var name = document.getElementById("fqName").value.trim();
    var phone = document.getElementById("fqPhone").value.trim();
    var email = document.getElementById("fqEmail").value.trim();
    var digits = phone.replace(/\D/g, "").slice(-10);
    var errs = [];
    if (name.length < 2) errs.push("Please enter your full name.");
    if (!/^[6-9]\d{9}$/.test(digits)) errs.push("Please enter a valid 10-digit mobile number.");
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.push("Please enter a valid email.");
    run.err = errs.map(esc).join("<br>");
    if (errs.length) {
      render();
      document.getElementById("fqName").value = name; document.getElementById("fqPhone").value = phone; document.getElementById("fqEmail").value = email;
      return;
    }
    run.client = { name: name, phone: digits, email: email || null };
    run.detailsSaved = false;
    lastScreen = "";
    render();
    saveDetails();   // the lead goes to BOSS now; the call time can follow
  }

  /* ---------------- connect to team: "Select Preferred Time" (1-3) or "Any Time" ---------------- */
  function slotWhen(v) {
    var d = new Date(v);
    return isNaN(d.getTime()) ? "" : d.toLocaleString("en-IN", { weekday: "short", day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
  }
  function slotSummaryHtml() {
    var picked = run.slots.slice(0, run.slotCount).filter(Boolean);
    if (!picked.length) return '<div class="fq-slot-sum empty">No time selected yet.</div>';
    return '<div class="fq-slot-sum"><div class="t">Your selected time' + (picked.length > 1 ? "s" : "") + '</div><ul>' +
      picked.map(function (v) { return '<li>🗓 ' + esc(slotWhen(v) || v) + '</li>'; }).join("") + '</ul></div>';
  }
  function meetHtml(inline) {
    var min = new Date(Date.now() + 3600000 - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    var pref = run.timePref;
    function choice(key, icon, title, sub) {
      var on = pref === key;
      return '<button type="button" class="fq-choice' + (on ? " on" : "") + '" role="radio" aria-checked="' + on + '" data-act="pref-' + key + '" data-testid="fq-pref-' + key + '">' +
        '<span class="rad">' + (on ? "<i></i>" : "") + '</span><span class="ic">' + icon + '</span>' +
        '<span class="tx"><b>' + title + '</b><small>' + sub + '</small></span></button>';
    }
    var slotsHtml = "";
    if (pref === "preferred") {
      for (var i = 0; i < run.slotCount; i++) {
        slotsHtml += '<div class="wide fq-slot-row"><label for="fqSlot' + (i + 1) + '">Preferred time ' + (i + 1) + (i === 0 ? " *" : ' <span style="font-weight:400;opacity:.65">(optional)</span>') + '</label>' +
          '<div class="fq-slot-in"><input class="fx-in" type="datetime-local" id="fqSlot' + (i + 1) + '" min="' + min + '" value="' + esc(run.slots[i]) + '" data-testid="fq-slot-' + (i + 1) + '">' +
          (i > 0 ? '<button type="button" class="fq-slot-x" data-act="remove-slot" data-i="' + i + '" aria-label="Remove preferred time ' + (i + 1) + '">✕</button>' : "") + '</div></div>';
      }
      if (run.slotCount < 3) slotsHtml += '<div class="wide"><button type="button" class="fx-btn ghost fq-add-slot" data-act="add-slot" data-testid="fq-add-slot">＋ Add another preferred time</button>' +
        '<span class="fq-slot-hint">Up to 3 times in total</span></div>';
      slotsHtml += '<div class="wide" id="fqSlotSummary">' + slotSummaryHtml() + '</div>';
    }
    return '<div class="fx-lead fx-glass fx-soft' + (inline ? " fq-meet-inline" : "") + '" id="fqMeet" data-testid="fq-slots-form">' +
      '<div style="display:flex;gap:16px;align-items:flex-start;justify-content:space-between"><div>' +
        '<div style="font-size:12px;font-weight:600;letter-spacing:.12em;color:var(--fx-or)">' + (inline ? "YOUR FREEDOM BLUEPRINT IS WAITING" : "CONNECT TO TEAM") + '</div>' +
        '<h2 style="font-size:28px;font-weight:700;line-height:1.15;margin:4px 0 0">When suits you?</h2>' +
        '<p style="color:rgba(0,0,0,.6);margin:8px 0 0;font-size:15px">' + (inline
          ? "Talk to our team about your FQ result and a personalised 1:1 blueprint. Choose a time for us to call you, or let us call you at any time."
          : "Choose a time for our team to call you, or let us call you at any time.") + '</p>' +
      '</div><div class="fxg" style="width:56px;height:56px;border-radius:16px;display:grid;place-items:center;color:#fff;font-size:20px;flex-shrink:0">🗓</div></div>' +
      '<form class="fx-form" id="fqSlots" style="margin-top:20px" novalidate>' +
        '<div class="wide fq-choices" role="radiogroup" aria-label="When should we call you?">' +
          choice("preferred", "🗓", "Select Preferred Time", "Pick up to 3 times that suit you") +
          choice("any", "⏰", "Any Time", "Our team will call you at a convenient time") + '</div>' +
        slotsHtml +
        (pref ? '<div class="wide"><label for="fqNote">Anything you would like to cover (optional)</label><textarea class="fx-in" id="fqNote" maxlength="500" style="min-height:84px" data-testid="fq-note">' + esc(run.note) + '</textarea></div>' : "") +
        (run.err ? '<div class="wide"><div class="fx-note warn" style="margin:0;font-size:12.5px" data-testid="fq-form-error">' + run.err + '</div></div>' : "") +
        (run.banner ? '<div class="wide">' + bannerHtml() + '</div>' : "") +
        '<div class="wide" style="padding-top:8px">' +
          (pref ? '<button type="submit" class="fx-btn grad" style="width:100%" id="fqSlotsSend" data-testid="fq-slots-send">' +
            (pref === "any" ? "Submit — call me any time →" : "Submit my preferred time" + (run.slotCount > 1 ? "s" : "") + " →") + '</button>' : "") +
          (inline ? "" : '<div style="text-align:center;margin-top:8px"><button type="button" class="fx-btn ghost" data-act="to-result">← Back to my result</button></div>') + '</div>' +
      '</form></div>';
  }
  function readMeet() {
    run.slots = [1, 2, 3].map(function (n, k) { var el = document.getElementById("fqSlot" + n); return el ? el.value.trim() : (run.slots[k] || ""); });
    var note = document.getElementById("fqNote");
    if (note) run.note = note.value.trim();
  }
  function slotErrors(slots) {
    var seen = {}, errs = [];
    slots.forEach(function (v) {
      if (seen[v]) errs.push("Two of those are the same time. Please give different ones.");
      seen[v] = 1;
      if (isNaN(new Date(v).getTime())) errs.push("Please set both the date and the time, or leave the box empty.");
      else if (new Date(v).getTime() <= Date.now()) errs.push("One of those times has already passed. Please pick times still to come.");
    });
    return errs.filter(function (e, k) { return errs.indexOf(e) === k; });
  }

  // step "details": name/mobile given, result shown, no call time yet.
  // step "call": "When suits you?" filled in (consent to be called + times).
  function payload(slots, step) {
    var r = run.result, s = stage(), call = step !== "details";
    return {
      step: call ? "call" : "details",
      name: run.client.name, mobile: run.client.phone, email: run.client.email || "",
      city: run.profile.city, referralCode: run.profile.referralCode || "", occupation: run.profile.occupation,
      consent: call, slots: call ? slots : [], note: call ? run.note : "",
      timePreference: call ? (run.timePref === "any" ? "any" : "preferred") : "",
      fq: {
        score: r.score, points: r.raw, max: r.max, band: r.band.category, stage: s.key, stageLabel: s.label,
        sections: r.sections.map(function (q) { return { name: q.name, score: q.score, max: q.max }; }),
        pillars: r.sections.reduce(function (o, q) { o[q.name] = q.percent; return o; }, {}),
        completedAt: run.completedAt, attemptId: run.attemptId,
        answers: questions().map(function (q, i) {
          var idx = run.picks[i];
          return { pillar: q.section, question: q.q, option: "ABCDEF"[idx], answer: q.a[idx], points: points(idx) };
        })
      }
    };
  }
  function whatsappBanner(slots) {
    var p = payload(slots);
    var text = "Hi Freedom LifeX, I just took the FQ test and would like to connect with your team.\nName: " + p.name + "\nMobile: " + p.mobile +
      (p.email ? "\nEmail: " + p.email : "") + "\nCity: " + p.city + (p.referralCode ? "\nReferral code: " + p.referralCode : "") + "\nOccupation: " + p.occupation +
      "\nLife stage: " + p.fq.stageLabel + "\nFQ Score: " + p.fq.score + "/100 (" + p.fq.band + ")" +
      (slots.length ? "\nPreferred times: " + slots.map(slotWhen).join(", ") : "\nCall time: Any Time") +
      (p.note ? "\nNote: " + p.note : "");
    run.banner = { cls: "err", html: "We could not reach our team just now. Please tap below to send your request on WhatsApp.<br>" +
      '<a class="fx-btn ghost" target="_blank" rel="noopener" data-testid="fq-whatsapp-btn" href="https://wa.me/' + WHATSAPP + "?text=" + encodeURIComponent(text) + '">Send on WhatsApp</a>' };
  }
  // POST to BOSS. A dropped connection, a busy server or the per-minute limit
  // is retried before giving up; BOSS knows the test by its attemptId, so a
  // retry that did arrive the first time never makes a second lead.
  function postLead(data) {
    var body = JSON.stringify(data), waits = [0, 2500, 6000, 12000];
    function attempt(n) {
      return fetch(LMS_URL + "/api/public/website-lead", { method: "POST", headers: { "Content-Type": "application/json" }, body: body })
        .then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { return { ok: res.ok, d: d, status: res.status }; }); },
              function () { return { ok: false, d: {}, status: 0 }; })
        .then(function (x) {
          var retry = !(x.ok && x.d && x.d.ok) && (x.status === 0 || x.status === 429 || x.status >= 500) && n + 1 < waits.length;
          if (!retry) return x;
          return new Promise(function (r) { setTimeout(r, waits[n + 1]); }).then(function () { return attempt(n + 1); });
        });
    }
    return attempt(0);
  }
  // The lead itself, in the background, as soon as the details are given.
  var savingDetails = false;
  function saveDetails() {
    if (!LMS_URL || run.detailsSaved || savingDetails || !run.client || !run.result) return;
    savingDetails = true;
    postLead(payload([], "details")).then(function (x) {
      savingDetails = false;
      if (x.ok && x.d && x.d.ok) { run.detailsSaved = true; saveRun(); }
    }, function () { savingDetails = false; });
  }
  function send(slots) {
    if (run.sent) return;
    run.err = ""; run.banner = { cls: "ok", html: "Sending your details to our team…" };
    render();
    if (!LMS_URL) { whatsappBanner(slots); render(); return; }
    postLead(payload(slots, "call"))
      .then(function (x) {
        if (x.ok && x.d && x.d.ok) {
          run.sent = true;
          run.banner = { cls: "ok", html: esc(x.d.message || "Thank you! Our team will get in touch with you shortly.") +
            (slots.length ? " We will confirm one of the times you gave." : " We will call you at a convenient time.") };
          run.screen = "result";
        } else if (x.status === 400 && x.d && x.d.message) {
          run.banner = null; run.err = esc(x.d.message);
        } else {
          whatsappBanner(slots);
        }
        render();
      })
      .catch(function () { whatsappBanner(slots); render(); });
  }

  /* ---------------- events ---------------- */
  main.addEventListener("click", function (e) {
    var b = e.target.closest("[data-act]");
    if (!b || b.disabled) return;
    var act = b.getAttribute("data-act");
    if (act === "start") { run.err = ""; go("lead"); }
    else if (act === "pick") { run.stage = b.getAttribute("data-stage"); run.err = ""; go("lead"); }
    else if (act === "to-lead") { go("lead"); }
    else if (act === "begin") { run.i = 0; run.picks = {}; go("quiz"); }
    else if (act === "to-reveal") { go("reveal"); }
    else if (act === "answer") { answer(Number(b.getAttribute("data-i"))); }
    else if (act === "prev") { if (run.i > 0) { run.i--; render(); } }
    else if (act === "continue") { run.mo = null; run.i++; go("quiz"); }
    else if (act === "yes") { run.err = ""; run.banner = null; go("meet"); }
    else if (act === "no") { run.declined = true; run.banner = { cls: "ok", html: "No problem! Thank you for taking the FQ test. You can reach us any time if you would like to talk." }; render(); }
    else if (act === "pref-preferred" || act === "pref-any") { readMeet(); run.timePref = act.slice(5); run.err = ""; run.banner = null; render(); }
    else if (act === "add-slot") { readMeet(); if (run.slotCount < 3) run.slotCount++; render(); var nx = document.getElementById("fqSlot" + run.slotCount); if (nx) nx.focus(); }
    else if (act === "remove-slot") { readMeet(); var k = Number(b.getAttribute("data-i")); run.slots.splice(k, 1); run.slots.push(""); run.slotCount = Math.max(1, run.slotCount - 1); render(); }
    else if (act === "play-video") { if (videoOk) { videoPlaying = true; render(); } }
    else if (act === "sound") { toggleSound(); if (soundOn()) popSound(); }
    else if (act === "to-result") { run.err = ""; run.banner = null; go("result"); }
    else if (act === "retake") { run.i = 0; run.picks = {}; run.banner = null; run.err = ""; go("quiz"); }
    else if (act === "home") { run.i = 0; run.picks = {}; run.result = null; run.banner = null; run.err = ""; run.client = null; run.sent = false; clearSaved(); go("landing"); }
  });
  // The list of chosen times updates as they pick, without redrawing the form.
  main.addEventListener("input", function (e) {
    if (!/^fqSlot\d$/.test(e.target.id || "")) return;
    readMeet();
    var box = document.getElementById("fqSlotSummary");
    if (box) box.innerHTML = slotSummaryHtml();
    saveRun();
  });
  main.addEventListener("submit", function (e) {
    e.preventDefault();
    if (e.target.id === "fqLeadForm") leadSubmit();
    else if (e.target.id === "fqDetailsForm") detailsSubmit();
    else if (e.target.id === "fqSlots") {
      readMeet();
      if (run.timePref === "any") { run.err = ""; send([]); return; }
      var slots = run.slots.slice(0, run.slotCount).filter(Boolean);
      var errs = slots.length ? slotErrors(slots) : ["Please select at least one preferred time, or choose Any Time."];
      run.err = errs.map(esc).join("<br>");
      if (errs.length) { run.banner = null; render(); return; }
      send(slots);
    }
  });

  restoreRun();
  // A partner's own link (fq-test.html?ref=FLX-P-0001) fills the referral code in.
  (function () {
    var m = /[?&](?:ref|referral|code)=([^&#]*)/i.exec(location.search);
    var code = m ? decodeURIComponent(m[1].replace(/\+/g, " ")).replace(/\s+/g, "").toUpperCase().slice(0, 40) : "";
    if (code && !run.profile.referralCode) run.profile.referralCode = code;
  })();
  saveDetails();   // a refresh before the lead reached BOSS tries again
  var toVideo = location.hash === "#why-fq-test";
  if (toVideo) run.screen = "landing";
  render();
  function toVideoCard() {
    var v = document.getElementById("why-fq-test");
    if (v) v.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (toVideo) setTimeout(toVideoCard, 200);
  // "Why Take the FQ Test?" in the menu of this same page only changes the hash.
  window.addEventListener("hashchange", function () {
    if (location.hash !== "#why-fq-test") return;
    if (run.screen !== "landing") { run.screen = "landing"; render(); }
    setTimeout(toVideoCard, 60);
  });
})();

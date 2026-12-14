/* Hanzi Quiz — Chinese New Year widgets: speak buttons, countdown, zodiac calculator, mini quiz.
   No dependencies. Each widget only runs if its container exists on the page. */
(function () {
  'use strict';

  /* ---------- speech ---------- */
  var voice = null;
  function loadVoice() {
    if (!('speechSynthesis' in window)) return;
    var vs = speechSynthesis.getVoices() || [];
    voice = vs.filter(function (v) { return /zh[-_]CN|cmn/i.test(v.lang); })[0] ||
            vs.filter(function (v) { return /^zh/i.test(v.lang); })[0] || null;
  }
  if ('speechSynthesis' in window) { loadVoice(); speechSynthesis.addEventListener('voiceschanged', loadVoice); }
  function say(text, btn) {
    if (!('speechSynthesis' in window)) { if (btn) btn.textContent = 'no audio'; return; }
    if (!voice) loadVoice();
    var u = new SpeechSynthesisUtterance(text);
    if (voice) u.voice = voice;
    u.lang = (voice && voice.lang) || 'zh-CN';
    u.rate = 0.8;
    speechSynthesis.cancel();
    speechSynthesis.speak(u);
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-say]');
    if (b) { e.preventDefault(); say(b.getAttribute('data-say'), b); }
  });

  /* ---------- countdown ---------- */
  var cd = document.querySelector('[data-countdown]');
  if (cd) {
    var target = new Date(cd.getAttribute('data-countdown')).getTime();
    var done = cd.getAttribute('data-done') || 'Happy New Year!';
    var cells = cd.querySelectorAll('b');
    var tick = function () {
      var ms = target - Date.now();
      if (ms <= 0) { cd.innerHTML = '<p class="cd-done">' + done + '</p>'; return; }
      var s = Math.floor(ms / 1000);
      var v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60];
      for (var i = 0; i < cells.length; i++) cells[i].textContent = (i ? ('0' + v[i]).slice(-2) : v[i]);
      setTimeout(tick, 1000);
    };
    tick();
  }

  /* ---------- zodiac calculator ---------- */
  var zf = document.getElementById('zform');
  if (zf) {
    var DATES = JSON.parse(document.getElementById('cnyDates').textContent);
    var A = JSON.parse(document.getElementById('animals').textContent);
    var STEMS = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
    var STEM_PY = ['jiǎ', 'yǐ', 'bǐng', 'dīng', 'wù', 'jǐ', 'gēng', 'xīn', 'rén', 'guǐ'];
    var BR = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
    var BR_PY = ['zǐ', 'chǒu', 'yín', 'mǎo', 'chén', 'sì', 'wǔ', 'wèi', 'shēn', 'yǒu', 'xū', 'hài'];
    var EL = [['Wood', '木', 'mù'], ['Fire', '火', 'huǒ'], ['Earth', '土', 'tǔ'], ['Metal', '金', 'jīn'], ['Water', '水', 'shuǐ']];
    var MON = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    var out = document.getElementById('zresult');
    var fmt = function (y, mmdd) { return Number(mmdd.slice(2)) + ' ' + MON[Number(mmdd.slice(0, 2)) - 1] + ' ' + y; };
    var mod = function (n, m) { return ((n % m) + m) % m; };
    var dayBefore = function (y, mmdd) {
      var d = new Date(Date.UTC(y, Number(mmdd.slice(0, 2)) - 1, Number(mmdd.slice(2)) - 1));
      return d.getUTCDate() + ' ' + MON[d.getUTCMonth()] + ' ' + d.getUTCFullYear();
    };

    var run = function (val) {
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(val || '');
      if (!m) { out.innerHTML = '<p class="z-err">Enter a full date of birth.</p>'; return; }
      var y = +m[1], mmdd = m[2] + m[3];
      if (!DATES[y]) { out.innerHTML = '<p class="z-err">This calculator covers 1900–2049.</p>'; return; }
      var ly = mmdd >= DATES[y] ? y : y - 1;
      if (!DATES[ly] || !DATES[ly + 1]) { out.innerHTML = '<p class="z-err">This calculator covers 1900–2049.</p>'; return; }
      var ai = mod(ly - 4, 12), si = mod(ly - 4, 10), a = A[ai], el = EL[Math.floor(si / 2)];
      var yang = si % 2 === 0;
      var early = ly !== y;
      var html = '<div class="z-card">' +
        '<button class="z-glyph hz" data-say="' + a.hz + '" aria-label="Hear ' + a.en + ' in Chinese">' + a.hz + '</button>' +
        '<div class="z-main"><span class="z-k">Your Chinese zodiac sign</span>' +
        '<h3>' + el[0] + ' ' + a.en + '</h3>' +
        '<p class="z-py"><span class="hz">' + el[1] + a.hz + '</span> ' + el[2] + ' ' + a.py + ' · ' + (yang ? 'Yang 阳' : 'Yin 阴') +
        ' · <span class="hz">' + STEMS[si] + BR[ai] + '</span>年 ' + STEM_PY[si] + BR_PY[ai] + ' nián</p>' +
        '<p>The ' + el[0] + ' ' + a.en + ' year ran from <b>' + fmt(ly, DATES[ly]) + '</b> to <b>' + dayBefore(ly + 1, DATES[ly + 1]) + '</b>.</p>' +
        (early ? '<p class="z-note">You were born before Chinese New Year ' + y + ' (' + fmt(y, DATES[y]) + '), so you belong to the previous year\'s animal — not the ' + A[mod(y - 4, 12)].en + '.</p>' : '') +
        '<p class="z-trait">' + a.trait + '</p>' +
        '<p class="z-more">Same sign: ' + a.years + ' · <a href="#' + a.slug + '">Read about the ' + a.en + ' ↓</a></p>' +
        '</div></div>';
      out.innerHTML = html;
      try { history.replaceState(null, '', '#born=' + val); } catch (e) {}
    };
    zf.addEventListener('submit', function (e) { e.preventDefault(); run(zf.elements.dob.value); });
    var hm = /born=(\d{4}-\d{2}-\d{2})/.exec(location.hash);
    if (hm) { zf.elements.dob.value = hm[1]; run(hm[1]); }
  }

  /* ---------- mini quiz ---------- */
  var qz = document.getElementById('cnyQuiz');
  if (qz) {
    var POOL = JSON.parse(document.getElementById('quizData').textContent);
    var KEY = 'hq_cny_best_' + (qz.getAttribute('data-key') || 'quiz');
    var ROUNDS = Math.min(10, POOL.length);
    var shuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    var state;

    var start = function () {
      state = { items: shuffle(POOL).slice(0, ROUNDS), i: 0, score: 0, miss: [] };
      show();
    };
    var show = function () {
      var it = state.items[state.i];
      var opts = shuffle([it].concat(shuffle(POOL.filter(function (p) { return p.en !== it.en; })).slice(0, 3)));
      qz.innerHTML =
        '<div class="q-head"><span>Question ' + (state.i + 1) + ' / ' + ROUNDS + '</span><span>Score ' + state.score + '</span></div>' +
        '<div class="q-prompt"><span class="hz">' + esc(it.hz) + '</span><button class="speak" data-say="' + esc(it.hz) + '">▶ listen</button>' +
        '<em>' + esc(it.py) + '</em></div>' +
        '<p class="q-ask">What does it mean?</p>' +
        '<div class="q-opts">' + opts.map(function (o) { return '<button class="q-opt" data-ok="' + (o === it ? 1 : 0) + '">' + esc(o.en) + '</button>'; }).join('') + '</div>';
      say(it.hz);
    };
    qz.addEventListener('click', function (e) {
      var b = e.target.closest('.q-opt');
      if (b && !qz.querySelector('.q-opt[disabled]')) {
        var ok = b.getAttribute('data-ok') === '1';
        Array.prototype.forEach.call(qz.querySelectorAll('.q-opt'), function (x) {
          x.disabled = true;
          if (x.getAttribute('data-ok') === '1') x.classList.add('ok');
        });
        if (ok) state.score++; else { b.classList.add('bad'); state.miss.push(state.items[state.i]); }
        setTimeout(function () { state.i++; state.i < ROUNDS ? show() : end(); }, ok ? 650 : 1400);
      }
      if (e.target.closest('.q-again')) start();
    });
    var end = function () {
      var best = Math.max(state.score, +(localStorage.getItem(KEY) || 0));
      try { localStorage.setItem(KEY, best); } catch (e) {}
      qz.innerHTML =
        '<div class="q-end"><b>' + state.score + ' / ' + ROUNDS + '</b><span>Best on this device: ' + best + ' / ' + ROUNDS + '</span></div>' +
        (state.miss.length ? '<p class="q-ask">Review the ones you missed:</p><ul class="q-miss">' + state.miss.map(function (m) {
          return '<li><span class="hz">' + esc(m.hz) + '</span> <em>' + esc(m.py) + '</em> — ' + esc(m.en) + ' <button class="speak" data-say="' + esc(m.hz) + '">▶</button></li>';
        }).join('') + '</ul>' : '<p class="q-ask">Perfect round. 太棒了！(tài bàng le — awesome!)</p>') +
        '<button class="btn-sm q-again">↻ Play again</button>';
    };
    qz.innerHTML = '<div class="q-start"><p>' + ROUNDS + ' questions, four choices each, audio on every word.</p><button class="btn-sm q-go">▶ Start the quiz</button></div>';
    qz.querySelector('.q-go').addEventListener('click', start);
  }
})();

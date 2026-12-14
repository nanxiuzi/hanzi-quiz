/* Hanzi Quiz — Chinese text → pinyin converter (client-side). Needs assets/pinyin-data.js */
(function () {
  'use strict';
  var box = document.getElementById('pyin');
  if (!box || !window.HQ_PINYIN) return;
  var C = window.HQ_PINYIN.c, W = window.HQ_PINYIN.w, MAXW = 6;
  var out = document.getElementById('pyout'), stat = document.getElementById('pystat');
  var opts = { style: 'marks', view: 'ruby' };

  var MARK = { 'ā': 'a1', 'á': 'a2', 'ǎ': 'a3', 'à': 'a4', 'ē': 'e1', 'é': 'e2', 'ě': 'e3', 'è': 'e4', 'ī': 'i1', 'í': 'i2', 'ǐ': 'i3', 'ì': 'i4',
    'ō': 'o1', 'ó': 'o2', 'ǒ': 'o3', 'ò': 'o4', 'ū': 'u1', 'ú': 'u2', 'ǔ': 'u3', 'ù': 'u4', 'ǖ': 'ü1', 'ǘ': 'ü2', 'ǚ': 'ü3', 'ǜ': 'ü4', 'ń': 'n2', 'ň': 'n3', 'ǹ': 'n4', 'ḿ': 'm2' };
  function style(s) {
    if (opts.style === 'marks') return s;
    var tone = '';
    var base = s.replace(/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜńňǹḿ]/g, function (m) { var t = MARK[m]; tone = t.slice(-1); return t.slice(0, -1); });
    return opts.style === 'numbers' ? base + tone : base;
  }
  var isHan = function (c) { return c >= '\u4e00' && c <= '\u9fff'; };
  var esc = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); };

  /* tokens: {t:'han', ch, py} or {t:'other', s} */
  function convert(text) {
    var toks = [], i = 0, n = text.length;
    while (i < n) {
      var ch = text[i];
      if (!isHan(ch)) { var j = i; while (j < n && !isHan(text[j])) j++; toks.push({ t: 'o', s: text.slice(i, j) }); i = j; continue; }
      var done = false;
      for (var L = Math.min(MAXW, n - i); L >= 2 && !done; L--) {
        var w = text.substr(i, L);
        if (W[w]) {
          var ps = W[w].split(' ');
          for (var k = 0; k < L; k++) toks.push({ t: 'h', ch: w[k], py: ps[k] });
          i += L; done = true;
        }
      }
      if (!done) { toks.push({ t: 'h', ch: ch, py: C[ch] || '' }); i++; }
    }
    return toks;
  }

  function render() {
    var text = document.getElementById('pytext').value.slice(0, 3000);
    if (!text.trim()) { out.innerHTML = '<p class="z-more">Type or paste Chinese above, or press “Try an example”.</p>'; stat.textContent = ''; return; }
    var toks = convert(text), html = '', plain = '', han = 0, unknown = 0;
    if (opts.view === 'ruby') {
      toks.forEach(function (t) {
        if (t.t === 'o') html += esc(t.s).replace(/\n/g, '<br>');
        else { han++; if (!t.py) unknown++; html += '<ruby>' + t.ch + '<rt>' + esc(style(t.py)) + '</rt></ruby>'; }
      });
      out.innerHTML = '<div class="py-ruby hz">' + html + '</div>';
    }
    toks.forEach(function (t) {
      if (t.t === 'o') plain += t.s;
      else {
        if (opts.view !== 'ruby') { han++; if (!t.py) unknown++; }
        plain += (plain && !/[\s\n（(“"‘'「『]$/.test(plain) ? ' ' : '') + style(t.py || t.ch);
      }
    });
    plain = plain.replace(/ +([，。！？、；：,.!?;:）)”"’'」』])/g, '$1').replace(/([，。！？、；：])(?=[^\s\n])/g, '$1 ');
    if (opts.view !== 'ruby') out.innerHTML = '<div class="py-line">' + esc(plain).replace(/\n/g, '<br>') + '</div>';
    out.setAttribute('data-plain', plain);
    stat.textContent = han + ' characters' + (unknown ? ' · ' + unknown + ' without a reading' : '') + (document.getElementById('pytext').value.length > 3000 ? ' · input cut at 3,000 characters' : '');
  }

  box.addEventListener('input', render);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-opt]');
    if (b) {
      var k = b.getAttribute('data-opt'), v = b.getAttribute('data-val');
      opts[k] = v;
      Array.prototype.forEach.call(box.querySelectorAll('[data-opt="' + k + '"]'), function (x) { x.classList.toggle('on', x === b); });
      render(); return;
    }
    var a = e.target.closest('[data-act]');
    if (!a) return;
    var act = a.getAttribute('data-act'), ta = document.getElementById('pytext');
    if (act === 'sample') { ta.value = '你好！我叫小明，我在银行工作。\n今天天气很好，我们一起去长城吧。'; render(); }
    if (act === 'clear') { ta.value = ''; render(); ta.focus(); }
    if (act === 'copy') {
      var t = out.getAttribute('data-plain') || '';
      var done = function () { a.textContent = 'Copied ✓'; setTimeout(function () { a.textContent = 'Copy pinyin'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(t).then(done); else { ta.select(); document.execCommand('copy'); done(); }
    }
    if (act === 'speak') {
      var s = ta.value.slice(0, 500);
      if (!s.trim()) return;
      if (!window.speechSynthesis) { a.textContent = 'No audio'; return; }
      var vs = speechSynthesis.getVoices() || [], v = vs.filter(function (x) { return /zh/i.test(x.lang); })[0];
      var u = new SpeechSynthesisUtterance(s); if (v) u.voice = v; u.lang = (v && v.lang) || 'zh-CN'; u.rate = 0.85;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    }
  });
  render();
})();

/* Hanzi Arcade — AdSense loader.
   Nothing is fetched and no cookie is set until window.HANZI_ADS.client is filled in.
   When it is empty the placeholder slots collapse, so the site ships ad-free. */
(function () {
  var cfg = window.HANZI_ADS || {};
  var slots = Array.prototype.slice.call(document.querySelectorAll('.ad-slot'));
  var client = String(cfg.client || '').trim();
  var map = cfg.slots || {};

  if (!client) {
    slots.forEach(function (el) { el.classList.add('is-empty'); });
    return;
  }

  var s = document.createElement('script');
  s.async = true;
  s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
  document.head.appendChild(s);

  slots.forEach(function (el) {
    var slot = String(map[el.getAttribute('data-ad')] || '').trim();
    if (!slot) { el.classList.add('is-empty'); return; }

    var label = document.createElement('span');
    label.className = 'ad-label';
    label.textContent = 'Advertisement';
    el.appendChild(label);

    var ins = document.createElement('ins');
    ins.className = 'adsbygoogle';
    ins.style.display = 'block';
    ins.setAttribute('data-ad-client', client);
    ins.setAttribute('data-ad-slot', slot);
    ins.setAttribute('data-ad-format', 'auto');
    ins.setAttribute('data-full-width-responsive', 'true');
    el.appendChild(ins);

    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
  });
})();

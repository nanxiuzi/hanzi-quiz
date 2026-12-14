/* Hanzi Quiz — AdSense loader.
   The publisher ID is filled in, so the AdSense script loads on every page once the
   site is approved. Ad units stay collapsed until their slot IDs are supplied. */
(function () {
  var cfg = window.HANZI_ADS || {};
  var slots = Array.prototype.slice.call(document.querySelectorAll('.ad-slot'));
  var DEFAULT_CLIENT = 'ca-pub-8441283338296179';
  var client = String(cfg.client || DEFAULT_CLIENT).trim();
  var map = cfg.slots || {};

  if (!client) {
    slots.forEach(function (el) { el.classList.add('is-empty'); });
    return;
  }

  /* Pages now ship the AdSense loader in <head> (needed for Auto ads + site review).
     Only inject it here if a page is missing it, so it never loads twice. */
  if (!document.querySelector('script[src*="adsbygoogle.js"]')) {
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
    document.head.appendChild(s);
  }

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

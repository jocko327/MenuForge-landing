/* Fires Meta ViewContent when a free-trial button is clicked.
   The page waits until that hit finishes, then follows the link.
   Meta's automatic SubscribedButtonClick survives the navigation;
   ViewContent does not, unless we hold the click. */
(function () {
  if (window.__mfTrialViewBound) return;
  window.__mfTrialViewBound = true;

  var PIXEL_ID = '1564507615096204';

  function installPixel() {
    if (window.fbq) return;
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', window.MF_FB_PIXEL_ID || PIXEL_ID);
  }

  function trackViewContent() {
    installPixel();
    try {
      window.fbq('track', 'ViewContent', {
        content_name: 'Start 7-day free trial',
        content_category: 'trial',
        content_type: 'product',
        content_ids: ['7-day-free-trial']
      });
    } catch (e) {}
  }

  function fallbackHit() {
    var id = window.MF_FB_PIXEL_ID || PIXEL_ID;
    var url = 'https://www.facebook.com/tr/?id=' + encodeURIComponent(id)
      + '&ev=ViewContent&noscript=1'
      + '&dl=' + encodeURIComponent(window.location.href)
      + '&cd[content_name]=' + encodeURIComponent('Start 7-day free trial')
      + '&cd[content_category]=trial'
      + '&cd[content_type]=product'
      + '&cd[content_ids]=' + encodeURIComponent('["7-day-free-trial"]');
    try {
      var code = new URLSearchParams(window.location.search).get('test_event_code');
      if (code) url += '&test_event_code=' + encodeURIComponent(code);
    } catch (e) {}
    try {
      if (navigator.sendBeacon) navigator.sendBeacon(url);
    } catch (e) {}
  }

  document.addEventListener('click', function (event) {
    var target = event.target;
    if (target && target.nodeType === 3) target = target.parentElement;
    var button = target && target.closest ? target.closest('a[data-trial-cta]') : null;
    if (!button || !button.href) return;

    trackViewContent();

    var modified = event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    if (modified || button.target === '_blank') return;

    var href = button.href;
    event.preventDefault();

    var left = false;
    function go() {
      if (left) return;
      left = true;
      window.location.href = href;
    }

    if (window.PerformanceObserver) {
      try {
        var obs = new PerformanceObserver(function (list) {
          var entries = list.getEntries();
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].name.indexOf('ev=ViewContent') !== -1) {
              go();
              return;
            }
          }
        });
        obs.observe({ type: 'resource' });
      } catch (e) {}
    }

    window.setTimeout(function () {
      if (!left) fallbackHit();
      go();
    }, 1500);
  }, true);
})();

/* One CRM funnel hit per browser session, whichever marketing page opened. */
(function () {
  try {
    var key = 'mf-landing-visit';
    if (window.sessionStorage && sessionStorage.getItem(key)) return;
    if (window.sessionStorage) sessionStorage.setItem(key, '1');
    var path = (window.location && window.location.pathname) || '/';
    fetch('https://app.menuforge.ai/api/journey/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      keepalive: true,
      body: JSON.stringify({
        events: [{ step_key: 'landing_page_view', payload: { path: path } }],
      }),
    }).catch(function () {});
  } catch (e) {}
})();

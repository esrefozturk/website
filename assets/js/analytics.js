'use strict';
// Google Analytics, only after the visitor agrees. Before that nothing is loaded from Google. Same code as vampirkoylu.com.
(() => {
  const ID = 'G-6PNVSSWBGL',
    KEY = 'esref:analytics';
  const read = () => {
    try {
      return localStorage.getItem(KEY);
    } catch {
      return null;
    }
  };
  const save = (v) => {
    try {
      localStorage.setItem(KEY, v);
    } catch {}
  };
  const make = (tag, text, style) => {
    const e = document.createElement(tag);
    e.textContent = text;
    e.style.cssText = style;
    return e;
  };
  function start() {
    window['ga-disable-' + ID] = false;
    if (window.gtag) return;
    window.dataLayer = [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    const ads = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
    window.gtag('consent', 'default', { ...ads, analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 180 * 24 * 3600,
    });
    const s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.append(s);
  }
  function stop() {
    window['ga-disable-' + ID] = true;
    for (const c of document.cookie.split('; ')) {
      const name = c.split('=')[0];
      if (!/^_ga/.test(name)) continue;
      for (const domain of ['', `; domain=.${location.hostname}`])
        document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }
  }
  function ask() {
    if (document.getElementById('consent')) return;
    const box = make(
      'div',
      '',
      'position:fixed;left:12px;right:12px;bottom:12px;z-index:2147483647;max-width:520px;margin:auto;padding:14px 16px;border-radius:12px;background:#1a1a2e;color:#fff;font:15px/1.45 system-ui,sans-serif;box-shadow:0 4px 24px #0009',
    );
    box.id = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Visitor statistics');
    const text = make(
      'p',
      'We would like to count visitors with Google Analytics. If you accept, Google sets cookies and sees your device, your approximate location and the pages you view. If you decline, nothing is loaded. You can change your mind with “Cookie settings” at the bottom of the page. ',
      'margin:0 0 10px',
    );
    const more = make('a', 'Details', 'color:#9cc4ff');
    more.href = '/privacy.html';
    text.append(more);
    const row = make('div', '', 'display:flex;gap:10px');
    // Same size and colour: refusing must be as easy as agreeing
    for (const [label, value, act] of [
      ['Decline', 'no', stop],
      ['Accept', 'yes', start],
    ]) {
      const b = make(
        'button',
        label,
        'flex:1;min-height:44px;border:0;border-radius:8px;background:#fff;color:#1a1a2e;font:600 15px system-ui,sans-serif;cursor:pointer',
      );
      b.type = 'button';
      b.onclick = () => {
        save(value);
        act();
        box.remove();
      };
      row.append(b);
    }
    box.append(text, row);
    document.body.append(box);
  }
  const change = make(
    'button',
    'Cookie settings',
    'display:inline;margin:0 0 0 0.4em;padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer',
  );
  change.type = 'button';
  change.onclick = ask;
  document.querySelector('.copyright').append(change);
  const answer = read();
  if (answer === 'yes') start();
  else {
    stop(); // also removes cookies from the time before we asked
    if (answer !== 'no') ask();
  }
})();

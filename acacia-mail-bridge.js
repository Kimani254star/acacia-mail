/* acacia-mail-bridge.js - lets the shared Acacia right bar (acacia-sidebar.js), Support chat (acacia-support.js)
 * and Appearance card (acacia-appearance.js) work inside Acacia Mail. Load it BEFORE those three files.
 * Mail keeps its own login (CURRENT in script.js); this only describes that login to the shared files. */

/* ---- Service worker: this same file is registered as the service worker (no extra JS file needed). ----
 * Same-origin files are fetched network-first and cached, so a new version always wins when online and
 * the app still opens offline. Supabase, fonts and other sites are never touched. */
if (typeof window === 'undefined' && typeof self !== 'undefined' && self.registration) {
  (function (sw) {
    var CACHE = 'acacia-mail-v1', ROOT = sw.registration.scope;
    var SHELL = ['./', 'index.html', 'style.css', 'script.js', 'acacia-theme.js', 'acacia-dashboard.js', 'acacia-appearance.js', 'acacia-mail-bridge.js',
      'acacia-support.js', 'acacia-sidebar.js', 'acacia-signout.js', 'acacia-help.js', 'acacia-session.js', 'acacia-login-bridge.js', 'acacia-whatsnew.js',
      'acaciabooks-logo.png', 'icon-192.png', 'icon-512.png', 'manifest.json'];
    sw.addEventListener('install', function (e) {
      e.waitUntil(caches.open(CACHE).then(function (c) {
        return Promise.all(SHELL.map(function (u) { return c.add(new Request(new URL(u, ROOT).href, { cache: 'reload' })).catch(function () {}); }));
      }).then(function () { return sw.skipWaiting(); }));
    });
    sw.addEventListener('activate', function (e) {
      e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE && k.indexOf('acacia-mail-') === 0; }).map(function (k) { return caches.delete(k); })); }).then(function () { return sw.clients.claim(); }));
    });
    sw.addEventListener('fetch', function (e) {
      var r = e.request, u = new URL(r.url);
      if (r.method !== 'GET' || u.origin !== sw.location.origin) return;
      e.respondWith(fetch(r).then(function (res) {
        if (res && res.ok) { var cp = res.clone(); caches.open(CACHE).then(function (c) { c.put(r, cp); }); }
        return res;
      }).catch(function () {
        return caches.match(r, { ignoreSearch: true }).then(function (hit) { return hit || (r.mode === 'navigate' ? caches.match(new URL('index.html', ROOT).href) : Response.error()); });
      }));
    });
  })(self);
} else {
(function (w) {
  'use strict';
  w.ACX_APP = 'Mail';
  w.__SUPA_URL__ = w.__SUPA_URL__ || 'https://xglsampckermarjpczdf.supabase.co';
  w.__SUPA_KEY__ = w.__SUPA_KEY__ || 'sb_publishable_x-dPR7pzhvJgag9soW0I8w_yfKTmi6A';
  function cur() { try { return CURRENT || null; } catch (e) { return null; } }
  /* used by the right bar (Notebook, Webinars, Team Status, Organization Details) and by Support */
  w.acxSession = function () {
    var c = cur(); if (!c) return null;
    var id = String(c.booksCompanyId || c.companyId || ''); if (!id) return null;
    return { companyId: id, obj: { email: c.email || '', name: c.name || '', fullName: c.name || '', username: c.email || '', companyId: id, companyName: c.company || '' } };
  };
  w.currentUser = function () { var s = w.acxSession(); return s ? s.obj : null; };
  w.toggleSupportPopup = function () { if (typeof w.acxOpenSupportPanel === 'function') w.acxOpenSupportPanel(); };

  /* ---- Install as an app (PWA): registers this file as the service worker and shows an Install button ---- */
  (function () {
    var evt = null, standalone = function () { return (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches) || w.navigator.standalone === true; };
    var ios = /iphone|ipad|ipod/i.test(w.navigator.userAgent) && !w.MSStream;
    if ('serviceWorker' in w.navigator && /^https?:$/.test(w.location.protocol)) {
      w.addEventListener('load', function () { w.navigator.serviceWorker.register('acacia-mail-bridge.js').catch(function () {}); });
    }
    function say(t) { try { if (typeof w.toast === 'function') { w.toast(t); return; } } catch (e) {} w.alert(t); }
    function refresh() {
      var can = !standalone() && (!!evt || ios);
      var b = document.getElementById('acxInstallHome');
      if (can && !b) {
        var box = document.querySelector('#homePage .hp-actions'), ref = box && box.querySelector('.hp-signin');
        if (box) { b = document.createElement('button'); b.type = 'button'; b.id = 'acxInstallHome'; b.className = 'hp-signin'; b.innerHTML = '<i class="fa-solid fa-download"></i> Install app'; b.onclick = w.acxInstallApp; box.insertBefore(b, ref || box.firstChild); }
      }
      if (b) b.style.display = can ? '' : 'none';
      try { if (typeof w.mailDashSync === 'function') w.mailDashSync(); } catch (e) {}
    }
    w.acxCanInstall = function () { return !standalone() && (!!evt || ios); };
    w.acxInstallApp = function () {
      if (evt) { var e = evt; evt = null; e.prompt(); (e.userChoice || Promise.resolve()).then(function () { refresh(); }); return; }
      if (ios) say('To install: tap the Share button in Safari, then "Add to Home Screen".');
      else say('To install, open the browser menu and choose "Install app" (or "Add to Home screen").');
    };
    w.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); evt = e; refresh(); });
    w.addEventListener('appinstalled', function () { evt = null; refresh(); say('Acacia Mail installed.'); });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh); else refresh();
  })();
})(window);
}

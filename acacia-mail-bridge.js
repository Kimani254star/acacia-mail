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
    var evt = null, swErr = '';
    var standalone = function () { return (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches) || w.navigator.standalone === true; };
    var ios = /iphone|ipad|ipod/i.test(w.navigator.userAgent) && !w.MSStream;
    function reg() { w.navigator.serviceWorker.register('acacia-mail-bridge.js').catch(function (e) { swErr = String((e && e.message) || e); }); }
    if ('serviceWorker' in w.navigator && /^https?:$/.test(w.location.protocol)) {
      if (document.readyState === 'complete') reg(); else w.addEventListener('load', reg);
    }
    function say(t) { try { if (typeof w.toast === 'function' && t.length < 120) { w.toast(t); return; } } catch (e) {} w.alert(t); }
    function refresh() {
      var can = !standalone();
      var b = document.getElementById('acxInstallHome');
      if (can && !b) {
        var box = document.querySelector('#homePage .hp-actions'), ref = box && box.querySelector('.hp-signin');
        if (box) { b = document.createElement('button'); b.type = 'button'; b.id = 'acxInstallHome'; b.className = 'hp-signin'; b.innerHTML = '<i class="fa-solid fa-download"></i> Install app'; b.onclick = w.acxInstallApp; box.insertBefore(b, ref || box.firstChild); }
      }
      if (b) b.style.display = can ? '' : 'none';
      try { if (typeof w.mailDashSync === 'function') w.mailDashSync(); } catch (e) {}
    }
    /* finds what stops the phone from offering a real install (it then only offers a shortcut) */
    function check() {
      var out = [], go = function (u, base) { try { return new URL(u, base || w.location.href).href; } catch (e) { return u; } };
      if (!w.isSecureContext) out.push('Open the app from an https address. This page is on ' + w.location.protocol + '//' + w.location.host + ', and phones only install https sites.');
      if (!('serviceWorker' in w.navigator)) out.push('This browser cannot run the service worker. Open the app in Chrome.');
      var link = document.querySelector('link[rel=manifest]'), murl = go(link ? link.getAttribute('href') : 'manifest.json');
      return fetch(murl, { cache: 'no-store' }).then(function (r) {
        if (!r.ok) { out.push('manifest.json is missing on the website (HTTP ' + r.status + '). Upload manifest.json to the same folder as index.html.'); return null; }
        return r.json().then(function (j) { return { j: j, url: r.url }; }, function () { out.push('manifest.json does not load as JSON. The host is probably sending index.html for it; make sure the file is uploaded.'); return null; });
      }, function () { out.push('Could not reach manifest.json.'); return null; }).then(function (m) {
        var jobs = [];
        if (m) {
          var icons = (m.j.icons || []), has = function (n) { return icons.some(function (i) { return String(i.sizes || '').indexOf(n) > -1; }); };
          if (!has('192') || !has('512')) out.push('The manifest needs 192x192 and 512x512 icons.');
          icons.slice(0, 3).forEach(function (i) {
            var u = go(i.src, m.url);
            jobs.push(fetch(u, { cache: 'no-store' }).then(function (r) { if (!r.ok || !/image\//.test(r.headers.get('content-type') || '')) out.push('Icon not found or not an image: ' + i.src + '. Upload icon-192.png, icon-512.png and icon-maskable-512.png next to index.html.'); }, function () { out.push('Could not load icon ' + i.src + '.'); }));
          });
        }
        jobs.push(fetch(go('acacia-mail-bridge.js'), { cache: 'no-store' }).then(function (r) { if (!r.ok) out.push('acacia-mail-bridge.js (the service worker) is missing on the website.'); }, function () {}));
        return Promise.all(jobs);
      }).then(function () {
        if (swErr) out.push('The service worker failed to register: ' + swErr);
        if (!('serviceWorker' in w.navigator)) return out;
        return w.navigator.serviceWorker.getRegistration().then(function (rg) {
          if (!rg) out.push('The service worker is not registered yet. Reload the page once, wait a few seconds and try again.');
          else if (!rg.active) out.push('The service worker is still starting. Wait a few seconds and try again.');
          return out;
        }, function () { return out; });
      });
    }
    w.acxCanInstall = function () { return !standalone(); };
    w.acxInstallApp = function () {
      if (evt) { var e = evt; evt = null; e.prompt(); (e.userChoice || Promise.resolve()).then(function () { refresh(); }); return; }
      if (ios) { say('To install: tap the Share button in Safari, then "Add to Home Screen".'); return; }
      check().then(function (out) {
        if (out.length) { w.alert('This phone is only offering a shortcut because:\n\n- ' + out.join('\n- ') + '\n\nFix that, reload, and tap Install app again.'); return; }
        w.alert('Everything needed for a real install is in place.\n\nIn Chrome tap the menu (three dots) and choose "Install app". If you only see "Add to Home screen", reload once, wait about 10 seconds and look again. Open the site in Chrome itself, not inside WhatsApp, Facebook or another app\'s browser.');
      });
    };
    w.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); evt = e; refresh(); });
    w.addEventListener('appinstalled', function () { evt = null; refresh(); say('Acacia Mail installed.'); });
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refresh); else refresh();
  })();
})(window);
}

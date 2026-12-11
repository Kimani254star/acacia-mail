/* acacia-install.js - floating "Install" button that sits beside the Support button. */
(function () {
  if (window.__acxInstall) return;
  window.__acxInstall = true;
  var prompt = null, btn = null;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  if (standalone) return;

  /* captured early: the browser may fire this before the page finishes loading */
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; });
  window.addEventListener('appinstalled', function () { prompt = null; if (btn) btn.remove(); btn = null; });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});

  function place() {
    if (!btn) return;
    var fab = document.getElementById('acxhFab');
    var r = fab && fab.getBoundingClientRect();
    if (r && r.width) {
      btn.style.right = (document.documentElement.clientWidth - r.left + 8) + 'px';
      btn.style.bottom = (window.innerHeight - r.bottom) + 'px';
    } else {
      btn.style.right = '16px';
      btn.style.bottom = '16px';
    }
  }

  function help() {
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    alert(ios ? 'To install Acacia Mail: tap Share, then "Add to Home Screen".'
              : 'To install Acacia Mail: open the browser menu and choose "Install app" or "Add to Home screen".');
  }

  function init() {
    var st = document.createElement('style');
    st.textContent = '#acxInstallFab{position:fixed;right:16px;bottom:16px;z-index:9000;padding:6px 14px;border-radius:9999px;border:1px solid #1e3a8a;background:#fff;color:#1e3a8a;font:600 14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 10px 25px -8px rgba(0,0,0,.3)}#acxInstallFab:hover{background:#eef2ff}@media print{#acxInstallFab{display:none}}';
    document.head.appendChild(st);
    btn = document.createElement('button');
    btn.id = 'acxInstallFab'; btn.type = 'button'; btn.title = 'Install Acacia Mail'; btn.textContent = '⬇ Install';
    btn.onclick = function () {
      if (!prompt) return help();
      var p = prompt; prompt = null;
      p.prompt();
    };
    document.body.appendChild(btn);
    place();
    /* Support appears after sign-in and shifts when the right bar opens */
    setInterval(place, 500);
    window.addEventListener('resize', place);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

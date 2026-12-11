/* acacia-install.js - floating "Install app" pill (with close) to the right of the Support button. */
(function () {
  if (window.__acxInstall) return;
  window.__acxInstall = true;
  var prompt = null, btn = null;
  var standalone = (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  var dismissed = false;
  try { dismissed = sessionStorage.getItem('acx_install_closed') === '1'; } catch (e) {}
  if (standalone || dismissed) return;

  /* captured early: the browser may fire this before the page finishes loading */
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); prompt = e; });
  window.addEventListener('appinstalled', function () { prompt = null; remove(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});

  /* Install app takes the corner; Support moves left to make room */
  function room(px) {
    var fab = document.getElementById('acxhFab');
    if (fab) fab.style.marginRight = px;
  }
  function remove() {
    if (btn) btn.remove();
    btn = null;
    room('');
  }
  function place() {
    if (!btn) return;
    var fab = document.getElementById('acxhFab');
    /* computed styles are CSS pixels, so screen zoom does not distort the spacing */
    if (fab && fab.offsetWidth) {
      var f = getComputedStyle(fab);
      btn.style.right = f.right;
      btn.style.bottom = f.bottom;
      room((btn.offsetWidth + 12) + 'px');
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
    st.textContent = '#acxInstall{position:fixed;right:16px;bottom:16px;z-index:9000;display:flex;align-items:center;border-radius:9999px;background:#10241f;color:#fff;font:600 14px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;box-shadow:0 12px 28px -8px rgba(0,0,0,.35)}' +
      '#acxInstall button{border:0;background:none;color:inherit;font:inherit;cursor:pointer}#acxInstallGo{padding:6px 6px 6px 16px}#acxInstallX{padding:6px 14px 6px 8px}#acxInstall button:hover{opacity:.8}@media print{#acxInstall{display:none}}';
    document.head.appendChild(st);
    btn = document.createElement('div');
    btn.id = 'acxInstall';
    btn.innerHTML = '<button type="button" id="acxInstallGo" title="Install Acacia Mail">Install app</button><button type="button" id="acxInstallX" title="Close" aria-label="Close">&times;</button>';
    document.body.appendChild(btn);
    document.getElementById('acxInstallGo').onclick = function () {
      if (!prompt) return help();
      var p = prompt; prompt = null;
      p.prompt();
    };
    document.getElementById('acxInstallX').onclick = function () {
      try { sessionStorage.setItem('acx_install_closed', '1'); } catch (e) {}
      remove();
    };
    place();
    /* Support appears after sign-in and shifts when the right bar opens */
    setInterval(place, 500);
    window.addEventListener('resize', place);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

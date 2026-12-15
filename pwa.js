// Métrica: registra o service worker e mostra o botão "instalar app" quando o navegador permite.
(() => {
  if ('serviceWorker' in navigator) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  let evt = null;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = 'instalar app';
  btn.setAttribute('aria-label', 'instalar o Métrica na tela inicial');
  const css = document.createElement('style');
  css.textContent = '#instalar{position:fixed;right:16px;bottom:24px;z-index:30}@media(max-width:760px){#instalar{bottom:84px}}';
  document.head.appendChild(css);
  btn.id = 'instalar';
  btn.style.cssText = 'display:none;min-height:40px;padding:0 16px;border:0;border-radius:999px;background:#0a5cff;color:#fff;font:700 14px Figtree,system-ui,sans-serif;box-shadow:0 6px 20px rgb(0 0 0 / .25);cursor:pointer';
  document.body.appendChild(btn);
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); evt = e; btn.style.display = 'block'; });
  btn.addEventListener('click', async () => { if (!evt) return; evt.prompt(); await evt.userChoice.catch(() => {}); evt = null; btn.style.display = 'none'; });
  addEventListener('appinstalled', () => { btn.style.display = 'none'; });
})();

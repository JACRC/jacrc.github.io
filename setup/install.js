/* Installation only; the setup editor and saved values are independent. */
(() => {
  const button = document.getElementById('installApp');
  let promptEvent = null;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    button.hidden = false;
  });
  button.addEventListener('click', async () => {
    const event = promptEvent;
    if (!event) return;
    promptEvent = null;
    button.hidden = true;
    try { await event.prompt(); } catch (_) { /* Browser menu remains available. */ }
  });
  window.addEventListener('appinstalled', () => { promptEvent = null; button.hidden = true; });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/setup/sw.js?v=2', {scope:'/setup/',updateViaCache:'none'})
      .then(reg => { document.documentElement.dataset.setupInstallWorker = 'registered'; })
      .catch(error => { console.warn('JACRC Setup: instalación web', error); });
  }
})();

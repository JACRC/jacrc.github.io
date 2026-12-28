/* Separately installable preview. Never changes the V0.11 registration or stored setups. */
(() => {
  const panel = document.getElementById('installArea');
  const button = document.getElementById('installApp');
  const help = document.getElementById('installHelp');
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let promptEvent = null;
  let installed = standalone;
  function showHelp(message) { help.textContent = message; help.hidden = false; }
  const ua = navigator.userAgent || '';
  const appleMobile = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  const manual = appleMobile
    ? 'Abre esta dirección en Safari. Pulsa Compartir, elige «Añadir a pantalla de inicio», activa «Abrir como app web» si aparece y pulsa Añadir.'
    : android
    ? 'En Chrome, toca ⋮ y elige «Instalar aplicación» o «Instalar y crear acceso directo». Si Chrome ofrece «Instalar» y «Crear acceso directo», elige «Instalar». Abre esta página directamente en Chrome, no desde el navegador interno de otra aplicación.'
    : 'En Chrome o Edge, busca la opción de instalar esta aplicación en la barra de direcciones o en el menú del navegador. También puedes utilizar JACRC Setup directamente desde esta página.';
  panel.hidden = standalone;
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    if (!installed) { panel.hidden = false; help.hidden = true; }
  });
  button.addEventListener('click', async () => {
    if (installed) return;
    if (!promptEvent) { showHelp(manual); return; }
    const event = promptEvent;
    promptEvent = null;
    button.disabled = true;
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice?.outcome === 'accepted') { installed = true; panel.hidden = true; }
      else { showHelp(manual); }
    } catch (_) { showHelp(manual); }
    finally { button.disabled = false; }
  });
  window.addEventListener('appinstalled', () => { installed = true; promptEvent = null; panel.hidden = true; });
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/setup-v012/sw.js?v=2', {scope:'/setup-v012/',updateViaCache:'none'})
      .then(() => { document.documentElement.dataset.setupInstallWorker = 'registered'; })
      .catch(error => { console.warn('JACRC Setup V0.12: instalación web', error); });
  }
})();

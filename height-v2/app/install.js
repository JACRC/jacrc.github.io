/* Dedicated installation UX. Never create a launcher shortcut as a fallback. */
(() => {
  const button = document.getElementById('installButton');
  const status = document.getElementById('installStatus');
  const help = document.getElementById('menuHelp');
  let promptEvent = null, requested = false;
  function showReady() {
    button.textContent = 'Instalar aplicación';
    button.disabled = false;
    status.textContent = 'Chrome permite instalar JACRC Height V2.';
    help.hidden = true;
  }
  function showWait() {
    if(promptEvent || requested) return;
    if(window.matchMedia('(display-mode: standalone)').matches) {
      status.textContent = 'Esta ventana ya funciona como aplicación instalada.';
      button.hidden = true;
      help.hidden = true;
      return;
    }
    status.textContent = 'Chrome todavía no ha ofrecido la instalación. Espera unos segundos o comprueba si ya está instalada en Ajustes → Aplicaciones.';
    help.hidden = false;
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    promptEvent = event;
    requested = false;
    showReady();
  });
  button.addEventListener('click', async () => {
    if(!promptEvent) { showWait(); return; }
    const event = promptEvent;
    promptEvent = null;
    button.disabled = true;
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if(choice.outcome === 'accepted') {
        requested = true;
        status.textContent = 'Solicitud aceptada. Comprueba que Android ha añadido JACRC Height V2 como aplicación, sin el distintivo de Chrome.';
        button.textContent = 'Instalación solicitada';
      } else {
        requested = false;
        button.textContent = 'Comprobar instalación';
        button.disabled = false;
        showWait();
      }
    } catch (_) {
      requested = false;
      button.textContent = 'Comprobar instalación';
      button.disabled = false;
      showWait();
    }
  });
  window.addEventListener('appinstalled', () => {
    requested = true;
    promptEvent = null;
    button.disabled = true;
    button.textContent = 'Instalación solicitada';
    status.textContent = 'Solicitud de instalación recibida. Comprueba el nuevo icono en la pantalla de inicio.';
    help.hidden = true;
  });
  if('serviceWorker' in navigator) {
    navigator.serviceWorker.register('/height-v2/app/sw.js?v=5', {scope:'/height-v2/app/',updateViaCache:'none'})
      .then(() => {document.documentElement.dataset.worker = 'registered';})
      .catch(error => {console.warn('JACRC Height V2: instalación web',error);document.documentElement.dataset.worker='error';});
  }
  setTimeout(showWait, 8000);
})();

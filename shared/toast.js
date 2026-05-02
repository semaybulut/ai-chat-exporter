function showToast(message, type = 'success') {
  document.getElementById('_ace_toast')?.remove();

  const el = document.createElement('div');
  el.id = '_ace_toast';
  el.textContent = message;
  el.style.cssText = [
    'position:fixed',
    'bottom:24px',
    'right:24px',
    'z-index:2147483647',
    'padding:12px 18px',
    'border-radius:8px',
    `background:${type === 'error' ? '#ef4444' : '#10b981'}`,
    'color:#fff',
    'font:14px/1.4 system-ui,sans-serif',
    'box-shadow:0 4px 14px rgba(0,0,0,.25)',
    'transition:opacity .3s',
  ].join(';');

  document.body.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.addEventListener('transitionend', () => el.remove(), { once: true });
  }, 3000);
}

// Registers the service worker (hosted build only). Kept in a file so the page needs no inline script (CSP).
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && window.top === window) {
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}

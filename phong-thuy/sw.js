// Giữ toàn bộ app trong máy để dùng khi mất mạng. Đổi CACHE mỗi khi sửa file.
const CACHE = 'phongthuy-4ca4bac201';
const FILES = ["./", "css/app.css", "fonts/YesevaOne-LICENSE.txt", "fonts/bvp-400.woff", "fonts/bvp-500.woff", "fonts/bvp-600.woff", "fonts/bvp-700.woff", "fonts/yeseva-latin-ext.woff2", "fonts/yeseva-latin.woff2", "fonts/yeseva-vietnamese.woff2", "icons/apple-180.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png", "index.html", "js/app.js", "js/data.js", "js/khung.js", "js/lich.js", "js/menh.js", "js/phai.js", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('phongthuy-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './index.html' : e.request;
  e.respondWith(caches.open(CACHE).then(c => c.match(key, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});

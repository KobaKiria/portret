// Необязательный файл: позволяет открывать приложение без интернета после первой загрузки.
// Положите его рядом с index.html. Приложение работает и без него.
const CACHE = 'bead-portrait-v1';
const PAGE = './';

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.add(new Request(PAGE, { cache: 'reload' }))));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

// Сразу отдаём сохранённую страницу, а свежую версию скачиваем в фоне для следующего запуска.
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  const fresh = fetch(PAGE, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(PAGE, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(PAGE)).then(hit => hit || fresh));
});

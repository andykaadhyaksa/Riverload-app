/* RiverLoad service worker, v5.1
   - shell aplikasi: network-first (versi baru langsung terpakai), fallback cache saat offline
   - pustaka CDN (Chart.js, Leaflet, XLSX, pdf.js, Three.js, dst.): cache-first, dipra-muat
     saat instalasi supaya semua fitur tetap jalan tanpa internet
   - font lokal & ikon: stale-while-revalidate */
const VERSION = 'riverload-v5.1-20261222b';
const SHELL_CACHE = VERSION + '-shell';
const LIB_CACHE = 'riverload-lib-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './fonts/inter.css', './fonts/inter-latin-wght-normal.woff2', './fonts/inter-latin-ext-wght-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/favicon-48.png'];
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js',
  'https://cdn.jsdelivr.net/npm/xlsx-js-style/dist/xlsx.bundle.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'
];
const LIB_HOSTS = ['cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'unpkg.com'];

async function precacheLibs(){
  const c = await caches.open(LIB_CACHE);
  await Promise.all(LIBS.map(async (u) => {
    try {
      if (await c.match(u)) return;
      let r = await fetch(u, { mode: 'cors', credentials: 'omit' });
      if (r && r.ok) await c.put(u, r);
    } catch (e) { /* offline saat instalasi: dicoba lagi saat dipakai */ }
  }));
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL_CACHE);
    await Promise.all(SHELL.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})));
    await precacheLibs();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== SHELL_CACHE && k !== LIB_CACHE).map(k => caches.delete(k)));
    const lc = await caches.open(LIB_CACHE); await Promise.all((await lc.keys()).filter(r => !LIBS.includes(r.url)).map(r => lc.delete(r)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (e) => {
  const d = e.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  if (d.type === 'GET_VERSION' && e.ports && e.ports[0]) e.ports[0].postMessage({ version: VERSION });
  if (d.type === 'PRECACHE_LIBS') e.waitUntil(precacheLibs());
});

function timeout(ms){ return new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms)); }

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 1) Pustaka CDN: cache-first
  if (LIB_HOSTS.includes(url.hostname)) {
    e.respondWith((async () => {
      const c = await caches.open(LIB_CACHE);
      const hit = await c.match(req.url);
      // jangan berikan respons opaque ke permintaan CORS (mis. worker / fetch)
      if (hit && !(hit.type === 'opaque' && req.mode === 'cors')) return hit;
      try {
        const r = await fetch(req);
        if (r && (r.ok || r.type === 'opaque')) c.put(req.url, r.clone()).catch(() => {});
        return r;
      } catch (err) {
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }

  if (url.origin !== self.location.origin) return; // tile peta dll: biarkan ke jaringan

  // 2) Navigasi / HTML: network-first (maks. 5 dtk), fallback cache
  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    e.respondWith((async () => {
      const c = await caches.open(SHELL_CACHE);
      try {
        const r = await Promise.race([fetch(req), timeout(5000)]);
        if (r && r.ok) c.put('./index.html', r.clone()).catch(() => {});
        return r;
      } catch (err) {
        return (await c.match(req)) || (await c.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  // 3) Aset lokal: stale-while-revalidate
  e.respondWith((async () => {
    const c = await caches.open(SHELL_CACHE);
    const hit = await c.match(req);
    const net = fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()).catch(() => {}); return r; }).catch(() => null);
    return hit || (await net) || Response.error();
  })());
});

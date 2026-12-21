/* RiverLoad service worker, v4.0
   - shell aplikasi: network-first (versi baru langsung terpakai), fallback cache saat offline
   - pustaka CDN (Chart.js, Leaflet, XLSX, pdf.js, Three.js, dst.): cache-first, dipra-muat
     saat instalasi supaya semua fitur tetap jalan tanpa internet
   - font lokal & ikon: stale-while-revalidate */
const VERSION = 'riverload-v4.0-20261220a';
const SHELL_CACHE = VERSION + '-shell';
const LIB_CACHE = 'riverload-lib-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest',
  './fonts/fonts.css', './fonts/inter.css', './fonts/ibm-plex-sans-latin-400-normal.woff2', './fonts/ibm-plex-sans-latin-500-normal.woff2', './fonts/ibm-plex-sans-latin-600-normal.woff2', './fonts/ibm-plex-sans-latin-700-normal.woff2', './fonts/ibm-plex-sans-latin-ext-400-normal.woff2', './fonts/ibm-plex-sans-latin-ext-600-normal.woff2', './fonts/bricolage-grotesque-latin-wght-normal.woff2', './fonts/bricolage-grotesque-latin-ext-wght-normal.woff2', './fonts/inter-latin-wght-normal.woff2', './fonts/inter-latin-ext-wght-normal.woff2',
  './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png', './icons/favicon-48.png'];
const LIBS = [
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/chartjs-plugin-annotation/3.0.1/chartjs-plugin-annotation.min.js',
  'https://cdn.jsdelivr.net/npm/xlsx-js-style/dist/xlsx.bundle.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css',
  'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js',
  'https://cdn.jsdelivr.net/npm/topojson-client@3',
  'https://cdn.jsdelivr.net/npm/shpjs@4/dist/shp.js',
  'https://cdn.jsdelivr.net/npm/dxf-parser@1.1.2/dist/dxf-parser.min.js',
  'https://cdn.jsdelivr.net/npm/geotiff@2.1.3/dist-browser/geotiff.js',
  'https://cdn.jsdelivr.net/npm/georaster@1.6.0/dist/georaster.browser.bundle.min.js',
  'https://cdn.jsdelivr.net/npm/georaster-layer-for-leaflet@3.10.0/dist/georaster-layer-for-leaflet.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
  'https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js'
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

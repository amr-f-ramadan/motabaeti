/* Shell cache. The app always opens from the saved copy, so opening never waits on the network.
   The copy changes in two ways only: this worker saves a first copy when it is installed, and the page
   downloads a whole new version, checks it, saves it here and then reloads (see checkUpdate in app.js). */
var CACHE = "mt-shell";
var SHELL = ["./", "index.html", "app.css", "app.js", "gym.js", "exercises.json", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
function fresh(url) { return fetch(url, { cache: "reload" }); }
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return Promise.all(SHELL.map(function (u) { return fresh(u).then(function (r) { if (r && r.ok) { return c.put(u, r); } }); }));
  }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* If the saved copy is missing and the network does not answer, show a page that tries again by itself instead of a blank screen. */
function retryPage() {
  return new Response('<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>متابعتي</title>' +
    '<body style="margin:0;height:100vh;display:flex;align-items:center;justify-content:center;background:#0b1220;color:#cbd5e1;font:17px -apple-system,system-ui,sans-serif">' +
    '<p>بيحمّل التطبيق</p><script>setTimeout(function(){location.reload()},1500)<\/script></body></html>',
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" } });
}
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) { return; }
  if (url.pathname.slice(-12) === "version.json" || url.search.indexOf("fresh=") >= 0) { return; } /* update checks and downloads go to the network */
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) { return hit; }
      var net = fresh(e.request.url).then(function (r) { if (r && r.ok) { c.put(e.request, r.clone()); } return r; });
      if (e.request.mode !== "navigate") { return net; }
      var late = new Promise(function (res) { setTimeout(function () { res(retryPage()); }, 5000); });
      return Promise.race([net.catch(function () { return retryPage(); }), late]);
    });
  }));
});

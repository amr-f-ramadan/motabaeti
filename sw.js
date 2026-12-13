/* Shell cache: the app opens from the saved copy; the page itself checks version.json and reloads when a new version is out. */
var CACHE = "mt-shell-v10";
var SHELL = ["./", "index.html", "app.css", "app.js", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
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
self.addEventListener("fetch", function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== "GET" || url.origin !== self.location.origin) { return; }
  if (url.pathname.slice(-12) === "version.json") { return; }
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(e.request, { ignoreSearch: true }).then(function (hit) {
      var net = fresh(e.request.url).then(function (r) { if (r && r.ok) { c.put(e.request, r.clone()); } return r; }).catch(function () { return hit; });
      return hit || net;
    });
  }));
});

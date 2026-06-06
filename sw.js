self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("today-log-v1").then((cache) =>
      cache.addAll(["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"])
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});

// サーバーからWeb Pushが届いた時に表示する部分。
// 毎日16:00/23:00に送るには、別途サーバー側でPush送信する必要があります。
self.addEventListener("push", (event) => {
  let data = { title: "今日ログ", body: "記録の時間です。" };
  try {
    if (event.data) data = event.data.json();
  } catch (e) {}

  event.waitUntil(
    self.registration.showNotification(data.title || "今日ログ", {
      body: data.body || "記録の時間です。",
      icon: "./icon-192.png",
      badge: "./icon-192.png"
    })
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow("./index.html"));
});

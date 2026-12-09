
const CACHE_NAME = "wab-v3";

self.addEventListener("install", (event) => {
    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    event.waitUntil(self.clients.claim());
});

// Receive a push message from the WAB server
self.addEventListener("push", (event) => {
    let data = {
        title: "WAB Notification",
        body: "You have a new WAB alert.",
        url: "./index.html"
    };

    if (event.data) {
        try {
            data = { ...data, ...event.data.json() };
        } catch (error) {
            data.body = event.data.text();
        }
    }

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: "./icons/wab-icon.svg",
            badge: "./icons/wab-icon.svg",
            data: {
                url: data.url || "./index.html"
            },
            vibrate: [200, 100, 200]
        })
    );
});

// Open WAB when the notification is tapped
self.addEventListener("notificationclick", (event) => {
    event.notification.close();

    const url = event.notification.data?.url || "./index.html";

    event.waitUntil(
        self.clients.matchAll({
            type: "window",
            includeUncontrolled: true
        }).then((clients) => {
            for (const client of clients) {
                if ("focus" in client) {
                    return client.focus();
                }
            }

            return self.clients.openWindow(url);
        })
    );
});

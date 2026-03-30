// Service Worker المحسن لزاد المسلم - الإصدار 7.0.1
const CACHE_NAME = "zad-v7.0.1";
const DATA_CACHE_NAME = "zad-data-v7";

// Debug mode - set to false in production
const DEBUG = false;

function log(...args) {
  if (DEBUG) log("[SW]", ...args);
}

// الملفات الأساسية للتخزين المؤقت
const STATIC_URLS = [
  "/",
  "/index.html",
  "/manifest.webmanifest",
  "/hijri-calendar.js",
  "/hadith.js",
  "/adhkar-data.js",
  "/seerah-data.js",
  "/duaa-data.js",
  "/quran-db-loader.js",
  "/quran-database.json",
  "/src/utils/qibla.js",
  "/src/utils/compass.js",
  "/src/utils/geomag.js",
  "/src/utils/location.js",
];

// صور SVG مضمنة (لا تحتاج تحميل)
const INLINE_ICONS = {
  "icon-192.png":
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192 192"><rect fill="%230D4F3C" width="192" height="192" rx="32"/><text x="96" y="130" font-size="100" text-anchor="middle" fill="white">🕌</text></svg>',
  "icon-512.png":
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect fill="%230D4F3C" width="512" height="512" rx="64"/><text x="256" y="340" font-size="260" text-anchor="middle" fill="white">🕌</text></svg>',
  "badge-72.png":
    'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect fill="%230D4F3C" width="72" height="72" rx="16"/><text x="36" y="50" font-size="36" text-anchor="middle" fill="white">🕌</text></svg>',
};

// تثبيت Service Worker
self.addEventListener("install", (event) => {
  log("Installing version:", CACHE_NAME);
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => {
        log("Caching static files...");
        // تخزين الملفات الثابتة
        return cache
          .addAll(
            STATIC_URLS.map((url) => {
              return new Request(url, { cache: "reload" });
            }),
          )
          .catch((err) => {
            log("[SW] Some files failed to cache:", err);
            // نستمر حتى لو فشل بعض الملفات
            return Promise.resolve();
          });
      })
      .then(() => {
        log("[SW] Static files cached successfully");
        return self.skipWaiting();
      }),
  );
});

// تفعيل Service Worker
self.addEventListener("activate", (event) => {
  log("[SW] Activated version:", CACHE_NAME);
  event.waitUntil(
    caches
      .keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            // حذف الكاش القديم
            if (
              cacheName !== CACHE_NAME &&
              cacheName !== DATA_CACHE_NAME &&
              !cacheName.startsWith("zad-muslim-audio")
            ) {
              log("[SW] Deleting old cache:", cacheName);
              return caches.delete(cacheName);
            }
          }),
        );
      })
      .then(() => {
        log("[SW] Claiming clients...");
        return self.clients.claim();
      }),
  );
});

// استراتيجية التخزين المؤقت
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);

  // تجاهل طلبات غير GET
  if (request.method !== "GET") return;

  // تجاهل طلبات Chrome extensions
  if (url.protocol === "chrome-extension:") return;

  // طلبات الصوت - استراتيجية Network First مع التخزين
  if (url.hostname === "everyayah.com" || url.pathname.includes(".mp3")) {
    event.respondWith(handleAudioRequest(request));
    return;
  }

  // طلبات API - Network First
  if (
    url.hostname.includes("aladhan.com") ||
    url.hostname.includes("alquran.cloud")
  ) {
    event.respondWith(handleApiRequest(request));
    return;
  }

  // طلبات CDN (الخطوط والأيقونات) - Cache First مع fallback
  if (
    url.hostname.includes("fonts.googleapis.com") ||
    url.hostname.includes("fonts.gstatic.com") ||
    url.hostname.includes("cdnjs.cloudflare.com")
  ) {
    event.respondWith(handleCDNRequest(request));
    return;
  }

  // الملفات المحلية - Cache First
  event.respondWith(handleLocalRequest(request));
});

// معالجة طلبات الصوت
async function handleAudioRequest(request) {
  try {
    // محاولة الشبكة أولاً
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      // تخزين في IndexedDB (يتم في التطبيق الرئيسي)
      return networkResponse;
    }
  } catch (e) {
    log("[SW] Audio network failed, checking cache...");
  }

  // العودة للكاش
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  // إرجاع استجابة فارغة بدلاً من الخطأ
  return new Response("", {
    status: 408,
    statusText: "Audio not available offline",
  });
}

// معالجة طلبات API
async function handleApiRequest(request) {
  try {
    const networkResponse = await fetch(request, {
      signal: AbortSignal.timeout(10000), // مهلة 10 ثواني
    });

    if (networkResponse.ok) {
      // تخزين الاستجابة الناجحة
      const cache = await caches.open(DATA_CACHE_NAME);
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }
  } catch (e) {
    log("[SW] API network failed:", e.message);
  }

  // العودة للكاش
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    log("[SW] Returning cached API response");
    return cachedResponse;
  }

  // استجابة JSON فارغة
  return new Response(
    JSON.stringify({
      code: 503,
      status: "Service Unavailable",
      data: null,
      message: "لا يوجد اتصال بالإنترنت والبيانات غير مخزنة",
    }),
    {
      status: 503,
      headers: { "Content-Type": "application/json" },
    },
  );
}

// معالجة طلبات CDN
async function handleCDNRequest(request) {
  // محاولة الكاش أولاً
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const networkResponse = await fetch(request, {
      signal: AbortSignal.timeout(15000),
    });

    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
      return networkResponse;
    }
  } catch (e) {
    log("[SW] CDN request failed:", request.url);
  }

  // Fallback للخطوط العربية
  if (request.url.includes("font")) {
    // Return empty response with proper headers
    return new Response(null, {
      status: 200,
      headers: { "Content-Type": "text/css" },
    });
  }

  // Fallback للأيقونات
  if (request.url.includes("font-awesome") || request.url.includes("fa-")) {
    return new Response(null, {
      status: 200,
      headers: { "Content-Type": "text/css" },
    });
  }

  return new Response("Not available", { status: 404 });
}

// معالجة الطلبات المحلية
async function handleLocalRequest(request) {
  // محاولة الكاش أولاً (Cache First)
  const cachedResponse = await caches.match(request);
  if (cachedResponse) {
    // تحديث الكاش في الخلفية
    fetchAndCache(request);
    return cachedResponse;
  }

  // محاولة الشبكة
  try {
    const networkResponse = await fetch(request);
    if (networkResponse.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (e) {
    // صفحة الخطأ للأوفلاين
    if (request.mode === "navigate") {
      return caches.match("/index.html");
    }
    return new Response("Offline", { status: 503 });
  }
}

// تحديث الكاش في الخلفية
async function fetchAndCache(request) {
  try {
    const response = await fetch(request);
    if (response.ok) {
      const cache = await caches.open(CACHE_NAME);
      cache.put(request, response);
    }
  } catch (e) {
    // تجاهل أخطاء التحديث في الخلفية
  }
}

// استقبال الرسائل من التطبيق
self.addEventListener("message", (event) => {
  log("[SW] Message received:", event.data);

  const { action, data } = event.data || {};

  switch (action) {
    case "showNotification":
      showPushNotification(data.title, data.body, data.options);
      break;
    case "skipWaiting":
      self.skipWaiting();
      break;
    case "clearCache":
      clearAllCaches().then(() => {
        event.ports[0]?.postMessage({ success: true });
      });
      break;
    case "getCacheStats":
      getCacheStats().then((stats) => {
        event.ports[0]?.postMessage(stats);
      });
      break;
  }
});

// دالة عرض الإشعار
function showPushNotification(title, body, options = {}) {
  const defaultOptions = {
    body: body,
    icon: INLINE_ICONS["icon-192.png"],
    badge: INLINE_ICONS["badge-72.png"],
    vibrate: [200, 100, 200],
    tag: options.tag || "zad-notification",
    renotify: true,
    requireInteraction: options.requireInteraction || false,
    data: options.data || {},
    actions: options.actions || [],
  };

  self.registration
    .showNotification(title, defaultOptions)
    .then(() => log("[SW] Notification shown"))
    .catch((err) => log("[SW] Notification error:", err));
}

// معالجة النقر على الإشعار
self.addEventListener("notificationclick", (event) => {
  log("[SW] Notification clicked");
  event.notification.close();

  const action = event.action;
  const data = event.notification.data || {};

  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        // لو التطبيق مفتوح، ركز عليه
        for (let client of clientList) {
          if (client.url.includes("/") && "focus" in client) {
            client.postMessage({ action: "navigate", section: data.section });
            return client.focus();
          }
        }
        // لو مش مفتوح، افتحه
        if (clients.openWindow) {
          return clients.openWindow(data.url || "/");
        }
      }),
  );
});

// إغلاق الإشعار
self.addEventListener("notificationclose", (event) => {
  log("[SW] Notification closed");
});

// مسح جميع الكاش
async function clearAllCaches() {
  const cacheNames = await caches.keys();
  await Promise.all(cacheNames.map((name) => caches.delete(name)));
  log("[SW] All caches cleared");
}

// إحصائيات الكاش
async function getCacheStats() {
  const cacheNames = await caches.keys();
  const stats = {
    caches: {},
    totalSize: 0,
  };

  for (const name of cacheNames) {
    const cache = await caches.open(name);
    const keys = await cache.keys();
    stats.caches[name] = keys.length;
  }

  return stats;
}

// Background Sync للأذكار والصلوات
self.addEventListener("sync", (event) => {
  log("[SW] Background sync:", event.tag);

  if (event.tag === "sync-prayer-times") {
    event.waitUntil(syncPrayerTimes());
  }
});

async function syncPrayerTimes() {
  // سيتم تنفيذها عند استعادة الاتصال
  log("[SW] Syncing prayer times...");
}

log("[SW] Service Worker loaded - Zad Muslim v7.0.0");

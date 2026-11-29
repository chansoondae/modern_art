/* 모던 아트의 탄생 — 오프라인 캐시 (서비스 워커)
 *
 * 전시장 안처럼 신호가 약하거나 끊겨도, 한 번 연 페이지와 본 작품 이미지는 다시 열리게 합니다.
 *  - 페이지(HTML):            네트워크 먼저 → 실패하면 저장해 둔 것
 *  - /_next/static (JS·CSS·글꼴): 저장해 둔 것 먼저 (파일 이름에 해시가 있어 바뀌지 않음)
 *  - 작품 이미지·썸네일:       저장해 둔 것을 바로 보여 주고, 뒤에서 새로 받아 갱신
 *  - 설치할 때 홈과 썸네일 85개(약 0.4MB)를 미리 저장 → 챕터 줄·작품 목록은 처음부터 오프라인 가능
 * 캐시 구조를 바꾸면 VERSION을 올리세요. 이전 캐시는 자동으로 지워집니다.
 */
const VERSION = "v2";
const PAGES = `ma-pages-${VERSION}`;
const ASSETS = `ma-assets-${VERSION}`;
const PRECACHE = ["/", "/en/", ...Array.from({ length: 85 }, (_, i) => `/thumbs/${i + 1}.jpg`)];

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES);
      const assets = await caches.open(ASSETS);
      // 하나가 실패해도 설치는 계속되도록 하나씩
      await Promise.all(
        PRECACHE.map((url) => (url.endsWith("/") ? pages : assets).add(url).catch(() => {})),
      );
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keep = new Set([PAGES, ASSETS]);
      for (const key of await caches.keys()) if (key.startsWith("ma-") && !keep.has(key)) await caches.delete(key);
      await self.clients.claim();
    })(),
  );
});

/** 네트워크 먼저, 실패하면 캐시 (페이지) */
async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(request);
    if (res.ok) cache.put(request, res.clone());
    return res;
  } catch {
    const hit = await cache.match(request, { ignoreSearch: true });
    if (hit) return hit;
    // 저장 안 된 작품 페이지: 이미 열어 본 다른 작품 페이지를 대신 줌 (그 페이지의 스크립트도 저장돼 있어 화면이 동작함).
    // 화면은 주소를 읽어 원래 작품을 보여 줌 (Player.tsx). 같은 언어 → 다른 언어 → 홈 순서
    const en = new URL(request.url).pathname.startsWith("/en/");
    const paths = (await cache.keys()).map((r) => new URL(r.url).pathname);
    const pick =
      paths.find((p) => /\/works\/\d+\/$/.test(p) && p.startsWith("/en/") === en) ||
      paths.find((p) => /\/works\/\d+\/$/.test(p)) ||
      (en ? "/en/" : "/");
    return (await cache.match(pick)) || Response.error();
  }
}

/** 캐시 먼저, 없으면 네트워크 (바뀌지 않는 파일) */
async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(request);
  if (hit) return hit;
  const res = await fetch(request);
  if (res.ok) cache.put(request, res.clone());
  return res;
}

/** 캐시를 바로 주고 뒤에서 갱신 (이미지 등) */
async function staleWhileRevalidate(event) {
  const cache = await caches.open(ASSETS);
  const hit = await cache.match(event.request);
  const fresh = fetch(event.request)
    .then((res) => {
      if (res.ok) cache.put(event.request, res.clone());
      return res;
    })
    .catch(() => hit);
  if (hit) {
    event.waitUntil(fresh);
    return hit;
  }
  return fresh;
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return; // Google Analytics 등 외부 요청은 건드리지 않음

  if (request.mode === "navigate") return event.respondWith(networkFirst(request));
  if (url.pathname.startsWith("/_next/static/")) return event.respondWith(cacheFirst(request));
  if (/^\/(works|thumbs|img|og|related)\//.test(url.pathname) || /\.(png|jpe?g|webp|svg|ico|woff2?)$/.test(url.pathname))
    return event.respondWith(staleWhileRevalidate(event));
  // 나머지(사이트맵 등)는 브라우저 기본 동작
});

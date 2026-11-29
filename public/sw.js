/* 모던 아트의 탄생 — 오프라인 캐시 (서비스 워커)
 *
 * 전시장 안처럼 신호가 약하거나 끊겨도, 한 번 연 페이지와 본 작품 이미지는 다시 열리게 합니다.
 *  - 페이지(HTML):            네트워크 먼저 → 실패하면 저장해 둔 것
 *  - /_next/static (JS·CSS·글꼴): 저장해 둔 것 먼저 (파일 이름에 해시가 있어 바뀌지 않음). 85점 해설 텍스트도 여기 들어 있음
 *  - 작품 이미지·썸네일:       저장해 둔 것을 바로 보여 주고, 뒤에서 새로 받아 갱신
 *  - 설치할 때 홈과 썸네일 85개(약 0.4MB)를 미리 저장 → 챕터 줄·작품 목록은 처음부터 오프라인 가능
 *
 * 보관 기간: 저장(또는 갱신)한 지 MAX_AGE(2일)가 지난 항목은 쓰지 않고 지움.
 *   캐시 저장소는 저장 시각을 기록하지 않으므로, 저장할 때 응답 머리글(x-ma-cached-at)에 시각을 붙여 둠.
 *   만료 항목은 꺼낼 때 바로 지우고, 서비스 워커가 깨어날 때(최대 1시간에 한 번) 한꺼번에 정리함.
 * 캐시 구조를 바꾸면 VERSION을 올리세요. 이전 캐시는 자동으로 지워집니다.
 */
const VERSION = "v3";
const PAGES = `ma-pages-${VERSION}`;
const ASSETS = `ma-assets-${VERSION}`;
const MAX_AGE = 2 * 24 * 60 * 60 * 1000; // 2일
const STAMP = "x-ma-cached-at";
const PRECACHE = ["/", "/en/", ...Array.from({ length: 85 }, (_, i) => `/thumbs/${i + 1}.jpg`)];

/** 저장 시각을 붙인 사본을 만들어 캐시에 넣음 */
async function put(cache, request, res) {
  if (!res || !res.ok || res.type === "opaque") return;
  const headers = new Headers(res.headers);
  headers.set(STAMP, String(Date.now()));
  const body = await res.clone().blob();
  await cache.put(request, new Response(body, { status: res.status, statusText: res.statusText, headers }));
}

const isFresh = (res) => Date.now() - Number(res.headers.get(STAMP) || 0) < MAX_AGE;

/** 캐시에서 꺼내되, 2일이 지났으면 지우고 없는 것으로 취급 */
async function match(cache, request, opts) {
  const hit = await cache.match(request, opts);
  if (!hit) return undefined;
  if (isFresh(hit)) return hit;
  await cache.delete(request, opts);
  return undefined;
}

/** 만료 항목 한꺼번에 정리 (최대 1시간에 한 번) */
let lastSweep = 0;
async function sweep() {
  if (Date.now() - lastSweep < 60 * 60 * 1000) return;
  lastSweep = Date.now();
  for (const name of [PAGES, ASSETS]) {
    const cache = await caches.open(name);
    for (const req of await cache.keys()) {
      const res = await cache.match(req);
      if (!res || !isFresh(res)) await cache.delete(req);
    }
  }
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const pages = await caches.open(PAGES);
      const assets = await caches.open(ASSETS);
      // 하나가 실패해도 설치는 계속되도록 하나씩
      await Promise.all(
        PRECACHE.map((url) =>
          fetch(url)
            .then((res) => put(url.endsWith("/") ? pages : assets, url, res))
            .catch(() => {}),
        ),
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
      await sweep();
    })(),
  );
});

/** 네트워크 먼저, 실패하면 캐시 (페이지) */
async function networkFirst(request) {
  const cache = await caches.open(PAGES);
  try {
    const res = await fetch(request);
    await put(cache, request, res);
    return res;
  } catch {
    const hit = await match(cache, request, { ignoreSearch: true });
    if (hit) return hit;
    // 저장 안 된 작품 페이지: 이미 열어 본 다른 작품 페이지를 대신 줌 (그 페이지의 스크립트도 저장돼 있어 화면이 동작함).
    // 화면은 주소를 읽어 원래 작품을 보여 줌 (Player.tsx). 같은 언어 → 다른 언어 → 홈 순서. 2일 지난 것은 제외
    const en = new URL(request.url).pathname.startsWith("/en/");
    const fresh = [];
    for (const req of await cache.keys()) {
      const res = await cache.match(req);
      if (res && isFresh(res)) fresh.push([new URL(req.url).pathname, res]);
    }
    const pick =
      fresh.find(([p]) => /\/works\/\d+\/$/.test(p) && p.startsWith("/en/") === en) ||
      fresh.find(([p]) => /\/works\/\d+\/$/.test(p)) ||
      fresh.find(([p]) => p === (en ? "/en/" : "/"));
    return pick ? pick[1] : Response.error();
  }
}

/** 캐시 먼저, 없으면 네트워크 (바뀌지 않는 파일) */
async function cacheFirst(request) {
  const cache = await caches.open(ASSETS);
  const hit = await match(cache, request);
  if (hit) return hit;
  const res = await fetch(request);
  await put(cache, request, res);
  return res;
}

/** 캐시를 바로 주고 뒤에서 갱신 (이미지 등) — 갱신될 때 저장 시각도 새로 붙음 */
async function staleWhileRevalidate(event) {
  const cache = await caches.open(ASSETS);
  const hit = await match(cache, event.request);
  const fresh = fetch(event.request)
    .then(async (res) => {
      await put(cache, event.request, res);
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

  if (request.mode === "navigate") {
    event.waitUntil(sweep());
    return event.respondWith(networkFirst(request));
  }
  if (url.pathname.startsWith("/_next/static/")) return event.respondWith(cacheFirst(request));
  if (/^\/(works|thumbs|img|og|related)\//.test(url.pathname) || /\.(png|jpe?g|webp|svg|ico|woff2?)$/.test(url.pathname))
    return event.respondWith(staleWhileRevalidate(event));
  // 나머지(사이트맵 등)는 브라우저 기본 동작
});

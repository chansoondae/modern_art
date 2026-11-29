# 모던 아트의 탄생 — 모바일 도슨트 (국문/영문)

국립중앙박물관 「모던 아트의 탄생: 스위스 쿤스트하우스 취리히 소장품 특별전」
(2026.11.27 – 2027.4.18 · 특별전시실 1) 출품작 85점을 위한 모바일 도슨트 웹페이지입니다.
전시장에서 휴대폰으로 보는 것을 기준으로 만들었습니다.

## 화면 구성

**첫 화면은 도슨트 플레이어입니다.**

| 영역 | 내용 |
|---|---|
| 헤더 (상단 고정) | 전시 로고(누르면 전시 소개), KO/EN 전환, ☰ 전체 메뉴, 전체 진행률 바 |
| 챕터 슬라이드 | 프롤로그 · 1–6부 칩. 지금 챕터가 강조되고 가운데로 이동. 누르면 그 챕터 첫 작품으로 |
| 작품 슬라이드 | 지금 챕터의 작품 썸네일과 번호. 누르면 그 작품으로 바로 이동 |
| 작품 | 이미지(가로 폭에 맞춰 원래 비율, 아주 긴 작품은 화면 높이 72%까지) → 번호 카드(No. · ★주요작 · 제목 · 원제 · 작가) |
| 도슨트 | 해설 본문 → "이렇게 보세요" 감상 포인트 → 재질·소장처·작가 → 다음 작품 미리보기 |
| 하단 바 (고정) | 이전 작품 · ▶ 도슨트 듣기 · 다음 작품 |
| 재생 중 미니 바 | 재생하는 동안만 하단 바 위에 떠오름: 진행률(문장 n/전체) · 속도 · 이어 듣기 |

- **도슨트 듣기**: 브라우저 내장 음성 합성으로 읽습니다. 읽는 문단을 강조하고 화면 가운데로 스크롤합니다.
- **속도**: 재생 중 미니 바에서 0.8 / 1.0 / 1.2 / 1.4 선택. 바꾸면 그 작품을 처음부터 새 속도로 읽습니다.
- **이어 듣기**: 재생 중 미니 바의 버튼. 켜 두면 한 작품이 끝난 뒤 다음 작품을 이어서 읽습니다.
- **넘기기**: 좌우 스와이프, 키보드 ← →, 하단 이전·다음, 챕터·작품 슬라이드.

**전체 메뉴(☰)** — 탭 3개
- 작품 목록: 검색(작가·작품명·번호), ★ 주요작 필터, 섹션 바로가기, 섹션 소개문, "보는 중" 표시
- 전시 소개: 포스터 타이틀, 모네 〈디에프의 절벽〉, "1번부터 감상 시작", 전시 구성, 쿤스트하우스 취리히
- 관람 안내: 기간·장소·교통·관람 시간·관람료, 주최·주관, 공식 홈페이지 링크, 출처 안내

**주소와 기억**
- 작품마다 고유 주소: 국문 `/works/14/`, 영문 `/en/works/14/` · 홈 `/`, `/en/`
- `#works` `#about` `#info`를 붙이면 메뉴 탭이 바로 열림 · 예전 주소 `/#no-14`, `?lang=en`도 새 주소로 바뀌어 열림
- 휴대폰 '뒤로'로 메뉴를 닫을 수 있습니다.
- 마지막으로 본 작품과 언어를 기기에 기억합니다. 첫 방문 때는 전시 소개가 먼저 열립니다.
- **첫 방문 사용법 안내**: 전시 소개를 닫으면 화면을 어둡게 하고 ① ▶ 도슨트 듣기 ② 챕터·작품 슬라이드 ③ 🎧 듣기 설정을 차례로 밝혀 설명합니다(`app/Tour.tsx`). 한 번 보면 다시 뜨지 않으며, `/?tour=1`로 다시 볼 수 있습니다.

## 실행

```bash
npm install
npm run dev        # http://localhost:3000
```

배포용 정적 파일 만들기:

```bash
NEXT_PUBLIC_SITE_URL=https://배포도메인 npm run build   # → out/ 폴더
```

- `out/` 폴더를 그대로 정적 호스팅(Netlify, Vercel, S3, GitHub Pages 등)에 올리면 됩니다. 페이지는 `works/14/index.html` 형식으로 만들어집니다.
- **`NEXT_PUBLIC_SITE_URL`은 꼭 지정하세요.** canonical 주소, 사이트맵, robots.txt, 공유 미리보기 이미지(og:image)의 절대 주소에 쓰입니다. 빠뜨리면 모두 `localhost`로 만들어집니다.

> **주의**
> - 개발 서버를 켠 채 `npm run build`를 하면 `.next` 캐시가 덮어써져 오류가 납니다. 빌드 전에 개발 서버를 끄세요.
> - 빌드할 때 Google Fonts(Noto Sans KR · Montserrat · Bitter)를 내려받습니다. `next/font` 오류가 나면 다시 빌드해 보세요.

## 폴더 구조

```
app/
  (ko)/           국문 페이지: layout.tsx(lang="ko"), page.tsx(홈 /), works/[no]/page.tsx(/works/14/)
  (en)/           영문 페이지: layout.tsx(lang="en"), en/page.tsx(/en/), en/works/[no]/page.tsx(/en/works/14/)
  RootShell.tsx   html 뼈대 · 글꼴 · 공통 메타데이터 · GA4 · GTM
  robots.ts, sitemap.ts   robots.txt, sitemap.xml (국문·영문 172페이지, hreflang · 이미지 포함)
  lib/seo.ts      페이지별 제목·설명·canonical·hreflang·OG·Twitter, 구조화 데이터(JSON-LD)
  lib/pages.tsx   홈·작품 페이지 공통 구성
  lib/paths.ts    주소 규칙 (/works/14/, /en/works/14/)
  lib/images.ts   public/works/ 이미지를 작품 번호와 연결하고 가로·세로 크기를 읽음 (빌드 시점)
  Player.tsx      헤더 · 챕터/작품 슬라이드 · 도슨트 플레이어 · 하단 바 · 재생 중 미니 바(속도·이어 듣기)
  Menu.tsx        전체 메뉴 (작품 목록 / 전시 소개 / 관람 안내)
  Tour.tsx        첫 방문 3단계 사용법 안내
  useSpeech.ts    음성 합성 — 문장 단위 재생, 읽는 문단 표시, 읽기용 문장 다듬기
  layout.tsx      글꼴, 메타데이터(제목·공유 미리보기)
  globals.css     전체 스타일
  icon.svg, apple-icon.png   파비콘, 홈 화면 아이콘
  data/
    works.ts      85점 작품 정보 — 전시 공식 홈페이지 국문/영문 표기 그대로
    docent-1.ts   도슨트 해설 No. 1–43
    docent-2.ts   도슨트 해설 No. 44–85
    content.ts    섹션 구성·소개문, 주요작(HIGHLIGHTS), 전시·쿤스트하우스 소개, 관람 안내, 화면 문구(KO/EN)
    types.ts      데이터 타입
scripts/
  make_og.py      공유 미리보기 카드(1200×630) 만들기 → public/og/
  optimize_images.py  작품 이미지 다시 압축 + 160px 썸네일 만들기 → public/thumbs/
app/data/related.ts  해설 아래 ‘함께 보기’: 전시 안 작품 링크, 외부 이미지(public/related/, Wikimedia Commons PD·CC), 저작권 자료는 외부 링크만
public/sw.js      오프라인 캐시(서비스 워커): 한 번 본 페이지·이미지와 썸네일 85개를 기기에 저장. localhost에서는 꺼짐(?sw=1로 시험)
app/global-not-found.tsx  국문·영문 404 화면
public/
  og/home.jpg, og/works/1–85.jpg   공유 미리보기 카드
  img/hero.jpg    전시 소개 화면의 모네 〈디에프의 절벽〉 (포스터에서 잘라 냄)
  img/poster.jpg  공유 미리보기용 포스터
  works/          작품 이미지 01.jpg – 85.jpg
```

## 작품 이미지

`public/works/`에 **작품 번호로 시작하는 파일명**으로 넣으면 자동으로 연결됩니다.

```
01.jpg            ← 현재 형식
073-magritte.webp ← 이렇게 넣어도 인식됨
```

- 지원 형식: `jpg`, `jpeg`, `png`, `webp`
- 같은 번호의 파일이 여러 개면 파일명 순서상 첫 번째를 씁니다.
- 이미지가 없는 작품은 섹션 색의 번호 카드로 표시됩니다.
- 이미지 크기는 빌드 시점에 읽어 자리를 미리 잡습니다. 이미지를 바꾸면 **다시 빌드**해야 배포본에 반영됩니다.
- 현재 85점 모두 들어 있습니다. 긴 변이 600px 안팎인 이미지(주로 No. 48–85)는 고해상도 화면에서 다소 흐릴 수 있어, 원본을 받으면 교체를 권장합니다. No. 14는 포스터에서 잘라 낸 이미지입니다.
- 작품 이미지의 저작권은 작가와 소장처(쿤스트하우스 취리히)에 있습니다. 피카소·마그리트·달리·자코메티 등 저작권 보호 기간 중인 작품이 많으니, 공개 전에 주최 측 사용 허락 범위를 확인하세요.

## 내용 수정하기

### 작품 정보: `app/data/works.ts`
```ts
{ no: 14, sec: "sub02",
  artist: { ko: "클로드 모네", en: "Claude Monet" }, life: "1840–1926",
  title: { ko: "디에프의 절벽", en: "The Cliff at Dieppe" },
  date: { ko: "1882", en: "1882" },
  medium: { ko: "캔버스에 유화", en: "Oil on canvas" },
  credit: { ko: "쿤스트하우스 취리히, …", en: "Kunsthaus Zürich, …" } }
```

### 도슨트 해설: `app/data/docent-1.ts`, `docent-2.ts`
```ts
14: {
  ko: { t: ["문단 1", "문단 2"], look: "이렇게 보세요 한 줄" },
  en: { t: ["Paragraph 1", "Paragraph 2"], look: "How to look" },
},
```

### 섹션·주요작·안내 문구: `app/data/content.ts`
- `SECTIONS`: 챕터 이름·색·번호 범위(`from`–`to`)·소개문
- `HIGHLIGHTS`: ★ 주요작 번호
- `I18N.ko` / `I18N.en`: 화면 문구, 전시·쿤스트하우스 소개, 관람 안내(`infoRows`), 주최·주관(`org`), 하단 출처(`footer`)

## 오디오 도슨트

브라우저 내장 음성 합성(Web Speech API)을 씁니다. 별도의 음성 파일은 없습니다.

- 문장 단위로 나눠 차례로 읽습니다. 크롬이 긴 문장을 약 15초 뒤에 끊는 문제를 피하고, 읽는 문단을 표시하기 위해서입니다.
- 화면 글은 그대로 두고, 읽을 때만 〈〉·따옴표 등 기호를 다듬습니다 (`useSpeech.ts`의 `forSpeech`).
- 국문은 `ko-KR`, 영문은 `en-US` 음성으로 읽습니다. 아이폰의 Yuna, Google 음성 등 고품질 음성을 우선 고릅니다. 음질은 기기마다 다릅니다.

## 자료 출처와 주의사항

- **작품 정보:** 전시 공식 홈페이지(모던아트의탄생.com) 국문/영문 작품 정보를 그대로 따랐습니다.
- **섹션 소개문·도슨트 해설:** 공식 해설과 쿤스트하우스 취리히 자료의 사실 정보를 바탕으로 이 페이지를 위해 새로 쓴 글입니다. 공개 전 검토를 권장합니다.
- **★ 주요작:** 편집 기준의 추천입니다.
- **관람 정보:** 관람 시간·요금은 확정 정보가 없어 "공식 안내 확인"으로 두었습니다. 확정되면 `content.ts`의 `infoRows`를 수정하세요.

## SEO · 공유 미리보기

- **작품별 페이지 170개 + 홈 2개**를 미리 만들어, 검색엔진이 작품 해설을 그대로 읽습니다. 화면 안에서 작품을 넘기면 주소도 그 작품의 페이지로 바뀝니다.
- 페이지마다: 제목(`작품명 — 작가 | 모던 아트의 탄생`), 설명(해설 첫 문단), canonical, 국문/영문 hreflang, `<html lang>`.
- 이동 버튼(챕터·작품 슬라이드, 이전·다음, 다음 작품, 메뉴 목록, KO/EN)은 모두 실제 링크라 검색엔진이 따라갈 수 있습니다.
- 구조화 데이터(JSON-LD): 홈은 `WebSite` + `ExhibitionEvent`(기간·장소·주최), 작품은 `VisualArtwork`(작가·제작연도·재질·소장처·이미지) + `BreadcrumbList`.
- **공유 미리보기(OG·Twitter)**: 작품마다 1200×630 카드(작품 이미지 + 번호·제목·작가·전시명)를 첫 이미지로, 작품 원본을 두 번째로 넣었습니다. 카카오톡·페이스북·X에서 잘리지 않습니다.
  - 새 작품 이미지를 넣으면 먼저 `python3 scripts/optimize_images.py`(압축·썸네일), 그다음 카드를 다시 만드세요.
  - 카드 다시 만들기: `python3 scripts/make_og.py` (일부만: `python3 scripts/make_og.py 14 73`). 작품 이미지나 제목을 바꾸면 실행하세요.
- 배포 후: Google Search Console에 사이트를 등록하고 `사이트맵 → https://도메인/sitemap.xml`을 제출하세요. 카카오톡 미리보기가 예전 것으로 남으면 [카카오 공유 디버거](https://developers.kakao.com/tool/debugger/sharing)에서 캐시를 지우세요.

## 방문 분석 (Google Analytics 4 · Tag Manager)

`app/layout.tsx`에 두 가지가 설치되어 있습니다.
- **Google Analytics 4** `G-48NFL60JRC` (스트림 ID 16439047417) — gtag.js로 직접 연결. 아래 이벤트가 바로 GA4로 들어갑니다.
- **Google Tag Manager** `GTM-P3G9WX3J` — 추가 태그용. GTM 안에 GA4 태그를 또 만들면 **중복 집계**되니 만들지 마세요.

작품 이동은 주소의 `#no-14` 부분만 바뀌므로, 작품별 집계는 아래 이벤트로 합니다 (`app/Player.tsx`의 `track`).

| 이벤트 | 시점 | 매개변수 |
|---|---|---|
| `work_view` | 작품 화면이 열릴 때 | `work_no`, `work_title`, `artist`, `section`, `lang` |
| `docent_play` | ▶ 도슨트 듣기 | `work_no`, `lang`, `rate`, `autoplay` |
| `docent_pause` | 재생 중 일시 정지 | `work_no`, `lang` |
| `docent_complete` | 한 작품 해설을 끝까지 들음 | `work_no`, `lang`, `rate` |

### GA4에서 한 번 설정
관리 → 맞춤 정의 → **맞춤 측정기준 만들기**(범위: 이벤트): `work_no`, `work_title`, `artist`, `section`, `lang`, `rate`
등록한 뒤부터 쌓인 데이터만 보고서에 나뉘어 보입니다. 이벤트 자체는 지금도 수집됩니다.

### 보고서 보는 법 (탐색 → 자유 형식)
| 알고 싶은 것 | 설정 |
|---|---|
| 많이 본 작품 | 필터 `이벤트 이름 = work_view`, 행 `work_title`, 값 `이벤트 수` |
| 많이 들은 해설 | 필터 `docent_play`, 행 `work_title` |
| 끝까지 듣는 비율 | 작품별 `docent_complete` 수 ÷ `docent_play` 수 |
| 언제 많이 재생하나 | 필터 `docent_play`, 행 `시간`(또는 `요일`·`날짜`) |
| 국문/영문 비율 | 행 `lang` |

실시간 확인: GA4 → 보고서 → **실시간**에서 휴대폰으로 접속해 작품을 넘기면 `work_view`가 바로 보입니다.

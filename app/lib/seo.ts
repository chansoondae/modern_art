import type { Metadata } from "next";
import { DOCENT, SECTIONS, WORKS, secOf, type Lang } from "../data";
import { loadImages } from "./images";
import { homePath, workPath } from "./paths";

/**
 * 배포 주소 — 빌드할 때 NEXT_PUBLIC_SITE_URL 로 지정하세요.
 * 예) NEXT_PUBLIC_SITE_URL=https://modernart.example.com npm run build
 * 지정하지 않으면 canonical·사이트맵·공유 미리보기 주소가 localhost 로 만들어집니다.
 */
function resolveSiteUrl() {
  const env = process.env;
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL;
  // Vercel: 운영 배포는 운영 도메인(연결한 도메인 포함), 미리보기 배포는 그 배포 주소
  if (env.VERCEL_ENV === "production" && env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (env.VERCEL_BRANCH_URL || env.VERCEL_URL) return `https://${env.VERCEL_BRANCH_URL || env.VERCEL_URL}`;
  // Netlify: 운영은 URL, 미리보기는 DEPLOY_PRIME_URL
  if (env.NETLIFY) return (env.CONTEXT === "production" ? env.URL : env.DEPLOY_PRIME_URL) || env.URL || "";
  // Cloudflare Pages
  if (env.CF_PAGES_URL) return env.CF_PAGES_URL;
  return "";
}

const resolved = resolveSiteUrl();
if (!resolved && process.env.NODE_ENV === "production") {
  console.warn("\n⚠ NEXT_PUBLIC_SITE_URL이 없어 공유 미리보기(og:image)·canonical 주소가 localhost로 만들어집니다.\n");
}
export const SITE_URL = (resolved || "http://localhost:3000").replace(/\/+$/, "");
export const abs = (p: string) => `${SITE_URL}${p}`;

const NAME = { ko: "모던 아트의 탄생", en: "Modern Art in Times of Change" };
const SUB = { ko: "스위스 쿤스트하우스 취리히 소장품 특별전", en: "Masterpieces from Kunsthaus Zürich" };
const LOCALE = { ko: "ko_KR", en: "en_US" };

/** 설명문용: 문장 단위로 잘라 길이 제한 안에 담기 */
function clip(text: string, max: number) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const end = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("다. "), cut.lastIndexOf("."));
  return end > max * 0.5 ? cut.slice(0, end + 1) : cut.replace(/\s+\S*$/, "") + "…";
}

function alternates(ko: string, en: string, lang: Lang): Metadata["alternates"] {
  return {
    canonical: lang === "ko" ? ko : en,
    languages: { ko, en, "x-default": ko },
  };
}

/* ───────── 홈 (전시 소개) ───────── */
export function homeMetadata(lang: Lang): Metadata {
  const title =
    lang === "ko"
      ? "모던 아트의 탄생 | 쿤스트하우스 취리히 소장품 특별전 모바일 도슨트"
      : "Modern Art in Times of Change | Kunsthaus Zürich Mobile Audio Guide";
  const description =
    lang === "ko"
      ? "국립중앙박물관 특별전 「모던 아트의 탄생」(2026.11.27–2027.4.18) 출품작 85점의 작품 해설과 오디오 도슨트. 모네·호들러·뭉크·피카소·칸딘스키·마그리트·자코메티 등 쿤스트하우스 취리히 소장품을 휴대폰으로 감상하세요."
      : "Audio guide and commentary for all 85 works in 'Modern Art in Times of Change' at the National Museum of Korea (27 Nov 2026 – 18 Apr 2027): Monet, Hodler, Munch, Picasso, Kandinsky, Magritte, Giacometti and more from Kunsthaus Zürich.";
  return {
    title: { absolute: title },
    description,
    alternates: alternates("/", "/en/", lang),
    openGraph: {
      type: "website",
      siteName: NAME[lang],
      locale: LOCALE[lang],
      alternateLocale: LOCALE[lang === "ko" ? "en" : "ko"],
      url: homePath(lang),
      title,
      description,
      images: [
        { url: "/og/home.jpg", width: 1200, height: 630, type: "image/jpeg", alt: `${NAME[lang]} — ${SUB[lang]} · 2026.11.27–2027.4.18` },
        { url: "/img/poster.jpg", width: 720, height: 888, type: "image/jpeg", alt: `${NAME[lang]} 포스터` },
      ],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: "/og/home.jpg", alt: `${NAME[lang]} — ${SUB[lang]}` }] },
  };
}

/* ───────── 작품 페이지 ───────── */
export function workMetadata(lang: Lang, no: number): Metadata {
  const w = WORKS[no - 1];
  const sec = secOf(w.sec)[lang];
  const img = loadImages()[no];
  const title = `${w.title[lang]} — ${w.artist[lang]} | ${NAME[lang]}`;
  const lead =
    lang === "ko"
      ? `${w.artist.ko} 〈${w.title.ko}〉(${w.date.ko}) 도슨트 해설. `
      : `${w.artist.en}, ${w.title.en} (${w.date.en}) — audio guide. `;
  const description = clip(lead + DOCENT[no][lang].t[0], 155);
  // 공유 카드(1200×630, scripts/make_og.py가 만듦)를 먼저, 작품 원본 이미지를 두 번째로
  const card = { url: `/og/works/${no}.jpg`, width: 1200, height: 630, type: "image/jpeg", alt: `No. ${no} ${w.artist[lang]}, ${w.title[lang]} — ${NAME[lang]}` };
  const original = img ? [{ url: img.src, width: img.w, height: img.h, type: "image/jpeg", alt: `${w.artist[lang]}, ${w.title[lang]} (${w.date[lang]})` }] : [];
  return {
    title: { absolute: title },
    description,
    alternates: alternates(workPath("ko", no), workPath("en", no), lang),
    openGraph: {
      type: "article",
      siteName: NAME[lang],
      locale: LOCALE[lang],
      alternateLocale: LOCALE[lang === "ko" ? "en" : "ko"],
      url: workPath(lang, no),
      title,
      description,
      section: `${sec.label} · ${sec.title}`,
      images: [card, ...original],
      authors: [w.artist[lang]],
      tags: [w.artist[lang], w.artist[lang === "ko" ? "en" : "ko"], sec.title, NAME[lang], "Kunsthaus Zürich"],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: card.url, alt: card.alt }] },
  };
}

/* ───────── 구조화 데이터 (JSON-LD) ───────── */
const MUSEUM = {
  "@type": "Museum",
  name: "국립중앙박물관",
  alternateName: "National Museum of Korea",
  url: "https://www.museum.go.kr",
  address: {
    "@type": "PostalAddress",
    streetAddress: "서빙고로 137",
    addressLocality: "용산구",
    addressRegion: "서울특별시",
    postalCode: "04383",
    addressCountry: "KR",
  },
};

function exhibition(lang: Lang) {
  return {
    "@type": "ExhibitionEvent",
    "@id": abs("/#exhibition"),
    name: lang === "ko" ? "모던 아트의 탄생: 스위스 쿤스트하우스 취리히 소장품 특별전" : "Modern Art in Times of Change: Masterpieces from Kunsthaus Zürich",
    alternateName: lang === "ko" ? "Modern Art in Times of Change" : "모던 아트의 탄생",
    startDate: "2026-11-27",
    endDate: "2027-04-18",
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { ...MUSEUM, name: lang === "ko" ? "국립중앙박물관 특별전시실 1" : "National Museum of Korea, Special Exhibition Gallery 1" },
    organizer: [
      { "@type": "Organization", name: lang === "ko" ? "국립중앙박물관" : "National Museum of Korea", url: "https://www.museum.go.kr" },
      { "@type": "Organization", name: "Kunsthaus Zürich", url: "https://www.kunsthaus.ch" },
      { "@type": "Organization", name: lang === "ko" ? "서울신문" : "The Seoul Shinmun" },
    ],
    image: abs("/img/poster.jpg"),
    url: abs(homePath(lang)),
    inLanguage: lang,
  };
}

export function homeJsonLd(lang: Lang) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": abs("/#website"),
        name: NAME[lang],
        url: abs(homePath(lang)),
        inLanguage: lang,
      },
      {
        ...exhibition(lang),
        description: homeMetadata(lang).description,
        workFeatured: WORKS.map((w) => ({ "@type": "VisualArtwork", name: w.title[lang], url: abs(workPath(lang, w.no)) })),
      },
    ],
  };
}

export function workJsonLd(lang: Lang, no: number) {
  const w = WORKS[no - 1];
  const s = secOf(w.sec);
  const img = loadImages()[no];
  const [birth, death] = w.life.split("–");
  const sculpture = /청동|Bronze|목재|Wood\b|Wood,|광택/.test(w.medium.ko + w.medium.en) && !/캔버스|canvas/i.test(w.medium.en);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VisualArtwork",
        "@id": abs(workPath(lang, no)) + "#artwork",
        name: w.title[lang],
        alternateName: w.title[lang === "ko" ? "en" : "ko"],
        creator: { "@type": "Person", name: w.artist[lang], alternateName: w.artist[lang === "ko" ? "en" : "ko"], birthDate: birth, deathDate: death },
        dateCreated: w.date.en,
        artMedium: w.medium[lang],
        artform: sculpture ? (lang === "ko" ? "조각" : "Sculpture") : lang === "ko" ? "회화" : "Painting",
        creditText: w.credit[lang],
        ...(img ? { image: abs(img.src) } : {}),
        description: DOCENT[no][lang].t.join(" "),
        url: abs(workPath(lang, no)),
        inLanguage: lang,
        subjectOf: { "@id": abs("/#exhibition") },
      },
      exhibition(lang),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: NAME[lang], item: abs(homePath(lang)) },
          { "@type": "ListItem", position: 2, name: `${s[lang].label} · ${s[lang].title}`, item: abs(workPath(lang, s.from)) },
          { "@type": "ListItem", position: 3, name: w.title[lang], item: abs(workPath(lang, no)) },
        ],
      },
    ],
  };
}

/** <script type="application/ld+json"> 안전하게 넣기 */
export const ldJson = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });

export const ALL_WORK_NOS = WORKS.map((w) => w.no);
export { SECTIONS };

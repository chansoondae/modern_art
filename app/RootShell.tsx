import type { Metadata, Viewport } from "next";
import { Bitter, Montserrat, Noto_Sans_KR } from "next/font/google";
import Script from "next/script";
import type { Lang } from "./data";
import { SITE_URL } from "./lib/seo";
import "./globals.css";

// 실제로 쓰는 굵기만 (500은 4곳뿐이라 400으로 합침) — 첫 방문 글꼴 용량을 줄이기 위함
const sans = Noto_Sans_KR({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--font-sans", display: "swap" });
const geo = Montserrat({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-geo", display: "swap" });
const serif = Bitter({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

// Google Tag Manager 컨테이너 ID
const GTM_ID = "GTM-P3G9WX3J";
// Google Analytics 4 측정 ID (스트림 ID 16439047417)
const GA_ID = "G-48NFL60JRC";

/** 모든 페이지 공통 메타데이터 — 페이지별 제목·설명·canonical은 각 page.tsx에서 덮어씀 */
export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "모던 아트의 탄생",
  authors: [{ name: "모던 아트의 탄생 모바일 도슨트" }],
  keywords: [
    "모던 아트의 탄생",
    "쿤스트하우스 취리히",
    "국립중앙박물관 특별전",
    "도슨트",
    "오디오 가이드",
    "Kunsthaus Zürich",
    "Modern Art in Times of Change",
    "모네",
    "호들러",
    "뭉크",
    "피카소",
    "자코메티",
  ],
  robots: { index: true, follow: true, "max-image-preview": "large" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#151513" },
  ],
};

/** 국문(lang="ko")·영문(lang="en") 루트 레이아웃이 함께 쓰는 html 뼈대 */
export default function RootShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${sans.variable} ${geo.variable} ${serif.variable}`} suppressHydrationWarning>
      <body>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {children}
        {/* Google Analytics 4 (gtag.js) — 작품 조회·도슨트 재생 이벤트는 Player.tsx의 track()이 보냄 */}
        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
        {/* 화면 모드·글자 크기를 그리기 전에 적용 (어두운 모드에서 흰 화면이 번쩍이지 않도록). 값은 Player의 설정에서 저장 */}
        <Script id="prefs" strategy="beforeInteractive">
          {`(function(){try{var d=document.documentElement,t=localStorage.getItem('ma-theme')||'system',f=localStorage.getItem('ma-font');d.dataset.theme=(t==='dark'||(t==='system'&&matchMedia('(prefers-color-scheme: dark)').matches))?'dark':'light';if(f==='l'||f==='xl')d.dataset.font=f;}catch(e){}})();`}
        </Script>
        {/* gtag 함수를 먼저 만들어 두어, 스크립트가 늦게 와도 첫 작품 조회 이벤트가 대기열에 쌓이도록 */}
        <Script id="ga4" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        {/* Google Tag Manager — 추가 태그용 컨테이너 */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* 오프라인 캐시(public/sw.js) — 개발 중(localhost)에는 꺼 둠. 시험하려면 주소에 ?sw=1 */}
        <Script id="sw" strategy="afterInteractive">
          {`if('serviceWorker' in navigator&&(!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname)||/[?&]sw=1/.test(location.search))){var r=function(){navigator.serviceWorker.register('/sw.js').catch(function(){});};if(document.readyState==='complete')r();else window.addEventListener('load',r);}`}
        </Script>
      </body>
    </html>
  );
}

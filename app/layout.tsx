import type { Metadata, Viewport } from "next";
import { Bitter, Montserrat, Noto_Sans_KR } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const sans = Noto_Sans_KR({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-sans", display: "swap" });
const geo = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-geo", display: "swap" });
const serif = Bitter({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

// 공유 미리보기(og:image)는 절대 주소가 필요합니다. 배포 도메인을 NEXT_PUBLIC_SITE_URL 환경변수로 지정하세요.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

// Google Tag Manager 컨테이너 ID
const GTM_ID = "GTM-P3G9WX3J";
// Google Analytics 4 측정 ID (스트림 ID 16439047417)
const GA_ID = "G-48NFL60JRC";

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: "모던 아트의 탄생 · 도슨트 | Modern Art in Times of Change",
  description:
    "국립중앙박물관 「모던 아트의 탄생: 스위스 쿤스트하우스 취리히 소장품 특별전」(2026.11.27–2027.4.18) 출품작 85점 국문·영문 모바일 도슨트",
  openGraph: {
    title: "모던 아트의 탄생 · 모바일 도슨트",
    description: "스위스 쿤스트하우스 취리히 소장품 특별전 · 2026.11.27 – 2027.4.18 · 국립중앙박물관 특별전시실 1",
    images: ["/img/poster.jpg"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbfaf7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${sans.variable} ${geo.variable} ${serif.variable}`}>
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
        {/* gtag 함수를 먼저 만들어 두어, 스크립트가 늦게 와도 첫 작품 조회 이벤트가 대기열에 쌓이도록 */}
        <Script id="ga4" strategy="beforeInteractive">
          {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
        </Script>
        {/* Google Tag Manager — 추가 태그용 컨테이너 */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Bitter, Montserrat, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const sans = Noto_Sans_KR({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-sans", display: "swap" });
const geo = Montserrat({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-geo", display: "swap" });
const serif = Bitter({ subsets: ["latin"], weight: ["600", "700"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

// 공유 미리보기(og:image)는 절대 주소가 필요합니다. 배포 도메인을 NEXT_PUBLIC_SITE_URL 환경변수로 지정하세요.
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;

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
      <body>{children}</body>
    </html>
  );
}

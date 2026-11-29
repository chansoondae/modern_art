import type { MetadataRoute } from "next";
import { HIGHLIGHTS, WORKS } from "./data";
import { loadImages } from "./lib/images";
import { homePath, workPath } from "./lib/paths";
import { abs } from "./lib/seo";

export const dynamic = "force-static";

/** 국문·영문 홈과 작품 85점 × 2개 언어, 각 페이지에 상대 언어 주소(hreflang)와 작품 이미지 포함 */
export default function sitemap(): MetadataRoute.Sitemap {
  const images = loadImages();
  const lastModified = new Date();
  const home = (["ko", "en"] as const).map((lang) => ({
    url: abs(homePath(lang)),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: lang === "ko" ? 1 : 0.9,
    alternates: { languages: { ko: abs(homePath("ko")), en: abs(homePath("en")) } },
    images: [abs("/img/poster.jpg")],
  }));
  const works = WORKS.flatMap((w) =>
    (["ko", "en"] as const).map((lang) => ({
      url: abs(workPath(lang, w.no)),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: HIGHLIGHTS.has(w.no) ? 0.8 : 0.6,
      alternates: { languages: { ko: abs(workPath("ko", w.no)), en: abs(workPath("en", w.no)) } },
      ...(images[w.no] ? { images: [abs(images[w.no].src)] } : {}),
    })),
  );
  return [...home, ...works];
}

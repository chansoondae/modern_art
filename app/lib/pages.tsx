import Player from "../Player";
import type { Lang } from "../data";
import { loadImages } from "./images";
import { ALL_WORK_NOS, homeJsonLd, ldJson, workJsonLd } from "./seo";

/** 홈: 전시 소개가 열린 상태로 미리 그려 검색엔진이 전시 정보를 읽을 수 있게 함 */
export function HomePage({ lang }: { lang: Lang }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(homeJsonLd(lang))} />
      <Player images={loadImages()} initialNo={1} initialLang={lang} home />
    </>
  );
}

/** 작품 페이지: 해당 작품의 해설이 HTML에 그대로 들어감 */
export function WorkPage({ lang, no }: { lang: Lang; no: number }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ldJson(workJsonLd(lang, no))} />
      <Player images={loadImages()} initialNo={no} initialLang={lang} />
    </>
  );
}

export const workParams = () => ALL_WORK_NOS.map((no) => ({ no: String(no) }));
export const toNo = (s: string) => {
  const n = Number(s);
  return Number.isInteger(n) && n >= 1 && n <= ALL_WORK_NOS.length ? n : 1;
};

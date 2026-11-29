import type { Lang } from "../data";

/** 페이지 주소 규칙 — 국문은 /works/14/, 영문은 /en/works/14/ (정적 호스팅을 위해 끝에 / ) */
export const homePath = (lang: Lang) => (lang === "en" ? "/en/" : "/");
export const workPath = (lang: Lang, no: number) => `${lang === "en" ? "/en" : ""}/works/${no}/`;

/** 주소에서 언어·작품 번호 읽기 */
export function parsePath(pathname: string): { lang: Lang; no: number | null } {
  const lang: Lang = /^\/en(\/|$)/.test(pathname) ? "en" : "ko";
  const m = pathname.match(/\/works\/(\d+)\/?$/);
  return { lang, no: m ? Number(m[1]) : null };
}

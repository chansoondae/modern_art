import type { Metadata } from "next";
import RootShell, { viewport } from "./RootShell";

export { viewport };
export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다 · Page not found | 모던 아트의 탄생",
  robots: { index: false, follow: true },
};

/** 없는 주소(404) — 국문·영문을 함께 보여 주고 처음 화면·작품 목록으로 안내 */
export default function GlobalNotFound() {
  return (
    <RootShell lang="ko">
      <main className="nf">
        <a className="nf-brand" href="/">
          <b>모던 아트의 탄생</b>
          <span>
            Modern Art <i>in Times of Change</i>
          </span>
        </a>
        <p className="nf-code">404</p>
        <h1>페이지를 찾을 수 없습니다</h1>
        <p>주소가 바뀌었거나 잘못 입력되었을 수 있습니다.</p>
        <p className="nf-en" lang="en">
          This page could not be found. The address may have changed or been mistyped.
        </p>
        <div className="nf-actions">
          <a className="nf-main" href="/">
            처음으로 <small lang="en">Home</small>
          </a>
          <a href="/#works">
            작품 목록 <small lang="en">All works</small>
          </a>
          <a href="/en/" lang="en">
            English guide
          </a>
        </div>
      </main>
    </RootShell>
  );
}

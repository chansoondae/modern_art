"use client";

import { useCallback, useEffect, useLayoutEffect, useState } from "react";
import type { Lang } from "./data";

/** 첫 방문 3단계 사용법 안내 — 화면을 어둡게 하고 버튼 하나씩 밝혀 말풍선으로 설명 */

type Step = { target: string; round?: boolean; pad: number; title: string; body: string };

const STEPS: Record<Lang, Step[]> = {
  ko: [
    { target: "play", round: true, pad: 8, title: "도슨트 듣기", body: "▶를 누르면 작품 해설을 읽어 드려요. 다시 누르면 멈춥니다." },
    {
      target: "strip",
      pad: 2,
      title: "작품 이동",
      body: "챕터를 누르면 그 챕터로 가고, 그 아래 작품 줄에서 바로 골라 볼 수 있어요. 아래 ⏮ ⏭ 버튼이나 화면을 좌우로 넘겨도 이동해요.",
    },
    { target: "settings", round: true, pad: 6, title: "설정", body: "읽는 속도, 이어 듣기, 어두운 화면, 글자 크기를 여기서 바꿀 수 있어요." },
  ],
  en: [
    { target: "play", round: true, pad: 8, title: "Play the guide", body: "Tap ▶ to hear the commentary. Tap again to pause." },
    {
      target: "strip",
      pad: 2,
      title: "Move between works",
      body: "Tap a chapter to jump to it, then pick a work from the row below. You can also use ⏮ ⏭ at the bottom or swipe the page.",
    },
    { target: "settings", round: true, pad: 6, title: "Settings", body: "Change reading speed, autoplay, dark mode and text size here." },
  ],
};

const UI = {
  ko: { skip: "건너뛰기", next: "다음", done: "시작하기" },
  en: { skip: "Skip", next: "Next", done: "Get started" },
};

type Box = { x: number; y: number; w: number; h: number };

export default function Tour({ lang, start = 0, onDone }: { lang: Lang; start?: number; onDone: () => void }) {
  const steps = STEPS[lang];
  const ui = UI[lang];
  const [i, setI] = useState(Math.min(Math.max(start, 0), STEPS[lang].length - 1));
  const [box, setBox] = useState<Box | null>(null);
  const [anim, setAnim] = useState(false); // 단계 사이 이동할 때만 부드럽게
  const [vw, setVw] = useState(390);
  const [vh, setVh] = useState(844);
  const step = steps[i];

  const measure = useCallback(() => {
    const el = document.querySelector<HTMLElement>(`[data-tour="${step.target}"]`);
    setVw(window.innerWidth);
    setVh(window.innerHeight);
    if (!el) return setBox(null);
    const r = el.getBoundingClientRect();
    setBox({ x: r.left - step.pad, y: r.top - step.pad, w: r.width + step.pad * 2, h: r.height + step.pad * 2 });
  }, [step]);

  // 안내 중에는 맨 위에서, 스크롤 잠금
  useEffect(() => {
    window.scrollTo({ top: 0 });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useLayoutEffect(() => {
    measure();
    const t = setTimeout(measure, 120); // 글꼴·레이아웃이 자리 잡은 뒤 한 번 더
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onDone();
      if (e.key === "Enter" || e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const last = i === steps.length - 1;
  const next = () => {
    if (last) return onDone();
    setAnim(true);
    setI(i + 1);
  };

  // 말풍선 위치: 대상이 화면 아래쪽이면 위에, 위쪽이면 아래에
  const bw = Math.min(320, vw - 32);
  let bubble: React.CSSProperties = { width: bw, left: 16, top: vh / 2 - 80 };
  let arrowX = bw / 2;
  let below = true;
  if (box) {
    const cx = box.x + box.w / 2;
    const left = Math.max(16, Math.min(cx - bw / 2, vw - bw - 16));
    arrowX = Math.max(18, Math.min(cx - left, bw - 18));
    below = box.y + box.h / 2 < vh / 2;
    bubble = below ? { width: bw, left, top: box.y + box.h + 14 } : { width: bw, left, bottom: vh - box.y + 14 };
  }

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label={step.title} onClick={next}>
      {box ? (
        <div
          className={`tour-hole ${anim ? "anim" : ""}`}
          style={{ left: box.x, top: box.y, width: box.w, height: box.h, borderRadius: step.round ? 999 : 14 }}
        />
      ) : (
        <div className="tour-dim" />
      )}
      <div className={`tour-bubble ${below ? "below" : "above"}`} style={bubble} onClick={(e) => e.stopPropagation()}>
        <span className="tour-arrow" style={{ left: arrowX }} aria-hidden />
        <div className="tour-step">
          {i + 1} / {steps.length}
        </div>
        <h2>{step.title}</h2>
        <p>{step.body}</p>
        <div className="tour-actions">
          <button className="tour-skip" onClick={onDone}>
            {ui.skip}
          </button>
          <div className="tour-dots" aria-hidden>
            {steps.map((_, k) => (
              <i key={k} data-on={k === i} />
            ))}
          </div>
          <button className="tour-next" onClick={next} autoFocus>
            {last ? ui.done : ui.next}
          </button>
        </div>
      </div>
    </div>
  );
}

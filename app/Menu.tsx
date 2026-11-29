"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HIGHLIGHTS, I18N, SECTIONS, WORKS, pad, type Lang } from "./data";
import { homePath, workPath } from "./lib/paths";
import type { Img } from "./Player";

type Tab = "works";

type Props = {
  lang: Lang;
  /** 홈 화면에서는 전시 제목이 페이지의 h1 */
  home?: boolean;
  tab: Tab;
  current: number;
  images: Record<number, Img>;
  /** 처음부터 ★ 주요작만 보이게 */
  highlightsOnly?: boolean;
  onTab: (t: Tab) => void;
  onLang: (l: Lang) => void;
  onClose: () => void;
  onSelect: (no: number) => void;
};

function norm(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[\s·.,'’()\-–]/g, "");
}

export default function Menu({ lang, home = false, tab, current, images, highlightsOnly = false, onTab, onLang, onClose, onSelect }: Props) {
  const t = I18N[lang];
  const O: Lang = lang === "ko" ? "en" : "ko";
  const [q, setQ] = useState("");
  const [hl, setHl] = useState(highlightsOnly);
  const bodyRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  // 메뉴 열린 동안 뒤 화면 스크롤 잠금 + ESC로 닫기 (뒤로가기 처리는 Player가 주소 해시로 담당)
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeRef.current();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  // 작품 목록 탭을 열면 지금 보는 작품 위치로
  useEffect(() => {
    if (tab !== "works") return;
    const el = bodyRef.current?.querySelector<HTMLElement>(`[data-no="${current}"]`);
    if (el) el.scrollIntoView({ block: "center" });
    else bodyRef.current?.scrollTo({ top: 0 });
  }, [tab, current]);

  const visible = useMemo(() => {
    const k = norm(q.trim());
    return WORKS.filter((w) => {
      if (hl && !HIGHLIGHTS.has(w.no)) return false;
      if (!k) return true;
      if (/^\d+$/.test(k)) return w.no === Number(k);
      return [w.artist.ko, w.artist.en, w.title.ko, w.title.en].some((f) => norm(f).includes(k));
    });
  }, [q, hl]);
  const filtered = Boolean(q.trim()) || hl;

  const jump = (id: string) => bodyRef.current?.querySelector(`#m-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="menu" role="dialog" aria-modal="true" aria-label={t.menu}>
      <div className="menu-hd">
        <div className="menu-brand">
          <b lang="ko">모던 아트의 탄생</b>
          <span>2026.11.27 – 2027.4.18</span>
        </div>
        <div className="hd-right">
          <div className="lang lang-inv" role="group" aria-label="Language">
            {(["ko", "en"] as Lang[]).map((l) => (
              <a
                key={l}
                href={home ? homePath(l) : workPath(l, current)}
                hrefLang={l}
                lang={l}
                aria-current={lang === l ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onLang(l);
                }}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button className="menu-x" onClick={onClose} aria-label={t.close}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
              <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="menu-body" ref={bodyRef}>
        {/* ───────── 작품 목록 ───────── */}
        {(
          <>
            <div className="m-tools">
              <label className="search">
                <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                  <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <input
                  type="search"
                  inputMode="search"
                  autoComplete="off"
                  placeholder={t.searchPh}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  aria-label={t.searchPh}
                />
                {q && (
                  <button className="clear" onClick={() => setQ("")} aria-label="clear">
                    ×
                  </button>
                )}
              </label>
              <button className="hl-toggle" aria-pressed={hl} onClick={() => setHl(!hl)}>
                {t.highlightShort}
              </button>
            </div>
            <div className="chips">
              {SECTIONS.map((s) => (
                <button
                  key={s.id}
                  className="chip"
                  style={{ "--c": s.color } as React.CSSProperties}
                  onClick={() => {
                    if (filtered) {
                      setQ("");
                      setHl(false);
                      setTimeout(() => jump(s.id), 30);
                    } else jump(s.id);
                  }}
                >
                  <b>{s.mark}</b>
                  {s[lang].title}
                </button>
              ))}
            </div>

            {visible.length === 0 && <p className="empty">{t.empty}</p>}

            {SECTIONS.map((s) => {
              const list = visible.filter((w) => w.sec === s.id);
              if (!list.length) return null;
              return (
                <section key={s.id} id={`m-${s.id}`} className="m-sec" style={{ "--c": s.color } as React.CSSProperties}>
                  <div className="m-sec-hd">
                    <span className="m-mark">{s.mark}</span>
                    <div>
                      <span className="m-label">
                        {s[lang].label} · No. {pad(s.from)}
                        {s.to !== s.from && `–${pad(s.to)}`}
                      </span>
                      <h2>{s[lang].title}</h2>
                      <p className="m-alt" lang={O}>
                        {s[O].title}
                      </p>
                    </div>
                  </div>
                  {!filtered && <p className="m-intro">{s[lang].intro}</p>}
                  <ol className="rows">
                    {list.map((w) => (
                      <li key={w.no}>
                        <a
                          href={workPath(lang, w.no)}
                          className={`row ${w.no === current ? "is-cur" : ""}`}
                          data-no={w.no}
                          onClick={(e) => {
                            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                            e.preventDefault();
                            onSelect(w.no);
                          }}
                          aria-current={w.no === current ? "true" : undefined}
                        >
                          <span className="thumb" aria-hidden>
                            {images[w.no] ? <img src={images[w.no].thumb ?? images[w.no].src} alt="" loading="lazy" decoding="async" /> : <span>{pad(w.no)}</span>}
                          </span>
                          <span className="row-body">
                            <span className="row-title">
                              {HIGHLIGHTS.has(w.no) && <span className="star">★</span>}
                              {w.title[lang]}
                            </span>
                            <span className="row-artist">{w.artist[lang]}</span>
                            <span className="row-meta">
                              No. {pad(w.no)} · {w.date[lang]}
                              {w.no === current && <em>{t.nowViewing}</em>}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </section>
              );
            })}
          </>
        )}

      </div>
    </div>
  );
}


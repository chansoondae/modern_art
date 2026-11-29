"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { HIGHLIGHTS, I18N, SECTIONS, SITE, SITE_LABEL, WORKS, pad, type Lang } from "./data";
import { homePath, workPath } from "./lib/paths";
import type { Img } from "./Player";

type Tab = "works" | "about" | "info";

type Props = {
  lang: Lang;
  /** 홈 화면에서는 전시 제목이 페이지의 h1 */
  home?: boolean;
  tab: Tab;
  current: number;
  images: Record<number, Img>;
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

export default function Menu({ lang, home = false, tab, current, images, onTab, onLang, onClose, onSelect }: Props) {
  const PosterTitle = home ? "h1" : "h2";
  const t = I18N[lang];
  const O: Lang = lang === "ko" ? "en" : "ko";
  const [q, setQ] = useState("");
  const [hl, setHl] = useState(false);
  const [open, setOpen] = useState<Set<string>>(new Set());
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
  const artists = new Set(WORKS.map((w) => w.artist.en)).size;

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

      <div className="tabs" role="tablist">
        {(
          [
            ["works", t.tabWorks],
            ["about", t.tabAbout],
            ["info", t.tabInfo],
          ] as [Tab, string][]
        ).map(([k, label]) => (
          <button key={k} role="tab" aria-selected={tab === k} onClick={() => onTab(k)}>
            {label}
          </button>
        ))}
      </div>

      <div className="menu-body" ref={bodyRef}>
        {/* ───────── 작품 목록 ───────── */}
        {tab === "works" && (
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
              const isOpen = open.has(s.id);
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
                  {!filtered && (
                    <>
                      <p className={`m-intro ${isOpen ? "" : "clamp"}`}>{s[lang].intro}</p>
                      <button
                        className="more"
                        aria-expanded={isOpen}
                        onClick={() => {
                          const n = new Set(open);
                          isOpen ? n.delete(s.id) : n.add(s.id);
                          setOpen(n);
                        }}
                      >
                        {isOpen ? t.less : t.more}
                      </button>
                    </>
                  )}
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
                            {images[w.no] ? <img src={images[w.no].src} alt="" loading="lazy" /> : <span>{pad(w.no)}</span>}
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

        {/* ───────── 전시 소개 ───────── */}
        {tab === "about" && (
          <div className="about">
            <div className="poster">
              <PosterTitle className="p-ko" lang="ko">
                <span>모던 아트의</span>
                <span>탄생</span>
              </PosterTitle>
              <p className="p-en" lang="en">
                <span className="caps">MODERN ART</span>
                <span className="serif">in Times of Change</span>
              </p>
              <div className="p-meta">
                <p className="p-date">
                  <span>2026.11.27.–</span>
                  <span>2027.4.18.</span>
                </p>
                <p className="p-venue">
                  <b>{t.venue}</b>
                  {t.venueEn}
                </p>
              </div>
              <p className="p-kicker">
                {t.heroKicker}
                <i>{t.heroKickerEn}</i>
              </p>
            </div>
            <figure className="p-art">
              <img src="/img/hero.jpg" alt={t.heroCaption} />
              <figcaption>{t.heroCaption}</figcaption>
            </figure>
            <button className="btn-start" onClick={() => onSelect(1)}>
              ▶ {t.startTour}
            </button>
            <div className="stats">
              <div>
                <b>{WORKS.length}</b>
                <span>{t.statWorks}</span>
              </div>
              <div>
                <b>{SECTIONS.length}</b>
                <span>{t.statSections}</span>
              </div>
              <div>
                <b>{artists}</b>
                <span>{t.statArtists}</span>
              </div>
            </div>

            <div className="prose">
              <h3>{t.aboutTitle}</h3>
              {t.aboutBody.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>

            <ol className="toc">
              {SECTIONS.map((s) => (
                <li key={s.id} style={{ "--c": s.color } as React.CSSProperties}>
                  <button
                    onClick={() => {
                      onTab("works");
                      setTimeout(() => jump(s.id), 60);
                    }}
                  >
                    <b>{s.mark}</b>
                    <span>
                      {s[lang].label} · {s[lang].title}
                      <small lang={O}>{s[O].title}</small>
                    </span>
                    <em>
                      {s.to - s.from + 1} {t.works}
                    </em>
                  </button>
                </li>
              ))}
            </ol>

            <div className="kh">
              <h3>
                {t.khTitle}
                <span>{lang === "ko" ? "KUNSTHAUS ZÜRICH" : "쿤스트하우스 취리히"}</span>
              </h3>
              <p>{t.khBody}</p>
              <ul className="kh-facts">
                {t.khFacts.map(([y, d]) => (
                  <li key={y}>
                    <b>{y}</b>
                    {d}
                  </li>
                ))}
              </ul>
              <ul className="kh-points">
                {t.khPoints.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* ───────── 관람 안내 ───────── */}
        {tab === "info" && (
          <div className="info">
            <dl>
              {t.infoRows.map(([k, v]) => (
                <div key={k} className="info-row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <div className="org">
              <h3>{t.orgTitle}</h3>
              {t.org.map(([k, v]) => (
                <p key={k}>
                  <b>{k}</b>
                  <span>{v}</span>
                </p>
              ))}
            </div>
            <a className="site-link" href={`${SITE}${lang === "en" ? "/en" : "/"}`} target="_blank" rel="noopener noreferrer">
              <span>{t.siteLink} ↗</span>
              <span>{SITE_LABEL}</span>
            </a>
            <div className="notes">
              {t.footer.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


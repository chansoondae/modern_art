"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DOCENT, HIGHLIGHTS, I18N, RELATED, SECTIONS, WORKS, pad, secOf, type Lang, type Related, type Work } from "./data";
import { homePath, parsePath, workPath } from "./lib/paths";
import Menu from "./Menu";
import OpenInBrowser, { browserName, detectBrowser, ExternalIcon, type BrowserEnv } from "./OpenInBrowser";
import Tour from "./Tour";
import { forSpeech, sentences, useSpeech, type Seg } from "./useSpeech";

/** src: 원본(가로 800px), thumb: 160px 정사각형 썸네일 (scripts/optimize_images.py) */
export type Img = { src: string; thumb?: string; w?: number; h?: number };

const RATES = [0.8, 1, 1.2, 1.4];

/** 이벤트 보내기: GA4(gtag)로 직접 전송. GTM 쪽에서도 쓸 수 있게 dataLayer에도 남김 */
type GtagWindow = { gtag?: (...args: unknown[]) => void; dataLayer?: Record<string, unknown>[] };
function track(event: string, params: Record<string, unknown> = {}) {
  const w = window as unknown as GtagWindow;
  w.gtag?.("event", event, params);
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event, ...params });
}
type Tab = "works";
const TOTAL = WORKS.length;

type Props = {
  images: Record<number, Img>;
  initialNo?: number;
  initialLang?: Lang;
  /** 홈(/ · /en/): 전시 소개가 열린 상태로 시작 */
  home?: boolean;
};

/** 링크를 누르면 새 페이지를 불러오지 않고 화면 안에서 이동 (새 탭 열기 등 보조키는 그대로) */
const inPage = (fn: () => void) => (e: React.MouseEvent) => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
  e.preventDefault();
  fn();
};

export default function Player({ images, initialNo = 1, initialLang = "ko", home = false }: Props) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [no, setNo] = useState(initialNo);
  const [menu, setMenuState] = useState<Tab | null>(null);
  /** 메뉴를 ★ 주요작 필터가 켜진 상태로 열기 (전시 끝 카드에서) */
  const [menuHl, setMenuHl] = useState(false);
  const menuPushed = useRef(false);
  /* 메뉴 열기/닫기 — 주소 해시(#works)와 함께 움직여 휴대폰 ‘뒤로’로 닫을 수 있음 */
  const menuRef = useRef<Tab | null>(null);
  menuRef.current = menu;
  const setMenu = useCallback((tab: Tab | null) => {
    if (!tab) return;
    const url = `${location.pathname}${location.search}#${tab}`;
    if (!menuRef.current) {
      history.pushState(null, "", url);
      menuPushed.current = true;
    } else history.replaceState(null, "", url);
    setMenuState(tab);
  }, []);
  const closeMenu = useCallback((viaSelect = false) => {
    if (menuPushed.current && !viaSelect) history.back();
    menuPushed.current = false;
    setMenuState(null);
  }, []);
  useEffect(() => {
    const onPop = () => {
      const h = location.hash;
      const tab = h.match(/^#(works|about|info)$/);
      if (tab) return setMenuState("works"); // 예전 주소 #about · #info 도 작품 목록으로
      menuPushed.current = false;
      setMenuState(null);
      const p = parsePath(location.pathname);
      if (p.no && p.no >= 1 && p.no <= TOTAL) setNo(p.no);
      setLang(p.lang);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const [rate, setRate] = useState(1);
  const [autoNext, setAutoNext] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  /* 설정 창 열기/닫기 — 크게 보기처럼 주소 기록(#settings)과 함께 움직여 휴대폰 ‘뒤로’로 닫힘 */
  const settingsPushed = useRef(false);
  const openSettings = useCallback(() => {
    history.pushState(null, "", `${location.pathname}${location.search}#settings`);
    settingsPushed.current = true;
    setSettingsOpen(true);
  }, []);
  const closeSettings = useCallback(() => {
    if (settingsPushed.current) {
      settingsPushed.current = false;
      history.back(); // popstate에서 닫힘
    } else setSettingsOpen(false);
  }, []);
  useEffect(() => {
    const onPop = () => {
      if (location.hash === "#settings") return;
      settingsPushed.current = false;
      setSettingsOpen(false);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  /* 설정 창: 열려 있는 동안 뒤 화면 스크롤 잠금, 닫기 버튼으로 초점. 위쪽(손잡이·제목)을 아래로 끌어 닫기 */
  const settingsX = useRef<HTMLButtonElement>(null);
  const sheetDrag = useRef<{ y: number; dy: number } | null>(null);
  const [sheetY, setSheetY] = useState(0);
  useEffect(() => {
    if (!settingsOpen) return setSheetY(0);
    const opener = document.activeElement as HTMLElement | null;
    settingsX.current?.focus({ preventScroll: true });
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
      opener?.focus?.({ preventScroll: true });
    };
  }, [settingsOpen]);
  const sheetDragHandlers = {
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => {
      if ((e.target as HTMLElement).closest("button")) return;
      sheetDrag.current = { y: e.clientY, dy: 0 };
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => {
      if (!sheetDrag.current) return;
      sheetDrag.current.dy = Math.max(0, e.clientY - sheetDrag.current.y);
      setSheetY(sheetDrag.current.dy);
    },
    onPointerUp: () => {
      const dy = sheetDrag.current?.dy ?? 0;
      sheetDrag.current = null;
      if (dy > 90) closeSettings();
      else setSheetY(0);
    },
    onPointerCancel: () => {
      sheetDrag.current = null;
      setSheetY(0);
    },
  };
  /** 아래 바 줄이기: 아래로 읽어 내려가면 줄고, 위로 올리거나 맨 위·맨 아래에 닿으면 펼침 */
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 80;
        if (y < 80 || atBottom) setCompact(false);
        else if (y > last + 8) setCompact(true);
        else if (y < last - 8) setCompact(false);
        if (Math.abs(y - last) > 8) last = y;
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  /** 화면 모드(기기 설정/밝게/어둡게)와 글자 크기(보통/크게/아주 크게) — RootShell의 prefs 스크립트가 첫 화면에 먼저 적용 */
  const [theme, setTheme] = useState<Theme>("system");
  const [font, setFont] = useState<FontSize>("m");
  const [tour, setTour] = useState(false);
  /** 앱 안 브라우저 등 기능이 모자란 브라우저: 기본 브라우저로 열지 묻는 가운데 창 (저절로 뜨는 건 안드로이드만). ?inapp=1 이면 데스크톱에서도 미리 보기 */
  const [browserEnv, setBrowserEnv] = useState<BrowserEnv | null>(null);
  const [browserAsk, setBrowserAsk] = useState(false);
  useEffect(() => {
    const force = new URLSearchParams(location.search).has("inapp");
    const env = detectBrowser() ?? (force ? { os: "ios" as const, app: "kakao", canOffline: false, canSpeak: true } : null);
    if (!env) return;
    setBrowserEnv(env);
    // 저절로 묻는 건 안드로이드만: 아이폰은 앱 안 브라우저에서도 잘 됨 (설정 > 오프라인의 버튼으로는 열 수 있음)
    if (env.os !== "android" && !force) return;
    let asked = false;
    try {
      asked = !!sessionStorage.getItem("ma-browser-ask");
    } catch {}
    if (asked && !force) return;
    const id = setTimeout(() => setBrowserAsk(true), 300);
    return () => clearTimeout(id);
  }, []);
  const closeBrowserAsk = useCallback(() => {
    setBrowserAsk(false);
    try {
      sessionStorage.setItem("ma-browser-ask", "1");
    } catch {}
  }, []);
  const [toast, setToast] = useState<string | null>(null);
  /** 함께 보기에서 연 외부 이미지 (크게 보기) */
  const [viewer, setViewerState] = useState<ViewItem | null>(null);
  const viewerPushed = useRef(false);
  /* 크게 보기 열기/닫기 — 메뉴처럼 주소 기록(#view)과 함께 움직여 휴대폰 ‘뒤로’로 닫힘 */
  const openViewer = useCallback((r: ViewItem) => {
    history.pushState(null, "", `${location.pathname}${location.search}#view`);
    viewerPushed.current = true;
    setViewerState(r);
  }, []);
  const closeViewer = useCallback(() => {
    // 배경·✕·ESC가 한 번에 겹쳐 불려도 ‘뒤로’는 한 번만
    if (viewerPushed.current) {
      viewerPushed.current = false;
      history.back(); // popstate에서 닫힘
    } else setViewerState(null);
  }, []);
  /** 크게 보기에서 ‘해설 보기’: 크게 보기 기록을 그 작품 주소로 바꿔치기 → ‘뒤로’를 누르면 보던 작품으로 돌아옴 */
  const goFromViewer = useCallback(
    (n: number) => {
      history.replaceState(null, "", workPath(lang, n));
      viewerPushed.current = false;
      setViewerState(null);
      goTo(n);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [lang],
  );
  useEffect(() => {
    const onPop = () => {
      if (location.hash === "#view") return;
      viewerPushed.current = false;
      setViewerState(null);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const pendingPlay = useRef(false);
  const t = I18N[lang];
  const w = WORKS[no - 1];
  const s = secOf(w.sec);
  const O: Lang = lang === "ko" ? "en" : "ko";
  const d = DOCENT[no][lang];

  // 처음 열 때 실제로 보여 줄 작품 번호 — 그 전의 기본값(1번) 조회는 집계하지 않기 위함
  const startRef = useRef<number | null>(null);

  /* 시작: 언어·작품은 주소가 기준(/en/works/14/). 예전 주소(#no-14, ?lang=en)도 받아 줌.
     홈(/)은 첫 방문이면 1번, 다시 온 사람은 마지막으로 본 작품으로 */
  useEffect(() => {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "ko") setLang(q);
    const m = location.hash.match(/^#no-(\d+)/);
    const fromHash = m ? Number(m[1]) : NaN;
    const visited = !!localStorage.getItem("ma-visited");
    const last = Number(localStorage.getItem("ma-last"));
    // 주소가 가리키는 작품: 오프라인일 때 서비스 워커가 다른 작품의 저장된 페이지를 대신 주더라도 주소대로 보여 줌
    const fromPath = parsePath(location.pathname);
    if (fromPath.lang !== initialLang && !q) setLang(fromPath.lang);
    let start = initialNo;
    if (fromHash >= 1 && fromHash <= TOTAL) start = fromHash;
    else if (fromPath.no && fromPath.no >= 1 && fromPath.no <= TOTAL) start = fromPath.no;
    else if (home && visited && last >= 1 && last <= TOTAL) start = last;
    setNo(start);
    startRef.current = start;
    const tabHash = location.hash.match(/^#(works|about|info)$/);
    if (tabHash) setMenuState("works"); // #works 로 작품 목록 바로 열기 (예전 주소 #about · #info 도)
    localStorage.setItem("ma-visited", "1");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* 첫 방문 사용법 안내: 메뉴·설정이 모두 닫힌 플레이어 화면이 처음 보일 때 한 번. ?tour=1 이면 다시 보기 */
  useEffect(() => {
    if (menu || settingsOpen || tour || browserAsk) return;
    const force = new URLSearchParams(location.search).has("tour");
    if (!force && localStorage.getItem("ma-tour")) return;
    const id = setTimeout(() => setTour(true), 600);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menu, settingsOpen, browserAsk]);

  // 듣기 설정 기억
  const prefsLoaded = useRef(false);
  useEffect(() => {
    if (prefsLoaded.current) return;
    const r = Number(localStorage.getItem("ma-rate"));
    if (RATES.includes(r)) setRate(r);
    setAutoNext(localStorage.getItem("ma-auto") === "1");
    const th = localStorage.getItem("ma-theme");
    if (th === "light" || th === "dark") setTheme(th);
    const fs = localStorage.getItem("ma-font");
    if (fs === "l" || fs === "xl") setFont(fs);
    prefsLoaded.current = true;
  }, []);

  // 화면 모드 적용 (기기 설정이면 기기가 바뀔 때 따라감) · 상단 주소창 색도 맞춤
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && mq.matches);
      document.documentElement.dataset.theme = dark ? "dark" : "light";
      document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute("content", dark ? "#151513" : "#fbfaf7"));
    };
    apply();
    if (theme !== "system") return;
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, [theme]);
  useEffect(() => {
    if (font === "m") delete document.documentElement.dataset.font;
    else document.documentElement.dataset.font = font;
  }, [font]);
  const changeTheme = (v: Theme) => {
    setTheme(v);
    localStorage.setItem("ma-theme", v);
    track("setting_theme", { value: v });
  };
  const changeFont = (v: FontSize) => {
    setFont(v);
    localStorage.setItem("ma-font", v);
    track("setting_font", { value: v });
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    localStorage.setItem("ma-lang", lang);
  }, [lang]);

  const goTo = useCallback((n: number) => {
    if (n < 1 || n > TOTAL) return;
    setNo(n);
  }, []);

  const next = no < TOTAL ? no + 1 : null;
  const prev = no > 1 ? no - 1 : null;

  const speech = useSpeech(lang, rate, () => {
    track("docent_complete", { work_no: no, lang, rate });
    if (autoNext && next) {
      pendingPlay.current = true;
      goTo(next);
    }
  });

  /* 슬라이드: 지금 챕터 칩과 지금 작품 썸네일을 가로 가운데로 */
  const chRowRef = useRef<HTMLDivElement>(null);
  const wkRowRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const center = (row: HTMLDivElement | null, smooth: boolean) => {
      const el = row?.querySelector<HTMLElement>('[data-on="true"]');
      if (!row || !el) return;
      row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
    };
    center(chRowRef.current, true);
    center(wkRowRef.current, false);
    requestAnimationFrame(() => center(wkRowRef.current, true));
  }, [no, lang]);

  const segments = useCallback((): Seg[] => {
    const segs: Seg[] = [
      {
        key: null,
        text:
          lang === "ko"
            ? forSpeech(`${w.no}번. ${w.artist.ko}, ${w.title.ko}.`, "ko")
            : forSpeech(`Number ${w.no}. ${w.title.en}, by ${w.artist.en}.`, "en"),
      },
    ];
    d.t.forEach((p, i) => sentences(forSpeech(p, lang)).forEach((x) => segs.push({ key: `p${i}`, text: x })));
    if (d.look) {
      segs.push({ key: "look", text: t.look + "." });
      sentences(forSpeech(d.look, lang)).forEach((x) => segs.push({ key: "look", text: x }));
    }
    return segs;
  }, [w, d, lang, t.look]);

  /* 작품이 바뀌면: 음성 정지, 맨 위로, 주소·마지막 작품 저장, (이어 듣기면) 자동 재생 */
  useEffect(() => {
    localStorage.setItem("ma-last", String(no));
    const counted = startRef.current === null || startRef.current === no;
    if (startRef.current === no) startRef.current = null;
    if (counted) track("work_view", { work_no: no, work_title: WORKS[no - 1].title.ko, artist: WORKS[no - 1].artist.ko, section: WORKS[no - 1].sec, lang });
    window.scrollTo({ top: 0 });
    if (pendingPlay.current) {
      pendingPlay.current = false;
      const id = setTimeout(() => speech.play(segments()), 400);
      return () => clearTimeout(id);
    }
    speech.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [no]);

  // 언어가 바뀌면 재생 중지
  useEffect(() => {
    speech.stop();
  }, [lang, speech.stop]);

  // 읽고 있는 문단을 화면 가운데로
  useEffect(() => {
    if (!speech.active) return;
    document.querySelector(`[data-seg="${speech.active}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [speech.active]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1400);
  };
  const step = (dir: -1 | 1) => {
    const n = no + dir;
    if (n < 1) return flash(t.first);
    if (n > TOTAL) return flash(t.last);
    goTo(n);
  };

  const togglePlay = () => {
    if (speech.speaking) {
      track("docent_pause", { work_no: no, lang });
      speech.stop();
    } else {
      track("docent_play", { work_no: no, lang, rate, autoplay: autoNext });
      speech.play(segments());
    }
  };
  const restart = useRef(false);
  const changeRate = (r: number) => {
    if (r === rate) return;
    setRate(r);
    localStorage.setItem("ma-rate", String(r));
    restart.current = speech.speaking; // 재생 중이면 새 속도로 처음부터
  };
  useEffect(() => {
    if (!restart.current) return;
    restart.current = false;
    speech.play(segments());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rate]);

  // 메뉴가 닫혀 있을 때 주소는 항상 지금 작품의 페이지(/works/14/, /en/works/14/)를 가리킴
  useEffect(() => {
    if (menu) return;
    const id = setTimeout(() => {
      if (/^#(works|about|info)$/.test(location.hash)) return;
      const target = workPath(lang, no);
      if (location.pathname !== target || location.hash) {
        const qs = new URLSearchParams(location.search);
        qs.delete("lang");
        const search = qs.toString() ? `?${qs}` : "";
        history.replaceState(null, "", `${target}${search}`);
      }
      document.title = `${WORKS[no - 1].title[lang]} — ${WORKS[no - 1].artist[lang]} | ${lang === "ko" ? "모던 아트의 탄생" : "Modern Art in Times of Change"}`;
    }, 60);
    return () => clearTimeout(id);
  }, [menu, no, lang]);

  // 키보드 ← → 스페이스
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (settingsOpen) {
        if (e.key === "Escape") closeSettings();
        return;
      }
      if (menu || (e.target as HTMLElement)?.tagName === "INPUT") return;
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // 좌우 스와이프
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => (touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY });
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touch.current) return;
    const dx = e.changedTouches[0].clientX - touch.current.x;
    const dy = e.changedTouches[0].clientY - touch.current.y;
    touch.current = null;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    step(dx < 0 ? 1 : -1);
  };

  const progress = useMemo(() => (no / TOTAL) * 100, [no]);

  return (
    <div className="shell" data-compact={compact} style={{ "--c": s.color } as React.CSSProperties}>
      {/* ───────── HEADER ───────── */}
      <header className="hd">
        {/* 홈 주소(/, /en/)로 연결 — 앱 안에서는 새로고침 없이 1번 작품으로 이동 */}
        <a
          className="hd-brand"
          href={homePath(lang)}
          onClick={inPage(() => goTo(1))}
          aria-label={lang === "ko" ? "모던 아트의 탄생 — 처음으로" : "Modern Art in Times of Change — back to start"}
        >
          <span className="hd-ko" lang="ko">
            모던 아트의 탄생
          </span>
          <span className="hd-en" lang="en">
            Modern Art <i>in Times of Change</i>
          </span>
        </a>
        <div className="hd-right">
          <div className="lang" role="group" aria-label="Language">
            {(["ko", "en"] as Lang[]).map((l) => (
              <a
                key={l}
                href={workPath(l, no)}
                hrefLang={l}
                lang={l}
                aria-current={lang === l ? "true" : undefined}
                onClick={inPage(() => setLang(l))}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button className="hd-menu" onClick={() => setMenu("works")} aria-label={t.menu} aria-haspopup="dialog">
            <span />
            <span />
            <span />
          </button>
        </div>
        <div className="hd-progress" aria-hidden>
          <i style={{ width: `${progress}%` }} />
        </div>
      </header>

      {/* ───────── 챕터 · 작품 슬라이드 ───────── */}
      <nav className="strip" aria-label={t.tabWorks} data-tour="strip">
        <div className="ch-row" ref={chRowRef}>
          {SECTIONS.map((sec) => (
            <a
              key={sec.id}
              href={workPath(lang, sec.from)}
              className="ch-chip"
              data-on={sec.id === w.sec}
              aria-current={sec.id === w.sec ? "true" : undefined}
              style={{ "--c": sec.color } as React.CSSProperties}
              onClick={inPage(() => (sec.id === w.sec ? null : goTo(sec.from)))}
            >
              <b>{sec.mark}</b>
              {sec[lang].title}
            </a>
          ))}
        </div>
        {/* 작품이 1점뿐인 챕터(프롤로그)는 썸네일 줄을 숨김 */}
        <div className="wk-row" ref={wkRowRef} hidden={s.to === s.from}>
          {WORKS.filter((x) => x.sec === w.sec).map((x) => (
            <a
              key={x.no}
              href={workPath(lang, x.no)}
              className="wk"
              data-on={x.no === no}
              aria-current={x.no === no ? "true" : undefined}
              aria-label={`${pad(x.no)} ${x.title[lang]} — ${x.artist[lang]}`}
              onClick={inPage(() => goTo(x.no))}
            >
              <span className="wk-img">{images[x.no] ? <img src={images[x.no].thumb ?? images[x.no].src} alt="" loading="lazy" decoding="async" /> : <i>{pad(x.no)}</i>}</span>
              <span className="wk-no">{pad(x.no)}</span>
            </a>
          ))}
          <span className="wk-count">
            {pad(no)} / {TOTAL}
          </span>
        </div>
      </nav>

      {/* ───────── PLAYER ───────── */}
      <main className="stage" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd} key={`${no}-${lang}`}>

        <ArtFrame
          w={w}
          img={images[no]}
          lang={lang}
          noImage={t.noImage}
          zoomLabel={t.zoom}
          // 함께 보기처럼 크게 보기. 도슨트 음성은 멈추지 않고 이어짐
          onOpen={() => {
            track("artwork_zoom", { work_no: no, playing: speech.speaking });
            openViewer({ kind: "work", no });
          }}
        />

        <div className="card">
          <div className="card-top">
            <span className="card-no">
              <i>No.</i>
              {pad(no)}
            </span>
            {HIGHLIGHTS.has(no) && <span className="card-hl">★ {lang === "ko" ? "주요작" : "Highlight"}</span>}
          </div>
          {home && menu ? <h2 className="card-title">{w.title[lang]}</h2> : <h1 className="card-title">{w.title[lang]}</h1>}
          <p className="card-alt" lang={O}>
            {w.title[O]}
          </p>
          <p className="card-artist">
            {w.artist[lang]} <span>· {w.date[lang]}</span>
          </p>
        </div>

        <section className={`docent ${speech.speaking ? "reading" : ""}`} aria-label={t.docent}>
          <div className="docent-bar">
            <h2>{t.docent}</h2>
          </div>
          {d.t.map((p, i) => (
            <p key={i} data-seg={`p${i}`} className={speech.active === `p${i}` ? "on" : undefined}>
              {/* 형광펜은 줄마다 그어지도록 안쪽 글자(span)에 칠함 */}
              <span>{p}</span>
            </p>
          ))}
          {d.look && (
            <div className={`look ${speech.active === "look" ? "on" : ""}`} data-seg="look">
              <h3>{t.look}</h3>
              <p>{d.look}</p>
            </div>
          )}
        </section>

        {RELATED[no]?.length ? (
          <SeeAlso
            items={RELATED[no]}
            lang={lang}
            images={images}
            onWork={(n) => {
              track("see_also_work", { from: no, to: n });
              openViewer({ kind: "work", no: n });
            }}
            onImage={(r) => {
              track("see_also_image", { work_no: no, id: r.id });
              openViewer({ kind: "ext", r });
            }}
          />
        ) : null}

        <dl className="facts">
          <div>
            <dt>{t.medium}</dt>
            <dd>
              {w.medium[lang]}
              <small lang={O}>{w.medium[O]}</small>
            </dd>
          </div>
          <div>
            <dt>{t.credit}</dt>
            <dd>{w.credit[lang]}</dd>
          </div>
          <div>
            <dt>{lang === "ko" ? "작가" : "Artist"}</dt>
            <dd>
              {w.artist[lang]} ({w.life})<small lang={O}>{w.artist[O]}</small>
            </dd>
          </div>
        </dl>


        {next ? (
          <a className="up-next" href={workPath(lang, next)} rel="next" onClick={inPage(() => goTo(next))}>
            <small>{t.nextWork}</small>
            <span>
              <b>{pad(next)}</b> {WORKS[next - 1].title[lang]}
            </span>
            <em>{WORKS[next - 1].artist[lang]}</em>
          </a>
        ) : (
          /* 마지막 작품 뒤: 전시 끝 카드 */
          <section className="the-end" aria-label={t.endLabel}>
            <small>{t.endLabel}</small>
            <h2>{t.endTitle}</h2>
            <p>{t.endBody}</p>
            <div className="end-actions">
              <a className="end-main" href={homePath(lang)} onClick={inPage(() => goTo(1))}>
                {t.restart}
              </a>
              <button onClick={() => setMenu("works")}>{t.browseWorks}</button>
              <button
                onClick={() => {
                  setMenuHl(true);
                  setMenu("works");
                }}
              >
                {t.browseHighlights}
              </button>
            </div>
          </section>
        )}
      </main>

      {/* ───────── DOCK (이전 · 재생 · 다음) ───────── */}
      {/* ───────── 설정 (오른쪽 아래 톱니바퀴 → 바텀시트): 듣기 · 화면 모드 · 글자 크기 ───────── */}
      {settingsOpen && (
        <div className="bs-wrap" role="dialog" aria-modal="true" aria-label={t.settings}>
          <div className="bs-backdrop" onClick={closeSettings} />
          <div
            className="bs"
            data-drag={sheetY > 0 || undefined}
            style={sheetY ? { transform: `translateY(${sheetY}px)` } : undefined}
          >
            {/* 머리: 스크롤해도 그대로. 아래로 끌면 닫힘 */}
            <div className="bs-top" {...sheetDragHandlers}>
              <div className="bs-grip" aria-hidden />
              <div className="bs-hd">
                <h2>{t.settings}</h2>
                <button ref={settingsX} className="bs-x" onClick={closeSettings} aria-label={t.close}>
                  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                    <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="bs-body">
            <p className="bs-sec">{t.secListen}</p>
            <div className="bs-row">
              <div className="bs-label">
                <b>{t.speed}</b>
                <span>{t.speedDesc}</span>
              </div>
              <div className="rates rates-lg" role="radiogroup" aria-label={t.speed}>
                {RATES.map((r) => (
                  <button key={r} role="radio" aria-checked={rate === r} onClick={() => changeRate(r)}>
                    {r.toFixed(1)}×
                  </button>
                ))}
              </div>
            </div>
            <label className="bs-row bs-switch">
              <div className="bs-label">
                <b>{t.autoNext}</b>
                <span>{t.autoDesc}</span>
              </div>
              <input type="checkbox" role="switch" checked={autoNext} onChange={(e) => {
                  setAutoNext(e.target.checked);
                  localStorage.setItem("ma-auto", e.target.checked ? "1" : "0");
                }}
              />
              <i aria-hidden />
            </label>

            <p className="bs-sec">{t.secScreen}</p>
            <div className="bs-row">
              <div className="bs-label">
                <b>{t.theme}</b>
                <span>{t.themeDesc}</span>
              </div>
              <div className="seg" role="radiogroup" aria-label={t.theme}>
                {(
                  [
                    ["system", t.themeSystem],
                    ["light", t.themeLight],
                    ["dark", t.themeDark],
                  ] as [Theme, string][]
                ).map(([v, label]) => (
                  <button key={v} role="radio" aria-checked={theme === v} onClick={() => changeTheme(v)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="bs-row">
              <div className="bs-label">
                <b>{t.fontSize}</b>
                <span>{t.fontDesc}</span>
              </div>
              <div className="seg seg-font" role="radiogroup" aria-label={t.fontSize}>
                {(
                  [
                    ["m", t.fontM],
                    ["l", t.fontL],
                    ["xl", t.fontXL],
                  ] as [FontSize, string][]
                ).map(([v, label]) => (
                  <button key={v} role="radio" aria-checked={font === v} onClick={() => changeFont(v)}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <p className="bs-sec">{t.secOffline}</p>
            <OfflineSave images={images} lang={lang} t={t} env={browserEnv} onBrowser={() => setBrowserAsk(true)} />
            </div>
          </div>
        </div>
      )}

      {/* ───────── 설정 버튼 (오른쪽 아래, 재생 바 위) ───────── */}
      {!menu && (
        <button
          className="fab-set"
          data-tour="settings"
          onClick={openSettings}
          // 아래 바가 줄어든(읽는 중) 동안에는 숨겨 글자를 가리지 않음
          tabIndex={compact ? -1 : 0}
          aria-hidden={compact || undefined}
          aria-label={t.settings}
          aria-haspopup="dialog"
          data-custom={rate !== 1 || autoNext || theme !== "system" || font !== "m"}
        >
          <GearIcon />
        </button>
      )}

      <nav className="dock" aria-label={t.docent}>
        {prev ? (
          <a className="dock-side" href={workPath(lang, prev)} rel="prev" aria-label={`${t.prevWork} ${pad(prev)}`} onClick={inPage(() => step(-1))}>
            <span className="ds-btn">
              <SkipIcon dir="prev" />
            </span>
            <span className="ds-lbl">
              {t.prevWork} <em>{pad(prev)}</em>
            </span>
          </a>
        ) : (
          <button className="dock-side" disabled aria-label={t.prevWork}>
            <span className="ds-btn">
              <SkipIcon dir="prev" />
            </span>
            <span className="ds-lbl">{t.prevWork}</span>
          </button>
        )}
        <button
          className={`dock-play ${speech.speaking ? "on" : ""}`}
          onClick={togglePlay}
          disabled={!speech.supported}
          aria-pressed={speech.speaking}
          aria-label={speech.speaking ? t.pause : t.play}
        >
          <span className="disc" data-tour="play">
            {speech.speaking ? <PauseIcon /> : <PlayIcon />}
          </span>
          <span className="lbl">{speech.speaking ? t.pause : t.play}</span>
        </button>
        {next ? (
          <a className="dock-side" href={workPath(lang, next)} rel="next" aria-label={`${t.nextWork} ${pad(next)}`} onClick={inPage(() => step(1))}>
            <span className="ds-btn">
              <SkipIcon dir="next" />
            </span>
            <span className="ds-lbl">
              {t.nextWork} <em>{pad(next)}</em>
            </span>
          </a>
        ) : (
          <button className="dock-side" disabled aria-label={t.nextWork}>
            <span className="ds-btn">
              <SkipIcon dir="next" />
            </span>
            <span className="ds-lbl">{t.nextWork}</span>
          </button>
        )}
      </nav>

      {toast && <div className="toast">{toast}</div>}

      {tour && (
        <Tour
          lang={lang}
          start={Number(new URLSearchParams(location.search).get("tour") || 1) - 1}
          onDone={() => {
            setTour(false);
            localStorage.setItem("ma-tour", "1");
          }}
        />
      )}

      {browserAsk && browserEnv && <OpenInBrowser lang={lang} env={browserEnv} onClose={closeBrowserAsk} track={track} />}

      {viewer && <ImageViewer item={viewer} current={no} lang={lang} images={images} onClose={closeViewer} onGo={goFromViewer} />}

      {menu && (
        <Menu
          lang={lang}
          tab={menu}
          home={home}
          current={no}
          images={images}
          highlightsOnly={menuHl}
          onTab={setMenu}
          onLang={setLang}
          onClose={() => {
            setMenuHl(false);
            closeMenu();
          }}
          onSelect={(n) => {
            setMenuHl(false);
            closeMenu(true);
            history.replaceState(null, "", workPath(lang, n));
            goTo(n);
          }}
        />
      )}
    </div>
  );
}

type Theme = "system" | "light" | "dark";
type FontSize = "m" | "l" | "xl";

/** 설정 > 오프라인: 85점 큰 이미지를 한꺼번에 받아 오프라인 캐시(public/sw.js)에 저장.
 *  앱이 이미지를 요청하면 서비스 워커가 가로채 저장하고 2일 보관 규칙도 그대로 적용됨.
 *  버튼 하나가 상태에 따라 바뀜: 저장하기(테두리) → 저장 중(바다색이 차오름) → 저장됨(바다색 카드 + 보관 기한)
 *  색 역할: 분홍 = 재생·지금 선택된 값, 검정 테두리 = 한 번 실행하는 일, 바다색 = 저장·오프라인 상태 */
const OFFLINE_MAX_AGE = 2 * 24 * 60 * 60 * 1000; // public/sw.js의 MAX_AGE와 같게
const OFFLINE_STAMP = "x-ma-cached-at"; // public/sw.js의 STAMP와 같게

function OfflineSave({
  images,
  lang,
  t,
  env,
  onBrowser,
}: {
  images: Record<number, Img>;
  lang: Lang;
  t: (typeof I18N)[Lang];
  /** 기능이 모자란 브라우저면 ‘Safari/Chrome으로 열기’ 버튼을 함께 보여 줌 */
  env: BrowserEnv | null;
  onBrowser: () => void;
}) {
  const urls = useMemo(() => Object.values(images).map((x) => x.src), [images]);
  const [saved, setSaved] = useState<number | null>(null); // 지금 저장된 수
  const [oldest, setOldest] = useState<number | null>(null); // 저장된 것 중 가장 오래된 저장 시각 → 보관 기한
  const [busy, setBusy] = useState<number | null>(null); // 저장 중 진행 수
  const [failed, setFailed] = useState(false);
  const ready = typeof navigator !== "undefined" && "serviceWorker" in navigator && !!navigator.serviceWorker.controller && "caches" in window;

  /** 아직 보관 기간 안에 있는 저장본만 (서비스 워커가 지우기 전의 만료 항목은 셈에서 뺌) */
  const freshMatch = async (cache: Cache, u: string) => {
    const r = await cache.match(u);
    if (!r) return null;
    const at = Number(r.headers.get(OFFLINE_STAMP) || 0);
    return Date.now() - at < OFFLINE_MAX_AGE ? at : null;
  };
  const openCache = async () => {
    const name = (await caches.keys()).filter((k) => k.startsWith("ma-assets-")).sort().pop();
    return name ? caches.open(name) : null;
  };

  const count = useCallback(async () => {
    if (!("caches" in window)) return;
    const cache = await openCache();
    if (!cache) return setSaved(0);
    let n = 0;
    let min = Infinity;
    for (const u of urls) {
      const at = await freshMatch(cache, u);
      if (at === null) continue;
      n++;
      min = Math.min(min, at);
    }
    setSaved(n);
    setOldest(n ? min : null);
  }, [urls]);
  useEffect(() => {
    count();
  }, [count]);

  const run = async () => {
    setFailed(false);
    setBusy(0);
    track("offline_save_start", { count: urls.length });
    // 이미 저장된 것은 건너뜀 (데이터 절약)
    const cache = await openCache();
    const queue: string[] = [];
    for (const u of urls) if (!cache || (await freshMatch(cache, u)) === null) queue.push(u);
    let done = urls.length - queue.length;
    let bad = 0;
    setBusy(done);
    // 4개씩 나눠 받기
    await Promise.all(
      Array.from({ length: 4 }, async () => {
        for (let u = queue.shift(); u; u = queue.shift()) {
          try {
            const res = await fetch(u, { cache: "no-store" });
            if (!res.ok) bad++;
            else await res.blob(); // 끝까지 받아야 서비스 워커가 저장을 마침
          } catch {
            bad++;
          }
          setBusy(++done);
        }
      }),
    );
    // 서비스 워커가 저장을 마칠 시간을 조금 둔 뒤 다시 셈
    await new Promise((r) => setTimeout(r, 400));
    setBusy(null);
    setFailed(bad > 0);
    await count();
    track("offline_save_done", { failed: bad });
  };

  const all = urls.length;
  const complete = saved !== null && saved >= all;
  const partial = saved !== null && saved > 0 && !complete;
  const until =
    oldest !== null
      ? new Intl.DateTimeFormat(lang === "ko" ? "ko-KR" : "en-US", { month: "long", day: "numeric", hour: "numeric" }).format(
          new Date(oldest + OFFLINE_MAX_AGE),
        )
      : null;
  const info = (text: string) => (
    <p>
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
        <circle cx="10" cy="10" r="8" />
        <path d="M10 9v5" />
        <circle cx="10" cy="6.2" r=".4" fill="currentColor" />
      </svg>
      <span>{text}</span>
    </p>
  );

  return (
    <div className="bs-row" style={{ borderBottom: 0 }}>
      <div className="bs-label">
        <b>{t.offTitle}</b>
        <span>{t.offDesc}</span>
      </div>
      {!ready ? (
        // 저장 대신 ‘다른 길’ 안내: 분홍(여기서 실행·선택)이 아닌 안내 상자 + 테두리 버튼
        <div className="off-alt" role="note">
          {env && !env.canOffline ? (
            <>
              {info(t.offNAApp(browserName(env)))}
              <button className="off-alt-btn" onClick={onBrowser}>
                {t.offOpenIn(browserName(env))}
                <ExternalIcon />
              </button>
            </>
          ) : (
            info(t.offNA)
          )}
        </div>
      ) : complete && busy === null ? (
        <div className="off-done" role="status">
          <span className="off-ic" aria-hidden>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 10.5 8.5 14 15 6.5" />
            </svg>
          </span>
          <span className="off-txt">
            <b>{t.offDone}</b>
            {until && <small>{t.offUntil(until)}</small>}
          </span>
        </div>
      ) : (
        <>
          <button className="off-go" onClick={run} disabled={busy !== null} data-busy={busy !== null || undefined} aria-live="polite">
            {busy !== null && <i className="off-fill" style={{ width: `${(busy / all) * 100}%` }} aria-hidden />}
            <span className="off-ic" aria-hidden>
              {busy !== null ? (
                <svg className="off-spin" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M10 3a7 7 0 1 1-7 7" />
                </svg>
              ) : failed ? (
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 10a6 6 0 1 1-1.8-4.3M16 3.5v3.2h-3.2" />
                </svg>
              ) : (
                <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 3.5v9M6 8.8l4 4 4-4M4 16h12" />
                </svg>
              )}
            </span>
            <b>{busy !== null ? t.offSaving : failed ? t.offRetry : t.offSave}</b>
            {/* 오른쪽: 저장 중이면 진행 수, 본 작품이 이미 저장돼 있으면 남은 수, 아니면 용량 */}
            <small>{busy !== null ? `${busy} / ${all}` : partial ? t.offLeft(all - saved!) : t.offSize}</small>
          </button>
          {failed && busy === null && <p className="off-note">{t.offFail}</p>}
        </>
      )}
    </div>
  );
}

/** 크게 보기에 띄울 것: 전시 밖 참고 이미지, 또는 전시 안 작품 */
type ViewItem = { kind: "ext"; r: Extract<Related, { kind: "image" }> } | { kind: "work"; no: number };

/** 해설 아래 ‘함께 보기’: 전시 안 작품은 그 작품으로 이동, 외부 이미지는 크게 보기, 저작권 자료는 외부 링크 */
function SeeAlso({
  items,
  lang,
  images,
  onWork,
  onImage,
}: {
  items: Related[];
  lang: Lang;
  images: Record<number, Img>;
  onWork: (no: number) => void;
  onImage: (r: Extract<Related, { kind: "image" }>) => void;
}) {
  return (
    <section className="see-also" aria-label={lang === "ko" ? "함께 보기" : "See also"}>
      <h3>{lang === "ko" ? "함께 보기" : "See also"}</h3>
      <ul>
        {items.map((r, i) => {
          if (r.kind === "work") {
            const x = WORKS[r.no - 1];
            const im = images[r.no];
            return (
              <li key={i}>
                <button onClick={() => onWork(r.no)} style={{ "--c": secOf(x.sec).color } as React.CSSProperties}>
                  <span className="sa-thumb">{im ? <img src={im.thumb ?? im.src} alt="" loading="lazy" decoding="async" /> : <i>{pad(r.no)}</i>}</span>
                  <span className="sa-text">
                    <b>
                      <em>{pad(r.no)}</em> {x.title[lang]}
                    </b>
                    <small>
                      {x.artist[lang]} · {r.why[lang]}
                    </small>
                  </span>
                  <span className="sa-go" aria-hidden>
                    ⤢
                  </span>
                </button>
              </li>
            );
          }
          if (r.kind === "image")
            return (
              <li key={i}>
                <button onClick={() => onImage(r)}>
                  <span className="sa-thumb">
                    <img src={`/related/thumbs/${r.id}.jpg`} alt="" loading="lazy" decoding="async" />
                  </span>
                  <span className="sa-text">
                    <b>{r.title[lang]}</b>
                    <small>{r.why[lang]}</small>
                  </span>
                  <span className="sa-go" aria-hidden>
                    ⤢
                  </span>
                </button>
              </li>
            );
          return (
            <li key={i}>
              <a href={r.href} target="_blank" rel="noopener noreferrer" className="sa-link">
                <span className="sa-thumb sa-ext" aria-hidden>
                  ↗
                </span>
                <span className="sa-text">
                  <b>{r.title[lang]}</b>
                  <small>{r.why[lang]}</small>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** 외부 이미지 크게 보기 — 출처·라이선스 함께 표시. 배경·ESC로 닫기 */
function ImageViewer({
  item,
  current,
  lang,
  images,
  onClose,
  onGo,
}: {
  item: ViewItem;
  /** 지금 보고 있는 작품 — 같은 작품을 크게 볼 때는 ‘해설 보기’ 버튼을 숨김 */
  current: number;
  lang: Lang;
  images: Record<number, Img>;
  onClose: () => void;
  onGo: (no: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    // 열릴 때 닫기 버튼으로 초점, 닫힐 때 원래 누른 버튼으로 되돌림. Tab은 크게 보기 안에서만 돎
    const opener = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const box = closeRef.current?.closest(".iv");
      const items = box ? Array.from(box.querySelectorAll<HTMLElement>("a[href], button")) : [];
      if (!items.length) return;
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next].focus();
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      opener?.focus?.();
    };
  }, [onClose]);

  let src = "";
  let title = "";
  let caption: React.ReactNode = null;
  if (item.kind === "ext") {
    const r = item.r;
    src = `/related/${r.id}.jpg`;
    title = r.title[lang];
    caption = (
      <span>
        {r.credit[lang]} · {r.license}
        {r.source && (
          <>
            {" · "}
            <a href={r.source} target="_blank" rel="noopener noreferrer">
              {r.source.includes("wikimedia.org") ? "Wikimedia Commons" : lang === "ko" ? "출처" : "Source"} ↗
            </a>
          </>
        )}
      </span>
    );
  } else {
    const w = WORKS[item.no - 1];
    src = images[item.no]?.src ?? "";
    title = `${pad(item.no)} ${w.title[lang]}`;
    caption = (
      <span>
        {w.artist[lang]} · {w.date[lang]}
      </span>
    );
  }
  return (
    <div className="iv" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <figure onClick={(e) => e.stopPropagation()}>
        {src && <img src={src} alt={title} />}
        <figcaption>
          <b>{title}</b>
          {caption}
          {item.kind === "work" && item.no !== current && (
            <button className="iv-go" onClick={() => onGo(item.no)}>
              {lang === "ko" ? "이 작품 해설 보기 →" : "Go to this guide →"}
            </button>
          )}
        </figcaption>
      </figure>
      <button
        ref={closeRef}
        className="iv-x"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label={lang === "ko" ? "닫기" : "Close"}
      >
        ✕
      </button>
    </div>
  );
}

/** 재질이 청동·나무·돌 등이고 캔버스·종이가 아니면 조각으로 봄 (사진 배경이 흰 벽이라 테두리를 빼기 위함) */
const isSculpture = (w: Work) =>
  /청동|석고|대리석|목재|나무|돌|Bronze|Plaster|Marble|Wood|Stone/i.test(w.medium.ko + " " + w.medium.en) &&
  !/캔버스|종이|판지|패널|템페라|유화|canvas|paper|cardboard|panel|tempera|oil/i.test(w.medium.ko + " " + w.medium.en);

function ArtFrame({
  w,
  img,
  lang,
  noImage,
  zoomLabel,
  onOpen,
}: {
  w: Work;
  img?: Img;
  lang: Lang;
  noImage: string;
  zoomLabel: string;
  onOpen: () => void;
}) {
  if (img) {
    const alt = `${w.artist[lang]}, ${w.title[lang]} (${w.date[lang]})`;
    return (
      <figure className="frame" data-kind={isSculpture(w) ? "sculpture" : "painting"}>
        {/* 누르면 크게 보기 (함께 보기와 같은 화면) */}
        <button type="button" className="frame-btn" onClick={onOpen} aria-label={`${alt} — ${zoomLabel}`} aria-haspopup="dialog">
          <img
            src={img.src}
            width={img.w}
            height={img.h}
            alt=""
            fetchPriority="high"
            decoding="async"
            // 오프라인이라 원본을 못 받으면, 미리 저장해 둔 썸네일로 대신 보여 줌
            onError={(e) => {
              if (img.thumb && !e.currentTarget.src.endsWith(img.thumb)) e.currentTarget.src = img.thumb;
            }}
          />
          <span className="frame-zoom" aria-hidden>
            <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3.5h4.5V8M16.5 3.5 11.5 8.5M8 16.5H3.5V12M3.5 16.5l5-5" />
            </svg>
          </span>
        </button>
      </figure>
    );
  }
  return (
    <figure className="frame frame-ph">
      <div className="ph">
        <span className="ph-n">{noImage}</span>
        <span className="ph-no">{pad(w.no)}</span>
        <span className="ph-a">{w.artist[lang]}</span>
      </div>
    </figure>
  );
}

/* 이전·다음 작품: 음악 플레이어의 ‘이전 곡/다음 곡’ 모양 (세모 + 막대). 전체 폭의 중심이 12에 오도록 그림, 이전은 좌우 반전 */
const SkipIcon = ({ dir }: { dir: "prev" | "next" }) => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden>
    <g transform={dir === "prev" ? "matrix(-1 0 0 1 24 0)" : undefined}>
      <path d="M5.8 6.6v10.8c0 .86.98 1.36 1.67.85l7.3-5.4c.57-.42.57-1.28 0-1.7l-7.3-5.4c-.69-.51-1.67-.01-1.67.85Z" fill="currentColor" />
      <rect x="16" y="5.6" width="2.4" height="12.8" rx="1.2" fill="currentColor" />
    </g>
  </svg>
);
/* 톱니바퀴 (Lucide ‘settings’ 아이콘, ISC 라이선스) — 중심 (12,12) 기준 대칭 */
const GearIcon = () => (
  <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);
/* 재생 세모: 정삼각형에 가깝게, 무게중심(12,12)이 원의 중심에 오도록 그림. 둥근 모서리는 같은 색 외곽선으로 */
const PlayIcon = () => (
  <svg viewBox="0 0 24 24" width="38" height="38" aria-hidden>
    <path d="M8.2 5.4 19.6 12 8.2 18.6Z" fill="currentColor" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
  </svg>
);
/* 일시정지: 두 막대가 12를 기준으로 좌우 대칭 */
const PauseIcon = () => (
  <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden>
    <rect x="6.75" y="5" width="4" height="14" rx="1.6" fill="currentColor" />
    <rect x="13.25" y="5" width="4" height="14" rx="1.6" fill="currentColor" />
  </svg>
);

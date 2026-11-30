"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "./data";

/** 앱 안의 브라우저(카카오톡·인스타그램·네이버 등)처럼 작품 이미지 미리 저장이나 음성 해설이 안 되는 브라우저로 열었을 때
 *  기본 브라우저(아이폰 Safari · 안드로이드 Chrome)로 옮길지, 그대로 볼지 고르는 가운데 창.
 *  모바일 딥링크의 ‘앱으로 보기 / 웹으로 볼게요’처럼: 권하는 길은 큰 버튼 하나, 그대로 보기는 글자 버튼 */

export type BrowserEnv = {
  os: "ios" | "android";
  /** 앱 안 브라우저 이름 (알 수 없는 앱이면 "app") */
  app: string | null;
  canOffline: boolean;
  canSpeak: boolean;
};

const APPS: [RegExp, string][] = [
  [/KAKAOTALK/i, "kakao"],
  [/NAVER\(inapp/i, "naver"],
  [/Instagram/i, "instagram"],
  [/FBAN|FBAV|FB_IAB|FBIOS/, "facebook"],
  [/\bLine\//i, "line"],
  [/DaumApps/i, "daum"],
  [/BAND\//, "band"],
  [/everytimeApp/i, "everytime"],
  [/musical_ly|BytedanceWebview|TikTok/i, "tiktok"],
  [/Twitter/i, "x"],
  [/Threads/i, "threads"],
];

const APP_NAME: Record<string, Record<Lang, string>> = {
  kakao: { ko: "카카오톡", en: "KakaoTalk" },
  naver: { ko: "네이버", en: "NAVER" },
  instagram: { ko: "인스타그램", en: "Instagram" },
  facebook: { ko: "페이스북", en: "Facebook" },
  line: { ko: "라인", en: "LINE" },
  daum: { ko: "다음", en: "Daum" },
  band: { ko: "밴드", en: "BAND" },
  everytime: { ko: "에브리타임", en: "Everytime" },
  tiktok: { ko: "틱톡", en: "TikTok" },
  x: { ko: "X", en: "X" },
  threads: { ko: "스레드", en: "Threads" },
};

/** 휴대폰에서 작품 이미지 미리 저장이나 음성 해설이 안 되는 브라우저면 그 정보를, 아니면 null */
export function detectBrowser(): BrowserEnv | null {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  if (!ios && !android) return null;
  // 홈 화면에 추가해 연 경우는 그대로 둠
  const standalone = (navigator as { standalone?: boolean }).standalone || matchMedia("(display-mode: standalone)").matches;
  if (standalone) return null;
  const canOffline = "serviceWorker" in navigator && "caches" in window;
  const canSpeak = "speechSynthesis" in window;
  // 다 되는 브라우저면 앱 안이어도 묻지 않음
  if (canOffline && canSpeak) return null;
  let app = APPS.find(([re]) => re.test(ua))?.[1] ?? null;
  // 이름을 모르는 앱 안 브라우저: 안드로이드 WebView는 "; wv)", 아이폰은 Safari 표시가 없음
  if (!app && ((android && /; wv\)/.test(ua)) || (ios && !/Safari\//.test(ua)))) app = "app";
  return { os: ios ? "ios" : "android", app, canOffline, canSpeak };
}

/** 기본 브라우저로 열기 시도. 앱이 막으면 아무 일도 일어나지 않음 → 호출한 쪽에서 안내를 띄움 */
export function openExternal(env: BrowserEnv) {
  const u = new URL(location.href);
  u.hash = "";
  const url = u.toString();
  if (env.app === "kakao") {
    location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}`;
  } else if (env.app === "line") {
    u.searchParams.set("openExternalBrowser", "1");
    location.href = u.toString();
  } else if (env.os === "android") {
    const rest = url.replace(/^https?:\/\//, "");
    location.href = `intent://${rest}#Intent;scheme=https;package=com.android.chrome;end`;
  } else {
    // iOS 17 이상 Safari가 받는 주소 형식
    location.href = url.replace(/^https?:\/\//, "x-safari-https://");
  }
}

export function browserName(env: BrowserEnv) {
  return env.os === "ios" ? "Safari" : "Chrome";
}

const UI = {
  ko: {
    title: (b: string) => `${b}에서 보는 걸 추천해요`,
    descApp: (name: string) => `지금은 ${name} 안의 브라우저라 일부 기능을 쓸 수 없어요.`,
    descAppUnknown: "지금은 앱 안의 브라우저라 일부 기능을 쓸 수 없어요.",
    descBrowser: "지금 브라우저에서는 일부 기능을 쓸 수 없어요.",
    here: "지금",
    thisApp: "앱 안",
    thisBrowser: "지금 브라우저",
    offline: "작품 이미지 미리 저장",
    offlineSub: "신호가 약한 전시실에서도 끊김 없이",
    speak: "음성 도슨트",
    speakSub: "해설을 소리로 듣기",
    yes: "돼요",
    no: "안 돼요",
    open: (b: string) => (b === "Chrome" ? "Chrome으로 열기" : `${b}로 열기`),
    stay: "괜찮아요, 이대로 볼게요",
    helpTitle: "자동으로 열리지 않았나요?",
    helpIos: ["화면의 ⋯ 또는 공유 버튼을 누르세요.", "‘Safari로 열기’나 ‘기본 브라우저로 열기’를 고르세요."],
    helpAndroid: ["오른쪽 위 ⋮ 메뉴를 누르세요.", "‘다른 브라우저로 열기’나 ‘Chrome으로 열기’를 고르세요."],
    copy: "주소 복사해서 직접 열기",
    copied: "복사했어요. 브라우저 주소창에 붙여 넣으세요.",
  },
  en: {
    title: (b: string) => `Best viewed in ${b}`,
    descApp: (name: string) => `You're in ${name}'s built-in browser, where some features don't work.`,
    descAppUnknown: "You're in an app's built-in browser, where some features don't work.",
    descBrowser: "Some features don't work in this browser.",
    here: "Here",
    thisApp: "In-app",
    thisBrowser: "This browser",
    offline: "Save artwork images",
    offlineSub: "Works even where the signal is weak",
    speak: "Audio guide",
    speakSub: "Hear the commentary aloud",
    yes: "Works",
    no: "Doesn't work",
    open: (b: string) => `Open in ${b}`,
    stay: "No thanks, continue here",
    helpTitle: "Didn't open automatically?",
    helpIos: ["Tap ⋯ or the Share button on screen.", "Choose “Open in Safari” or “Open in browser”."],
    helpAndroid: ["Tap the ⋮ menu at the top right.", "Choose “Open in browser” or “Open in Chrome”."],
    copy: "Copy link to open it yourself",
    copied: "Copied. Paste it into your browser's address bar.",
  },
};

type Track = (event: string, params?: Record<string, unknown>) => void;

export default function OpenInBrowser({ lang, env, onClose, track }: { lang: Lang; env: BrowserEnv; onClose: () => void; track: Track }) {
  const ui = UI[lang];
  const b = browserName(env);
  const [help, setHelp] = useState(false);
  const [copied, setCopied] = useState(false);
  const primary = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const stay = () => {
    track("inapp_continue", { app: env.app, os: env.os });
    onClose();
  };
  useEffect(() => {
    primary.current?.focus({ preventScroll: true });
    track("inapp_prompt", { app: env.app, os: env.os });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && stay();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
      clearTimeout(timer.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = () => {
    track("inapp_open_external", { app: env.app, os: env.os });
    // 다른 앱으로 넘어가면 화면이 가려짐 → 잠시 뒤에도 그대로 보이면 직접 여는 방법 안내
    clearTimeout(timer.current);
    timer.current = setTimeout(() => document.visibilityState === "visible" && setHelp(true), 1200);
    openExternal(env);
  };
  const copy = async () => {
    const u = new URL(location.href);
    u.hash = "";
    try {
      await navigator.clipboard.writeText(u.toString());
      setCopied(true);
    } catch {
      window.prompt(ui.copy, u.toString());
    }
  };

  const appName = env.app && APP_NAME[env.app] ? APP_NAME[env.app][lang] : null;
  const desc = appName ? ui.descApp(appName) : env.app ? ui.descAppUnknown : ui.descBrowser;
  const hereLabel = appName ?? (env.app ? ui.thisApp : ui.thisBrowser);
  const rows: [string, string, boolean][] = [
    [ui.offline, ui.offlineSub, env.canOffline],
    [ui.speak, ui.speakSub, env.canSpeak],
  ];
  const steps = env.os === "ios" ? ui.helpIos : ui.helpAndroid;

  return (
    <div className="ob-wrap">
      <div className="ob-backdrop" onClick={stay} aria-hidden />
      <div className="ob" role="dialog" aria-modal="true" aria-labelledby="ob-title" aria-describedby="ob-desc">
        {/* 지금 있는 곳 → 옮겨 갈 브라우저 */}
        <div className="ob-flow" aria-hidden>
          <span className="ob-node">
            <i>
              <AppIcon />
            </i>
            <small>{hereLabel}</small>
          </span>
          <span className="ob-arrow">
            <svg viewBox="0 0 64 12" width="64" height="12">
              <path className="ob-dash" d="M2 6H56" />
              <path d="M52 1.5 58 6 52 10.5" />
            </svg>
          </span>
          <span className="ob-node ob-to">
            <i>{env.os === "ios" ? <CompassIcon /> : <GlobeIcon />}</i>
            <small>{b}</small>
          </span>
        </div>

        <h2 id="ob-title">{ui.title(b)}</h2>
        <p id="ob-desc" className="ob-desc">
          {desc}
        </p>

        {/* 무엇이 되고 안 되는지: 지금 / Safari */}
        <table className="ob-cmp">
          <thead>
            <tr>
              <td />
              <th scope="col">{ui.here}</th>
              <th scope="col" className="ob-to">
                {b}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([name, sub, ok]) => (
              <tr key={name}>
                <th scope="row">
                  <b>{name}</b>
                  <small>{sub}</small>
                </th>
                <td>
                  <Mark ok={ok} label={ok ? ui.yes : ui.no} />
                </td>
                <td className="ob-to">
                  <Mark ok label={ui.yes} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <button ref={primary} className="ob-main" onClick={open}>
          {ui.open(b)}
          <ExternalIcon />
        </button>

        {help && (
          <div className="ob-help" role="status">
            <b>{ui.helpTitle}</b>
            <ol>
              {steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <button className="ob-copy" onClick={copy} data-done={copied || undefined}>
              {copied ? `✓ ${ui.copied}` : ui.copy}
            </button>
          </div>
        )}

        <button className="ob-stay" onClick={stay}>
          {ui.stay}
        </button>
      </div>
    </div>
  );
}

function Mark({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className="ob-mark" data-ok={ok} role="img" aria-label={label}>
      <svg viewBox="0 0 20 20" width="20" height="20" aria-hidden>
        {ok ? <path d="M5 10.5 8.5 14 15 6.5" /> : <path d="M6.5 6.5l7 7M13.5 6.5l-7 7" />}
      </svg>
    </span>
  );
}

/* 아이콘: 특정 앱·브라우저 로고 대신 일반 기호 (앱 화면 · 나침반 · 지구) */
function AppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <rect x="4" y="3" width="16" height="18" rx="3" />
      <path d="M4 7.5h16" />
      <circle cx="7" cy="5.3" r=".2" fill="currentColor" />
    </svg>
  );
}
function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.8 8.2 13.4 13.4 8.2 15.8 10.6 10.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19M12 2.5c2.6 2.6 3.9 5.8 3.9 9.5s-1.3 6.9-3.9 9.5c-2.6-2.6-3.9-5.8-3.9-9.5s1.3-6.9 3.9-9.5Z" />
    </svg>
  );
}
export function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 4H5.5A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16h9a1.5 1.5 0 0 0 1.5-1.5V12M11 4h5v5M16 4l-7 7" />
    </svg>
  );
}

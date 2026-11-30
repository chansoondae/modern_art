"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "./data";

/** 앱 안의 브라우저(카카오톡·인스타그램·네이버 등)로 열었을 때
 *  기본 브라우저(아이폰 Safari · 안드로이드 Chrome)로 옮길지, 그대로 볼지 고르는 가운데 창.
 *  앱 안 브라우저는 작품 이미지 미리 저장(서비스 워커)이나 음성 해설이 안 되는 경우가 많음 */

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
  naver: { ko: "네이버 앱", en: "the NAVER app" },
  instagram: { ko: "인스타그램", en: "Instagram" },
  facebook: { ko: "페이스북", en: "Facebook" },
  line: { ko: "라인", en: "LINE" },
  daum: { ko: "다음 앱", en: "the Daum app" },
  band: { ko: "밴드", en: "BAND" },
  everytime: { ko: "에브리타임", en: "Everytime" },
  tiktok: { ko: "틱톡", en: "TikTok" },
  x: { ko: "X", en: "X" },
  threads: { ko: "스레드", en: "Threads" },
};

/** 휴대폰에서 기능이 모자란 브라우저면 그 정보를, 아니면 null */
export function detectBrowser(): BrowserEnv | null {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const android = /Android/i.test(ua);
  if (!ios && !android) return null;
  // 홈 화면에 추가해 연 경우는 그대로 둠
  const standalone = (navigator as { standalone?: boolean }).standalone || matchMedia("(display-mode: standalone)").matches;
  if (standalone) return null;
  let app = APPS.find(([re]) => re.test(ua))?.[1] ?? null;
  // 이름을 모르는 앱 안 브라우저: 안드로이드 WebView는 "; wv)", 아이폰은 Safari 표시가 없음
  if (!app && ((android && /; wv\)/.test(ua)) || (ios && !/Safari\//.test(ua)))) app = "app";
  const canOffline = "serviceWorker" in navigator && "caches" in window;
  const canSpeak = "speechSynthesis" in window;
  if (!app && canOffline && canSpeak) return null;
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

const UI = {
  ko: {
    title: "어디에서 볼까요?",
    inApp: (name: string) => `지금은 ${name} 안의 브라우저로 열려 있어요.`,
    inAppUnknown: "지금은 앱 안의 브라우저로 열려 있어요.",
    thisBrowser: "지금 브라우저에서는 일부 기능이 안 돼요.",
    noOffline: "작품 이미지 미리 저장(오프라인)이 안 돼요.",
    noSpeak: "음성 해설이 나오지 않아요.",
    maybe: "이미지 미리 저장이나 음성 해설이 제대로 되지 않을 수 있어요.",
    open: (b: string) => (b === "Chrome" ? "Chrome으로 열기" : `${b}로 열기`),
    openSub: "모든 기능을 쓸 수 있어요",
    stay: "이대로 계속 보기",
    staySub: "일부 기능이 제한돼요",
    helpIos: "열리지 않으면 화면의 ⋯ 또는 공유 버튼을 눌러 ‘Safari로 열기’(또는 ‘기본 브라우저로 열기’)를 골라 주세요.",
    helpAndroid: "열리지 않으면 오른쪽 위 ⋮ 메뉴에서 ‘다른 브라우저로 열기’(또는 ‘Chrome으로 열기’)를 골라 주세요.",
    copy: "주소 복사",
    copied: "복사했어요. 브라우저 주소창에 붙여 넣어 주세요.",
  },
  en: {
    title: "Where would you like to view this?",
    inApp: (name: string) => `This page is open in ${name}'s built-in browser.`,
    inAppUnknown: "This page is open in an app's built-in browser.",
    thisBrowser: "Some features don't work in this browser.",
    noOffline: "Saving artwork images for offline use isn't available.",
    noSpeak: "The audio guide can't play.",
    maybe: "Offline image saving or the audio guide may not work properly.",
    open: (b: string) => `Open in ${b}`,
    openSub: "Every feature works",
    stay: "Continue here",
    staySub: "Some features are limited",
    helpIos: "If nothing happens, tap ⋯ or the Share button and choose “Open in Safari” (or “Open in browser”).",
    helpAndroid: "If nothing happens, tap ⋮ at the top right and choose “Open in browser” (or “Open in Chrome”).",
    copy: "Copy link",
    copied: "Copied. Paste it into your browser's address bar.",
  },
};

export function browserName(env: BrowserEnv) {
  return env.os === "ios" ? "Safari" : "Chrome";
}

type Track = (event: string, params?: Record<string, unknown>) => void;

export default function OpenInBrowser({ lang, env, onClose, track }: { lang: Lang; env: BrowserEnv; onClose: () => void; track: Track }) {
  const ui = UI[lang];
  const b = browserName(env);
  const [help, setHelp] = useState(false);
  const [copied, setCopied] = useState(false);
  const primary = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    primary.current?.focus();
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
    const shown = () => document.visibilityState === "visible" && setHelp(true);
    timer.current = setTimeout(shown, 1200);
    openExternal(env);
  };
  const stay = () => {
    track("inapp_continue", { app: env.app, os: env.os });
    onClose();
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

  const reasons: string[] = [];
  if (!env.canOffline) reasons.push(ui.noOffline);
  if (!env.canSpeak) reasons.push(ui.noSpeak);
  const where = env.app ? (APP_NAME[env.app] ? ui.inApp(APP_NAME[env.app][lang]) : ui.inAppUnknown) : ui.thisBrowser;

  return (
    <div className="ob-wrap">
      <div className="ob-backdrop" onClick={stay} aria-hidden />
      <div className="ob" role="dialog" aria-modal="true" aria-labelledby="ob-title" aria-describedby="ob-desc">
        <h2 id="ob-title">{ui.title}</h2>
        <div id="ob-desc" className="ob-desc">
          <p>{where}</p>
          {reasons.length ? (
            <ul>
              {reasons.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          ) : (
            <p>{ui.maybe}</p>
          )}
        </div>
        <button ref={primary} className="ob-opt ob-main" onClick={open}>
          <CompassIcon />
          <span>
            <b>{ui.open(b)}</b>
            <small>{ui.openSub}</small>
          </span>
        </button>
        {help && (
          <div className="ob-help" role="status">
            <p>{env.os === "ios" ? ui.helpIos : ui.helpAndroid}</p>
            <button className="ob-copy" onClick={copy}>
              {copied ? `✓ ${ui.copied}` : ui.copy}
            </button>
          </div>
        )}
        <button className="ob-opt" onClick={stay}>
          <ScreenIcon />
          <span>
            <b>{ui.stay}</b>
            <small>{ui.staySub}</small>
          </span>
        </button>
      </div>
    </div>
  );
}

function CompassIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M15.8 8.2 13.4 13.4 8.2 15.8 10.6 10.6Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ScreenIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
      <path d="M10.5 18.5h3" />
    </svg>
  );
}

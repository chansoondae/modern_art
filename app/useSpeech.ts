"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "./data";

export type Seg = { key: string | null; text: string };

/** 화면 문장을 음성 합성기가 자연스럽게 읽도록 다듬기 */
/** 화면 글자는 그대로 두고, 국문 음성으로만 바꿔 읽을 표기 (작품 속 서명·날짜 등) */
const SAY_KO: [RegExp, string | ((m: string, ...g: string[]) => string)][] = [
  [/F\. VALLOTTON 05/g, "에프 발로통 공오"],
  [/1892 F\. Hodler/g, "1892 에프 호들러"],
  [/HR 17/g, "에이치알 십칠"],
  [/(^|[^\d])3-20(?!\d)/g, "$1삼 이십"],
  [/K 56/g, "케이 오십육"],
  // 로마 숫자: 제목 끝의 I·II·VIII 등 (예: 〈걷는 사람 I〉, 〈베니스의 여인 VIII〉)를 아라비아 숫자로
  [/ (VIII|VII|VI|IV|V|III|II|I)(?=[〉,.\s]|$)/g, (_: string, r: string) => " " + ROMAN[r]],
];
const ROMAN: Record<string, string> = { I: "1", II: "2", III: "3", IV: "4", V: "5", VI: "6", VII: "7", VIII: "8" };

export function forSpeech(t: string, lang?: Lang) {
  if (lang === "ko") for (const [re, say] of SAY_KO) t = t.replace(re, say as string);
  // 영문: “no. 13”의 마침표에서 문장이 끊기지 않도록
  if (lang === "en") t = t.replace(/\bDr\.\s+/g, "Doctor ");
  if (lang === "en") t = t.replace(/\b(N|n)o(s?)\.\s*(?=\d)/g, (_m, n, s) => (n === "N" ? "N" : "n") + (s ? "umbers " : "umber "));
  return t
    .replace(/[〈〉《》‘’“”「」『』]/g, "")
    // 이니셜 뒤 마침표(F. Hodler)에서 문장이 끊기지 않도록
    .replace(/\b([A-Z])\.\s+(?=[A-Z])/g, "$1 ")
    .replace(/…(?=[가-힣])/g, "") // “네포무세노…로” → “네포무세노로”
    .replace(/…/g, ", ")
    .replace(/(\d+)\s*[–-]\s*(\d+)\s*년/g, "$1년부터 $2년")
    .replace(/\s*[—–]\s*/g, ", ")
    .replace(/·/g, ", ")
    .replace(/\(([^)]*)\)/g, ", $1, ")
    .replace(/\s+,/g, ",")
    .replace(/\s*,\s*(,\s*)+/g, ", ")
    .replace(/,\s*([.?!])/g, "$1")
    .replace(/\s{2,}/g, " ")
    .trim();
}

/** 문장 단위로 쪼개기 — 크롬의 ‘긴 문장 15초 후 끊김’을 피하고 읽는 위치를 표시하기 위함 */
export function sentences(t: string) {
  // 정규식 뒤돌아보기(lookbehind)를 쓰지 않음 — iOS 16.3 이하 Safari에서는 문법 오류로 앱 전체가 멈춤
  return (t.match(/[^.?!]+(?:[.?!]+["'”’)]*|$)/g) ?? []).map((x) => x.trim()).filter(Boolean);
}

/** 목소리 점수: 아이폰은 같은 Yuna라도 기본(compact) · 고품질(enhanced) · 프리미엄(premium)이 따로 있고
 *  기본이 목록 앞에 오는 일이 많아, 처음 맞는 것 대신 가장 좋은 것을 고름.
 *  고품질·프리미엄은 사용자가 설정 > 손쉬운 사용 > 읽기 및 말하기 > 음성에서 내려받았을 때만 목록에 있음 */
function voiceScore(v: SpeechSynthesisVoice) {
  const s = `${v.name} ${v.voiceURI}`;
  // 장난감·옛 합성 목소리(Eloquence, Bells 등)는 맨 뒤로
  if (/eloquence|com\.apple\.speech\.synthesis/i.test(s)) return -100;
  let n = 0;
  if (/premium|프리미엄/i.test(s)) n += 40;
  else if (/enhanced|향상|고품질/i.test(s)) n += 30;
  if (/siri/i.test(s)) n += 25;
  if (/natural|neural|online/i.test(s)) n += 20; // Edge·Windows의 자연스러운 목소리
  if (/google/i.test(s)) n += 15;
  if (/yuna|유나|sora|samantha|daniel|ava|zoe/i.test(s)) n += 10;
  if (/compact/i.test(s)) n -= 5;
  return n;
}

function pickVoice(lang: Lang) {
  const vs = window.speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith(lang));
  let best = vs[0];
  for (const v of vs) if (voiceScore(v) > voiceScore(best)) best = v;
  return best;
}

export function useSpeech(lang: Lang, rate: number, onDone?: () => void) {
  const [supported, setSupported] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [pos, setPos] = useState(0); // 지금 읽는 문장 번호
  const [total, setTotal] = useState(0);
  const run = useRef(0);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    setSupported(true);
    const synth = window.speechSynthesis;
    synth.getVoices();
    const noop = () => synth.getVoices();
    synth.addEventListener?.("voiceschanged", noop);
    return () => {
      run.current++;
      synth.removeEventListener?.("voiceschanged", noop);
      try {
        synth.cancel();
      } catch {}
    };
  }, []);

  const stop = useCallback(() => {
    run.current++;
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    setSpeaking(false);
    setActive(null);
  }, []);

  const play = useCallback(
    (segs: Seg[]) => {
      const synth = window.speechSynthesis;
      const id = ++run.current;
      synth.cancel();
      const voice = pickVoice(lang);
      setSpeaking(true);
      setTotal(segs.length);
      const say = (i: number) => {
        if (id !== run.current) return;
        if (i >= segs.length) {
          setSpeaking(false);
          setActive(null);
          doneRef.current?.();
          return;
        }
        setActive(segs[i].key);
        setPos(i + 1);
        const u = new SpeechSynthesisUtterance(segs[i].text);
        u.lang = lang === "ko" ? "ko-KR" : "en-US";
        u.rate = rate;
        if (voice) u.voice = voice;
        u.onend = () => say(i + 1);
        u.onerror = (e) => {
          if (e.error === "interrupted" || e.error === "canceled") return;
          say(i + 1);
        };
        synth.speak(u);
      };
      say(0);
    },
    [lang, rate],
  );

  return { supported, speaking, active, pos, total, play, stop };
}

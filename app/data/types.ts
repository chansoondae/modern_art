export type Lang = "ko" | "en";
export type L10n = Record<Lang, string>;

export type Work = {
  no: number;
  sec: string;
  artist: L10n;
  life: string;
  title: L10n;
  date: L10n;
  medium: L10n;
  credit: L10n;
};

export type Docent = Record<Lang, { t: string[]; look: string }>;

export type Section = {
  id: string;
  path: string;
  mark: string;
  color: string;
  from: number;
  to: number;
  ko: { label: string; title: string; sub?: string; intro: string };
  en: { label: string; title: string; sub?: string; intro: string };
};

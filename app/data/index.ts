import { docent1 } from "./docent-1";
import { docent2 } from "./docent-2";
import { SECTIONS } from "./content";
import { WORKS } from "./works";
import type { Docent, Section } from "./types";

export * from "./content";
export { RELATED, type Related } from "./related";
export * from "./types";
export { WORKS };

export const DOCENT: Record<number, Docent> = { ...docent1, ...docent2 };
export const secOf = (id: string) => SECTIONS.find((s) => s.id === id) as Section;
export const pad = (n: number) => String(n).padStart(2, "0");

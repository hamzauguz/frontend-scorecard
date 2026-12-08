import { de } from "./de.js";
import { en } from "./en.js";
import { es } from "./es.js";
import { fr } from "./fr.js";
import { pt } from "./pt.js";
import { tr } from "./tr.js";
import type { Messages } from "./types.js";

export type { Messages } from "./types.js";

const LANGUAGES = { en, tr, de, es, pt, fr } satisfies Record<string, Messages>;

export type Lang = keyof typeof LANGUAGES;
export const SUPPORTED_LANGS = Object.keys(LANGUAGES) as Lang[];

/** Accepts "tr", "TR", "tr-TR", "tr_TR.UTF-8". Returns null for unsupported languages. */
export function parseLang(value: string | undefined): Lang | null {
  if (!value) return null;
  const code = value.toLowerCase().split(/[-_.]/)[0] ?? "";
  return (SUPPORTED_LANGS as string[]).includes(code) ? (code as Lang) : null;
}

export function messages(lang: Lang): Messages {
  return LANGUAGES[lang];
}

import type { Lang } from "@/i18n/config";
import { en, type Dict } from "./en";
import { hi } from "./hi";

const dictionaries: Record<Lang, Dict> = { en, hi };

export function getDict(lang: Lang): Dict {
  return dictionaries[lang];
}

export type { Dict, Solution, Audience, ScreenKey } from "./en";

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { dictionary, type DictKey } from "@/lib/i18n/dictionary";

export type Language = "es" | "en";

interface I18nState {
  lang: Language;
  setLang: (l: Language) => void;
  t: (key: DictKey, vars?: Record<string, string | number>) => string;
}

function resolve(lang: Language, key: DictKey): string {
  const es = (dictionary.es as Record<string, string>)[key];
  const en = (dictionary.en as Record<string, string>)[key];
  const val = lang === "es" ? es ?? en ?? key : en ?? es ?? key;
  return val ?? key;
}

export const useI18nStore = create<I18nState>()(
  persist(
    (set, get) => ({
      lang: "es",
      setLang: (lang) => set({ lang }),
      t: (key, vars) => {
        let str = resolve(get().lang, key);
        if (vars) {
          for (const [k, v] of Object.entries(vars)) {
            str = str.replace(new RegExp(`\\{${k}\\}`, "g"), String(v));
          }
        }
        return str;
      },
    }),
    { name: "aura-i18n" }
  )
);

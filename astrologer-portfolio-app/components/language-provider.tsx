"use client";

import { createContext, useContext, useEffect, useState } from "react";

type Language = "en" | "hi";
const LanguageContext = createContext({ language: "en" as Language, setLanguage: (_language: Language) => {}, t: (en: string, _hi: string) => en });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, updateLanguage] = useState<Language>("en");
  useEffect(() => {
    try { if (localStorage.getItem("tgrc-language") === "hi") updateLanguage("hi"); } catch { /* Storage is optional. */ }
  }, []);
  useEffect(() => { document.documentElement.lang = language; }, [language]);
  function setLanguage(value: Language) {
    updateLanguage(value);
    try { localStorage.setItem("tgrc-language", value); } catch { /* Keep the switch usable in private browsing. */ }
  }
  return <LanguageContext.Provider value={{ language, setLanguage, t: (en, hi) => language === "hi" ? hi : en }}>{children}</LanguageContext.Provider>;
}

export const useLanguage = () => useContext(LanguageContext);

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();
  return <div role="group" aria-label="Language / भाषा" className="flex shrink-0 rounded-full border border-white/15 bg-black/50 p-1 text-xs font-semibold">
    {([ ["en", "EN"], ["hi", "हिंदी"] ] as const).map(([code, label]) => <button key={code} type="button" lang={code} aria-label={code === "en" ? "English" : "हिंदी"} aria-pressed={language === code} onClick={() => setLanguage(code)} className={`focus-ring min-h-8 rounded-full px-3 transition ${language === code ? "bg-crimson text-white" : "text-mist hover:text-bone"}`}>{label}</button>)}
  </div>;
}

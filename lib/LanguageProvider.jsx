"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "@/lib/translations";

const LanguageContext = createContext(null);

function detectLanguage() {
  try {
    const saved = localStorage.getItem("lang");
    if (saved && translations[saved]) return saved;
    const browser = (navigator.language || "en").slice(0, 2);
    return translations[browser] ? browser : "en";
  } catch {
    return "en";
  }
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  // On mount: restore saved / browser language.
  useEffect(() => {
    setLang(detectLanguage());
  }, []);

  // Keep <html lang>, <html dir> and <title> in sync.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = translations[lang].meta.title;
  }, [lang]);

  function changeLang(next) {
    if (!translations[next]) return;
    setLang(next);
    try { localStorage.setItem("lang", next); } catch {}
  }

  return (
    <LanguageContext.Provider value={{
      lang,
      setLang: changeLang,
      t: translations[lang],
      dir: lang === "ar" ? "rtl" : "ltr",
    }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

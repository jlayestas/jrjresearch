import { createContext, useContext, useState, useEffect } from "react";
import translations from "./translations";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(
    () => {
      const saved = localStorage.getItem("jrj-lang");
      if (saved && translations[saved]) return saved;
      const browser = navigator.language.toLowerCase();
      if (browser.startsWith("es")) return "es";
      return "en";
    }
  );

  useEffect(() => {
    localStorage.setItem("jrj-lang", lang);
    document.documentElement.lang = lang;
  }, [lang]);

  function t(key) {
    return translations[lang]?.[key] || translations.en[key] || key;
  }

  function toggleLang() {
    setLang((l) => (l === "es" ? "en" : "es"));
  }

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}

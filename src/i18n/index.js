import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./en.json";
import es from "./es.json";

export function getPageLanguage() {
  const url = new URL(window.location.href);
  return url.searchParams.get("lang") === "en" && url.hash !== "#/resume" ? "en" : "es";
}

i18n.use(initReactI18next).init({
  lng: getPageLanguage(),
  fallbackLng: "es",
  supportedLngs: ["es", "en"],
  resources: { en: { translation: en }, es: { translation: es } },
  interpolation: { escapeValue: false },
});

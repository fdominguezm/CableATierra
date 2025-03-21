import i18next from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import englishTranslation from "./i18n/en.json";
import spanishTranslation from "./i18n/es.json";

const resources = {
    en: {
        translation: englishTranslation,
    },
    es: {
        translation: spanishTranslation,
    },
};

i18next.use(initReactI18next).use(LanguageDetector).init({
    fallbackLng: "en",
    resources: resources,
});

export default i18next;
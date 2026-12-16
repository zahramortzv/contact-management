import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import fa from "./locales/fa/translation.json";

const savedLanguage = localStorage.getItem("contactly-language") || "en";

i18n.use(initReactI18next).init({
    resources: {
        en: { translation: en },
        fa: { translation: fa },
    },

    lng: savedLanguage,
    fallbackLng: "en",

    interpolation: {
        escapeValue: false,
    },
});

i18n.on("languageChanged", (language) => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "fa" ? "rtl" : "ltr";

    localStorage.setItem("contactly-language", language);
});

document.documentElement.lang = i18n.language;
document.documentElement.dir = i18n.language === "fa" ? "rtl" : "ltr";

export default i18n;

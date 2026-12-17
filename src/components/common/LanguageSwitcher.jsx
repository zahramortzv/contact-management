import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";

function LanguageSwitcher() {
    const { i18n } = useTranslation();

    const changeLanguage = (language) => {
        i18n.changeLanguage(language);
    };

    return (
        <div className="flex w-fit items-center gap-2 rounded-xl bg-[#F7F5FC] p-1">
            <Languages size={17} className="ml-2 text-[#9993A8]" />

            <button
                onClick={() => changeLanguage("en")}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    i18n.language === "en"
                        ? "bg-white text-[#A95778] shadow-sm"
                        : "text-[#77718A] hover:text-[#A95778]"
                }`}
            >
                EN
            </button>

            <button
                onClick={() => changeLanguage("fa")}
                className={`rounded-lg px-3 py-2 text-xs font-bold transition ${
                    i18n.language === "fa"
                        ? "bg-white text-[#A95778] shadow-sm"
                        : "text-[#77718A] hover:text-[#A95778]"
                }`}
            >
                FA
            </button>
        </div>
    );
}

export default LanguageSwitcher;

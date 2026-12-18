import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";
import LanguageSwitcher from "../common/LanguageSwitcher";

function LanguageSettings() {
    const { t } = useTranslation();

    return (
        <section className="rounded-2xl  border border-[#F1E4EA] bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3 ">
                <div className="rounded-xl bg-[#F0EBF8] p-3 text-[#713D53]">
                    <Languages size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-bold text-[#29243C]">
                        {t("settings.language")}
                    </h2>
                    <p className="text-sm text-gray-500">
                        {t("settings.languageDescription")}
                    </p>
                </div>
            </div>

            <LanguageSwitcher />
        </section>
    );
}

export default LanguageSettings;

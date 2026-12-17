import { useTranslation } from "react-i18next";
import { Sun, Moon, Palette } from "lucide-react";

function AppearanceSettings() {
    const { t } = useTranslation();

    return (
        <section className="rounded-2xl border border-[#F1E4EA] bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#F8E9EF] p-3 text-[#713D53]">
                    <Palette size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-bold text-[#29243C]">
                        {t("settings.appearance")}
                    </h2>
                    <p className="text-sm text-gray-500">
                        {t("settings.appearanceDescription")}
                    </p>
                </div>
            </div>

            <div className="flex flex-wrap gap-4">
                <button className="flex items-center gap-2 rounded-xl border border-[#C77996] bg-[#F8E9EF] px-5 py-3 text-sm font-semibold text-[#713D53]">
                    <Sun size={18} />
                    Light Mode
                </button>

                <button className="flex items-center gap-2 rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600">
                    <Moon size={18} />
                    Dark Mode
                </button>
            </div>
        </section>
    );
}

export default AppearanceSettings;

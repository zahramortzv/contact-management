import { Plus, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";

function WelcomeSection() {
    const { t } = useTranslation();
    const navigate = useNavigate();

    return (
        <section className="relative overflow-hidden rounded-3xl bg-[#8973BB] p-6 text-white sm:p-8">
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
            <div className="absolute -bottom-20 right-28 h-40 w-40 rounded-full bg-[#FF8066]/30" />

            <div className="relative z-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-white/80">
                        <Sparkles size={17} />
                        {t("dashboard.adminPanel")}
                    </div>

                    <h2 className="text-2xl font-extrabold sm:text-3xl">
                        {t("dashboard.welcome", { name: "..." })}
                    </h2>

                    <p className="mt-2 max-w-md text-sm leading-6 text-white/75">
                        {t("dashboard.description")}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => navigate("/contacts")}
                    className="flex w-fit items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#8973BB] shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                >
                    <Plus size={18} />
                    {t("dashboard.addContact")}
                </button>
            </div>
        </section>
    );
}

export default WelcomeSection;

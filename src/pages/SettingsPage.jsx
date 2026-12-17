import { useTranslation } from "react-i18next";
import { UserRound, Palette, Languages, ShieldCheck } from "lucide-react";

function SettingsPage() {
    const { t } = useTranslation();

    const sections = [
        {
            id: "profile",
            title: t("settings.profile"),
            description: t("settings.profileDescription"),
            icon: UserRound,
            color: "bg-[#FCEAF1] text-[#C77996]",
        },
        {
            id: "appearance",
            title: t("settings.appearance"),
            description: t("settings.appearanceDescription"),
            icon: Palette,
            color: "bg-[#F0ECFF] text-[#8065EA]",
        },
        {
            id: "language",
            title: t("settings.language"),
            description: t("settings.languageDescription"),
            icon: Languages,
            color: "bg-[#EAF8F1] text-[#55A985]",
        },
        {
            id: "account",
            title: t("settings.account"),
            description: t("settings.accountDescription"),
            icon: ShieldCheck,
            color: "bg-[#FFF5E5] text-[#D99B42]",
        },
    ];

    return (
        <div className="space-y-7">
            <div>
                <h2 className="text-2xl font-extrabold text-[#29243C]">
                    {t("settings.title")}
                </h2>

                <p className="mt-1 text-sm text-[#9993A8]">
                    {t("settings.description")}
                </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                {sections.map((section) => {
                    const Icon = section.icon;

                    return (
                        <div
                            key={section.id}
                            className="rounded-2xl border border-[#EEEAF6] bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#29243C]/5"
                        >
                            <div
                                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${section.color}`}
                            >
                                <Icon size={22} />
                            </div>

                            <h3 className="font-bold text-[#29243C]">
                                {section.title}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-[#9993A8]">
                                {section.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default SettingsPage;

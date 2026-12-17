import { useLocation } from "react-router-dom";
import { Search, Bell, ChevronDown, Menu } from "lucide-react";
import LanguageSwitcher from "../common/LanguageSwitcher";
import { useTranslation } from "react-i18next";

function Header({ onMenuClick }) {
    const { t, i18n } = useTranslation();
    const location = useLocation();

    const isPersian = i18n.language === "fa";

    const pageInfo = {
        "/dashboard": {
            title: t("common.dashboard"),
            description: t("header.dashboardDescription"),
        },
        "/contacts": {
            title: t("common.contacts"),
            description: t("header.contactsDescription"),
        },
        "/favorites": {
            title: t("common.favorites"),
            description: t("header.favoritesDescription"),
        },
        "/settings": {
            title: t("common.settings"),
            description: t("header.settingsDescription"),
        },
    };

    const currentPage = pageInfo[location.pathname] ?? {
        title: "Contactly",
        description: "Manage your connections.",
    };

    return (
        <header className="border-b border-[#EDEAF4] bg-white px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
                {/* Page Title */}
                <div className="flex min-w-0 items-center gap-3">
                    <button
                        onClick={onMenuClick}
                        className="rounded-xl bg-[#F5F2FC] p-2.5 text-[#A95778] transition hover:bg-[#EDE6FF] lg:hidden"
                        aria-label="Open menu"
                    >
                        <Menu size={21} />
                    </button>

                    <div className="min-w-0">
                        <h1 className="truncate text-xl font-extrabold text-[#29243C] sm:text-2xl">
                            {currentPage.title}
                        </h1>

                        <p className="mt-1 hidden text-sm text-[#9993A8] sm:block">
                            {currentPage.description}
                        </p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex shrink-0 items-center gap-2 sm:gap-4">
                    {/* Desktop Search */}
                    <div className="hidden items-center gap-2 rounded-xl bg-[#F7F5FC] px-3 py-2.5 sm:flex lg:w-56">
                        <Search size={18} className="shrink-0 text-[#9993A8]" />

                        <input
                            type="text"
                            dir={isPersian ? "rtl" : "ltr"}
                            placeholder={t("common.search")}
                            className="w-full min-w-0 bg-transparent text-start text-sm text-[#29243C] outline-none placeholder:text-[#AAA4BA]"
                        />
                    </div>

                    <LanguageSwitcher />

                    {/* Notification */}
                    <button
                        className="relative rounded-xl bg-[#F7F5FC] p-2.5 text-[#77718A] transition hover:bg-[#F1EDFF] hover:text-[#A95778]"
                        aria-label="Notifications"
                    >
                        <Bell size={19} />

                        <span className="absolute end-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#FF8066]" />
                    </button>

                    {/* Profile */}
                    <button className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-[#F7F5FC] sm:gap-3">
                        <img
                            src="https://i.pravatar.cc/100?img=47"
                            alt="User avatar"
                            className="h-9 w-9 rounded-full object-cover ring-2 ring-[#EDE6FF] sm:h-10 sm:w-10"
                        />

                        <div className="hidden text-start sm:block">
                            <p className="text-sm font-bold text-[#29243C]">
                                Alex Morgan
                            </p>
                            <p className="text-xs text-[#9993A8]">
                                {t("common.administrator")}
                            </p>
                        </div>

                        <ChevronDown
                            size={16}
                            className="hidden text-[#9993A8] sm:block"
                        />
                    </button>
                </div>
            </div>

            {/* Mobile Search */}
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-[#F7F5FC] px-3 py-3 sm:hidden">
                <Search size={18} className="shrink-0 text-[#9993A8]" />

                <input
                    type="text"
                    dir={isPersian ? "rtl" : "ltr"}
                    placeholder={t("common.search")}
                    className="w-full bg-transparent text-start text-sm text-[#29243C] outline-none placeholder:text-[#AAA4BA]"
                />
            </div>
        </header>
    );
}

export default Header;

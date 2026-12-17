import { Search, SlidersHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";

function ContactsToolbar({
    searchTerm,
    onSearchChange,
    selectedCategory,
    onCategoryChange,
}) {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {/* Search */}
            <div className="flex w-full items-center gap-2 rounded-xl border border-[#EEEAF6] bg-white px-4 py-3 transition focus-within:border-[#A95778] focus-within:ring-4 focus-within:ring-[#A95778]/10 sm:max-w-md">
                <Search size={18} className="shrink-0 text-[#9993A8]" />

                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder={t("contacts.search")}
                    className="w-full bg-transparent text-start text-sm text-[#29243C] outline-none placeholder:text-[#AAA4BA]"
                />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
                <SlidersHorizontal
                    size={18}
                    className="shrink-0 text-[#9993A8]"
                />

                <select
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="w-full cursor-pointer rounded-xl border border-[#EEEAF6] bg-white px-4 py-3 text-sm text-[#77718A] outline-none transition focus:border-[#A95778] sm:w-auto"
                >
                    <option value="all">{t("contacts.allCategories")}</option>
                    <option value="Work">
                        {t("contacts.categories.Work")}
                    </option>
                    <option value="Personal">
                        {t("contacts.categories.Personal")}
                    </option>
                    <option value="Family">
                        {t("contacts.categories.Family")}
                    </option>
                </select>
            </div>
        </div>
    );
}

export default ContactsToolbar;

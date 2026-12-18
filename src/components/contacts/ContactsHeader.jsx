import { UserPlus } from "lucide-react";
import { useTranslation } from "react-i18next";

function ContactsHeader({ onAddContact }) {
    const { t } = useTranslation();

    return (
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
                <h2 className="text-2xl font-extrabold text-[#29243C]">
                    {t("contacts.title")}
                </h2>

                <p className="mt-1 text-sm text-[#9993A8]">
                    {t("contacts.description")}
                </p>
            </div>

            <button
                onClick={onAddContact}
                className="flex w-fit items-center gap-2 rounded-xl bg-[#8973BB] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#8973BB]/20 transition hover:bg-[#8973BB]"
            >
                <UserPlus size={18} />
                {t("contacts.addContact")}
            </button>
        </div>
    );
}

export default ContactsHeader;

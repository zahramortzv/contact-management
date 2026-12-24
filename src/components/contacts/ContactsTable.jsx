import { useTranslation } from "react-i18next";
import ContactRow from "./ContactRow";
import { Users, UserPlus } from "lucide-react";

function ContactsTable({
    contacts,
    onEdit,
    onDelete,
    onToggleFavorite,
    onAddContact,
    showActions = true,
}) {
    const { t } = useTranslation();

    return (
        <div className="overflow-hidden rounded-3xl border border-[#EEEAF6] bg-white shadow-sm shadow-[#29243C]/[0.03]">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-start">
                    <thead className="bg-[#FAF9FE]">
                        <tr className="border-b border-[#F1EEF7]">
                            <th className="px-6 py-4 text-start text-xs font-bold text-[#9993A8]">
                                {t("contacts.table.contact")}
                            </th>

                            <th className="px-6 py-4 text-start text-xs font-bold text-[#9993A8]">
                                {t("contacts.table.email")}
                            </th>

                            <th className="px-6 py-4 text-start text-xs font-bold text-[#9993A8]">
                                {t("contacts.table.phone")}
                            </th>

                            <th className="px-6 py-4 text-start text-xs font-bold text-[#9993A8]">
                                {t("contacts.table.category")}
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-bold text-[#9993A8]">
                                {t("contacts.table.actions")}
                            </th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-[#F3F0F7]">
                        {contacts.length > 0 ? (
                            contacts.map((contact) => (
                                <ContactRow
                                    key={contact.id}
                                    contact={contact}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                    onToggleFavorite={onToggleFavorite}
                                    showActions={showActions}
                                />
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-16">
                                    <div className="flex flex-col items-center text-center">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F0EBF8] text-[#8973BB]">
                                            <Users size={30} />
                                        </div>

                                        <h3 className="mt-5 text-base font-bold text-[#29243C]">
                                            {t("contacts.emptyTitle")}
                                        </h3>

                                        <p className="mt-2 max-w-sm text-sm leading-6 text-[#9993A8]">
                                            {t("contacts.emptyDescription")}
                                        </p>

                                        {onAddContact && (
                                            <button
                                                type="button"
                                                onClick={onAddContact}
                                                className="mt-5 flex items-center gap-2 rounded-xl bg-[#A995D5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#8973BB]"
                                            >
                                                <UserPlus size={18} />
                                                {t("contacts.addFirstContact")}
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ContactsTable;

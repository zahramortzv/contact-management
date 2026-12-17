import { useTranslation } from "react-i18next";
import ContactRow from "./ContactRow";

function ContactsTable({ contacts, onEdit, onDelete, onToggleFavorite }) {
    const { t } = useTranslation();

    return (
        <div className="overflow-hidden rounded-3xl border border-[#EEEAF6] bg-white shadow-sm shadow-[#29243C]/[0.03]">
            <div className="overflow-x-auto">
                <table className="w-full min-w-[850px] text-start">
                    {/* Table Header */}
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

                    {/* Table Body */}
                    <tbody className="divide-y divide-[#F3F0F7]">
                        {contacts.length > 0 ? (
                            contacts.map((contact) => (
                                <ContactRow
                                    key={contact.id}
                                    contact={contact}
                                    onEdit={onEdit}
                                    onDelete={onDelete}
                                    onToggleFavorite={onToggleFavorite}
                                />
                            ))
                        ) : (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="px-6 py-16 text-center"
                                >
                                    <p className="text-sm font-semibold text-[#77718A]">
                                        {t("contacts.noContacts")}
                                    </p>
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

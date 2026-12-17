import { useMemo } from "react";
import { useTranslation } from "react-i18next";

import contactsData from "../data/contacts";

import ContactsTable from "../components/contacts/ContactsTable";

function FavoritesPage() {
    const { t } = useTranslation();

    const favoriteContacts = useMemo(() => {
        return contactsData.filter((contact) => contact.isFavorite);
    }, []);

    return (
        <div className="space-y-7">
            <div>
                <h2 className="text-2xl font-extrabold text-[#29243C]">
                    {t("favorites.title")}
                </h2>

                <p className="mt-1 text-sm text-[#9993A8]">
                    {t("favorites.description")}
                </p>
            </div>

            <div>
                <p className="mb-3 text-sm font-medium text-[#9993A8]">
                    {t("favorites.count", {
                        count: favoriteContacts.length,
                    })}
                </p>

                <ContactsTable
                    contacts={favoriteContacts}
                    onEdit={() => {}}
                    onDelete={() => {}}
                    onToggleFavorite={() => {}}
                />
            </div>
        </div>
    );
}

export default FavoritesPage;

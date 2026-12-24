import { useMemo, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useSelector, useDispatch } from "react-redux";

import {
    toggleFavorite,
    fetchContacts,
} from "../redux/features/contacts/contactsSlice";
import ErrorAlert from "../components/common/ErrorAlert";

import ContactsTable from "../components/contacts/ContactsTable";

function FavoritesPage() {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    const contacts = useSelector((state) => state.contacts.contacts);
    const loading = useSelector((state) => state.contacts.loading);
    const error = useSelector((state) => state.contacts.error);

    useEffect(() => {
        if (contacts.length === 0 && !loading && !error) {
            dispatch(fetchContacts());
        }
    }, [dispatch, contacts.length, loading, error]);

    const favoriteContacts = useMemo(() => {
        return contacts.filter((contact) => contact.isFavorite);
    }, [contacts]);

    const handleToggleFavorite = (id) => {
        dispatch(toggleFavorite(id));
    };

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
                {loading ? (
                    <div className="py-16 text-center text-sm text-[#9993A8]">
                        {t("contacts.loading")}
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center gap-4 py-16">
                        <ErrorAlert
                            message={error || t("contacts.loadError")}
                        />

                        <button
                            onClick={() => dispatch(fetchContacts())}
                            className="rounded-xl bg-[#E8B8C8] px-5 py-2 text-sm font-medium text-white transition hover:bg-[#D99FB4]"
                        >
                            {t("contacts.tryAgain")}
                        </button>
                    </div>
                ) : (
                    <>
                        <p className="mb-3 text-sm font-medium text-[#9993A8]">
                            {t("favorites.count", {
                                count: favoriteContacts.length,
                            })}
                        </p>

                        <ContactsTable
                            contacts={favoriteContacts}
                            onEdit={() => {}}
                            onDelete={() => {}}
                            onToggleFavorite={handleToggleFavorite}
                            showActions={false}
                        />
                    </>
                )}
            </div>
        </div>
    );
}

export default FavoritesPage;

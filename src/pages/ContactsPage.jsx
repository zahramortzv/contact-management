import { useMemo, useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import ContactsHeader from "../components/contacts/ContactsHeader";
import ContactsToolbar from "../components/contacts/ContactsToolbar";
import ContactsTable from "../components/contacts/ContactsTable";
import ContactForm from "../components/contacts/ContactForm";
import DeleteContactModal from "../components/contacts/DeleteContactModal";
import ErrorAlert from "../components/common/ErrorAlert";

import {
    createContact,
    editContact,
    removeContact,
    toggleFavorite,
    fetchContacts,
    clearOperationError,
} from "../redux/features/contacts/contactsSlice";

function ContactsPage() {
    const { t } = useTranslation();
    const dispatch = useDispatch();

    // Redux state
    const contacts = useSelector((state) => state.contacts.contacts);
    const loading = useSelector((state) => state.contacts.loading);
    const error = useSelector((state) => state.contacts.error);
    const operationLoading = useSelector(
        (state) => state.contacts.operationLoading,
    );
    const operationError = useSelector(
        (state) => state.contacts.operationError,
    );

    // Local state
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [editingContact, setEditingContact] = useState(null);
    const [deletingContact, setDeletingContact] = useState(null);

    // Fetch contacts from API
    useEffect(() => {
        dispatch(fetchContacts());
    }, [dispatch]);

    // Delete contact
    const handleDelete = (id) => {
        const contact = contacts.find((item) => item.id === id);
        setDeletingContact(contact);
    };

    const confirmDelete = async () => {
        if (!deletingContact) return;

        try {
            await dispatch(removeContact(deletingContact.id)).unwrap();
            setDeletingContact(null);
        } catch (error) {
            console.error("Failed to delete contact:", error);
        }
    };

    // Toggle favorite
    const handleToggleFavorite = (id) => {
        dispatch(toggleFavorite(id));
    };

    // Add or update contact
    const handleSaveContact = async (data) => {
        try {
            if (editingContact) {
                await dispatch(
                    editContact({
                        ...editingContact,
                        ...data,
                    }),
                ).unwrap();
            } else {
                const newContact = {
                    ...data,
                    avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
                    isFavorite: false,
                };

                await dispatch(createContact(newContact)).unwrap();
            }

            setIsFormOpen(false);
            setEditingContact(null);
        } catch (error) {
            console.error("Failed to save contact:", error);
        }
    };

    // Edit contact
    const handleEdit = (contact) => {
        setEditingContact(contact);
        setIsFormOpen(true);
    };

    // Filter contacts
    const filteredContacts = useMemo(() => {
        return contacts.filter((contact) => {
            const searchValue = searchTerm.toLowerCase();

            const matchesSearch =
                contact.name.toLowerCase().includes(searchValue) ||
                contact.email.toLowerCase().includes(searchValue) ||
                contact.phone.toLowerCase().includes(searchValue);

            const matchesCategory =
                selectedCategory === "all" ||
                contact.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [contacts, searchTerm, selectedCategory]);

    const handleCloseError = () => {
        dispatch(clearOperationError());
    };

    const handleOpenForm = () => {
        console.log("Add contact clicked");
        setEditingContact(null);
        setIsFormOpen(true);
    };

    return (
        <div className="space-y-7">
            <ContactsHeader onAddContact={handleOpenForm} />

            <ContactsToolbar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
            />

            <div>
                {loading ? (
                    <div className="flex items-center justify-center py-16">
                        <p className="text-sm font-medium text-[#9993A8]">
                            {t("contacts.loading")}
                        </p>
                    </div>
                ) : error ? (
                    <div className="flex flex-col items-center justify-center gap-4 py-16">
                        <p className="text-sm text-red-500">
                            {t("contacts.loadError")}
                        </p>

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
                            {t("contacts.showingContacts", {
                                count: filteredContacts.length,
                            })}
                        </p>

                        <ContactsTable
                            contacts={filteredContacts}
                            onEdit={handleEdit}
                            onDelete={handleDelete}
                            onToggleFavorite={handleToggleFavorite}
                            onAddContact={handleOpenForm}
                        />
                    </>
                )}
            </div>

            {isFormOpen && (
                <ContactForm
                    onCancel={() => {
                        setIsFormOpen(false);
                        setEditingContact(null);
                    }}
                    onSubmit={handleSaveContact}
                    initialData={editingContact}
                    isSubmitting={operationLoading}
                />
            )}

            {deletingContact && (
                <DeleteContactModal
                    contact={deletingContact}
                    onConfirm={confirmDelete}
                    onCancel={() => setDeletingContact(null)}
                    isLoading={operationLoading}
                />
            )}

            {operationError && (
                <ErrorAlert
                    message={operationError}
                    onClose={handleCloseError}
                />
            )}
        </div>
    );
}

export default ContactsPage;

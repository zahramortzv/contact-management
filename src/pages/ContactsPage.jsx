import { useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import ContactsHeader from "../components/contacts/ContactsHeader";
import ContactsToolbar from "../components/contacts/ContactsToolbar";
import ContactsTable from "../components/contacts/ContactsTable";
import ContactForm from "../components/contacts/ContactForm";
import {
    addContact,
    deleteContact,
    toggleFavorite,
    updateContact,
} from "../redux/features/contacts/contactsSlice";
import DeleteContactModal from "../components/contacts/DeleteContactModal";

function ContactsPage() {
    const { t } = useTranslation();
    const dispatch = useDispatch();
    const contacts = useSelector((state) => state.contacts.contacts);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [editingContact, setEditingContact] = useState(null);
    const [deletingContact, setDeletingContact] = useState(null);

    const handleDelete = (id) => {
        const contact = contacts.find((item) => item.id === id);
        setDeletingContact(contact);
    };

    const confirmDelete = () => {
        dispatch(deleteContact(deletingContact.id));
        setDeletingContact(null);
    };

    const handleToggleFavorite = (id) => {
        dispatch(toggleFavorite(id));
    };

    const handleSaveContact = (data) => {
        if (editingContact) {
            // Update existing contact
            dispatch(
                updateContact({
                    ...editingContact,
                    ...data,
                }),
            );
        } else {
            const newContact = {
                ...data,
                id: Date.now(),
                avatar: `https://i.pravatar.cc/150?u=${Date.now()}`,
                isFavorite: false,
            };

            dispatch(addContact(newContact));
        }

        setIsFormOpen(false);
        setEditingContact(null);
    };

    const handleEdit = (contact) => {
        setEditingContact(contact);
        setIsFormOpen(true);
    };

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

    return (
        <div className="space-y-7">
            <ContactsHeader
                onAddContact={() => {
                    setEditingContact(null);
                    setIsFormOpen(true);
                }}
            />
            <ContactsToolbar
                searchTerm={searchTerm}
                onSearchChange={setSearchTerm}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
            />
            <div>
                <p className="mb-3 text-sm font-medium text-[#9993A8]">
                    {t("contacts.showingContacts", {
                        count: filteredContacts.length,
                    })}
                </p>
                <ContactsTable
                    contacts={contacts}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    onToggleFavorite={handleToggleFavorite}
                    onAddContact={() => {
                        setEditingContact(null);
                        setIsFormOpen(true);
                    }}
                />
            </div>
            {isFormOpen && (
                <ContactForm
                    onSubmit={handleSaveContact}
                    onCancel={() => setIsFormOpen(false)}
                    initialData={editingContact}
                />
            )}
            {deletingContact && (
                <DeleteContactModal
                    contact={deletingContact}
                    onConfirm={confirmDelete}
                    onCancel={() => setDeletingContact(null)}
                />
            )}
        </div>
    );
}

export default ContactsPage;

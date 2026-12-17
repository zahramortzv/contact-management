import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import contactsData from "../data/contacts";

import ContactsHeader from "../components/contacts/ContactsHeader";
import ContactsToolbar from "../components/contacts/ContactsToolbar";
import ContactsTable from "../components/contacts/ContactsTable";

function ContactsPage() {
    const { t } = useTranslation();

    const [contacts] = useState(contactsData);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");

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
            <ContactsHeader onAddContact={() => {}} />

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
                    contacts={filteredContacts}
                    onEdit={() => {}}
                    onDelete={() => {}}
                    onToggleFavorite={() => {}}
                />
            </div>
        </div>
    );
}

export default ContactsPage;

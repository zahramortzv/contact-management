import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ArrowUpRight, Mail, Phone, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { fetchContacts } from "../../redux/features/contacts/contactsSlice";
import ErrorAlert from "../common/ErrorAlert";

function RecentContacts() {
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

    // Display the first five contacts
    const recentContacts = contacts.slice(0, 5);

    return (
        <section className="overflow-hidden rounded-3xl border border-[#EEEAF6] bg-white shadow-sm shadow-[#29243C]/[0.03]">
            {/* Section Header */}
            <div className="flex flex-col gap-3 border-b border-[#F1EEF7] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                <div>
                    <div className="flex items-center gap-2">
                        <h2 className="text-lg font-extrabold text-[#29243C]">
                            {t("dashboard.recentContacts")}
                        </h2>

                        <span className="rounded-full bg-[#F1EDFF] px-2.5 py-1 text-[11px] font-bold text-[#8973BB]">
                            {t("dashboard.newCount", {
                                count: recentContacts.length,
                            })}
                        </span>
                    </div>

                    <p className="mt-1 text-sm text-[#9993A8]">
                        {t("dashboard.recentContactsDescription")}
                    </p>
                </div>

                <Link
                    to="/contacts"
                    className="flex w-fit items-center gap-1 text-sm font-bold text-[#8973BB] transition-all hover:gap-2"
                >
                    {t("dashboard.viewAll")}
                    <ArrowUpRight size={17} />
                </Link>
            </div>

            {/* Contacts List */}
            <div className="divide-y divide-[#F3F0F7]">
                {loading ? (
                    <div className="py-12 text-center text-sm text-[#9993A8]">
                        {t("contacts.loading")}
                    </div>
                ) : error ? (
                    <div className="space-y-3 px-5 py-8">
                        <ErrorAlert
                            message={error || t("contacts.loadError")}
                        />

                        <button
                            onClick={() => dispatch(fetchContacts())}
                            className="text-sm font-semibold text-[#D99FB4] hover:underline"
                        >
                            {t("contacts.tryAgain")}
                        </button>
                    </div>
                ) : recentContacts.length === 0 ? (
                    <div className="py-12 text-center text-sm text-[#9993A8]">
                        {t("contacts.emptyTitle")}
                    </div>
                ) : (
                    recentContacts.map((contact) => (
                        <article
                            key={contact.id}
                            className="group flex flex-col gap-3 px-5 py-4 transition-colors duration-200 hover:bg-[#FAF9FE] sm:flex-row sm:items-center sm:justify-between sm:px-6"
                        >
                            {/* Contact Information */}
                            <div className="flex min-w-0 items-center gap-3">
                                <div className="relative shrink-0">
                                    <img
                                        src={contact.avatar}
                                        alt={contact.name}
                                        className="h-12 w-12 rounded-2xl object-cover ring-2 ring-white shadow-sm"
                                    />

                                    <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-[#A8E1C5]">
                                        <span className="h-1.5 w-1.5 rounded-full bg-[#419B70]" />
                                    </span>
                                </div>

                                <div className="min-w-0">
                                    <h3 className="truncate text-sm font-bold text-[#29243C] transition-colors group-hover:text-[#8973BB]">
                                        {contact.name}
                                    </h3>

                                    <div className="mt-1 flex min-w-0 items-center gap-1.5 text-xs text-[#9993A8]">
                                        <Mail size={13} className="shrink-0" />
                                        <span className="truncate">
                                            {contact.email}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Details */}
                            <div className="flex flex-wrap items-center justify-between gap-3 pl-[60px] sm:justify-end sm:pl-0">
                                <div className="flex items-center gap-1.5 text-xs text-[#77718A]">
                                    <Phone size={14} className="shrink-0" />
                                    <span>{contact.phone}</span>
                                </div>
                            </div>
                        </article>
                    ))
                )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-[#F1EEF7] bg-[#FCFBFE] px-5 py-4 sm:px-6">
                <div className="flex items-center gap-2 text-xs text-[#9993A8]">
                    <Users size={15} />
                    <span>
                        {t("dashboard.showingRecentContacts", {
                            count: recentContacts.length,
                        })}
                    </span>
                </div>

                <span className="text-xs font-semibold text-[#B0AABD]">
                    {t("dashboard.updatedRecently")}
                </span>
            </div>
        </section>
    );
}

export default RecentContacts;

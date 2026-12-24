import { Star, Pencil, Trash2 } from "lucide-react";
import { useTranslation } from "react-i18next";

function ContactRow({
    contact,
    onEdit,
    onDelete,
    onToggleFavorite,
    showActions = true,
}) {
    const { t } = useTranslation();

    const categoryStyles = {
        Work: "bg-[#F0ECFF] text-[#8973BB]",
        Personal: "bg-[#FFF0F5] text-[#E879A9]",
        Family: "bg-[#EAF8F1] text-[#55A985]",
    };

    return (
        <tr className="transition hover:bg-[#FAF9FE]">
            <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                    <img
                        src={contact.avatar}
                        alt={contact.name}
                        className="h-11 w-11 rounded-full object-cover"
                    />

                    <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#29243C]">
                            {contact.name}
                        </p>
                        <p className="mt-1 text-xs text-[#AAA4BA]">
                            {contact.company || ""}
                        </p>
                    </div>
                </div>
            </td>

            <td className="px-6 py-4 text-sm text-[#77718A]">
                {contact.email}
            </td>

            <td className="px-6 py-4 text-sm text-[#77718A]">
                {contact.phone}
            </td>

            <td className="px-6 py-4">
                <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        categoryStyles[contact.category] ||
                        "bg-gray-100 text-gray-600"
                    }`}
                >
                    {t(`contacts.categories.${contact.category}`, {
                        defaultValue: contact.category,
                    })}
                </span>
            </td>

            <td className="px-6 py-4">
                <div className="flex items-center justify-center gap-2">
                    <button
                        type="button"
                        onClick={() => onToggleFavorite(contact.id)}
                        aria-label={t("contacts.toggleFavorite")}
                        className="rounded-lg p-2 transition hover:bg-[#FFF8E7]"
                    >
                        <Star
                            size={17}
                            className={
                                contact.isFavorite
                                    ? "fill-[#FFD66B] text-[#E5AE27]"
                                    : "text-[#AAA4BA]"
                            }
                        />
                    </button>

                    {showActions && (
                        <>
                            <button
                                type="button"
                                onClick={() => onEdit(contact)}
                                aria-label={t("contacts.edit")}
                                className="rounded-lg p-2 text-[#8973BB] transition hover:bg-[#F0ECFF]"
                            >
                                <Pencil size={17} />
                            </button>

                            <button
                                type="button"
                                onClick={() => onDelete(contact.id)}
                                aria-label={t("contacts.delete")}
                                className="rounded-lg p-2 text-[#F07878] transition hover:bg-[#FFF0F0]"
                            >
                                <Trash2 size={17} />
                            </button>
                        </>
                    )}
                </div>
            </td>
        </tr>
    );
}

export default ContactRow;

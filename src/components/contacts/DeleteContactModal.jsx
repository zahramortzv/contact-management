import { useTranslation } from "react-i18next";
import { AlertTriangle, X } from "lucide-react";

function DeleteContactModal({ contact, onConfirm, onCancel }) {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === "fa";

    if (!contact) return null;

    return (
        <div
            dir={isRTL ? "rtl" : "ltr"}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
            <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-50 text-red-500">
                        <AlertTriangle size={24} />
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                <h2 className="mt-5 text-lg font-semibold text-gray-800">
                    {t("contacts.deleteModal.title")}
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    {t("contacts.deleteModal.message", {
                        name: contact.name,
                    })}
                </p>

                <div className="mt-6 flex justify-end gap-3">
                    <button
                        type="button"
                        onClick={onCancel}
                        className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
                    >
                        {t("common.cancel")}
                    </button>

                    <button
                        type="button"
                        onClick={onConfirm}
                        className="rounded-xl bg-red-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-red-600"
                    >
                        {t("contacts.deleteModal.confirm")}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DeleteContactModal;

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useTranslation } from "react-i18next";
import { X } from "lucide-react";
import { useEffect } from "react";

function ContactForm({
    onSubmit,
    onCancel,
    initialData,
    isSubmitting = false,
}) {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.language === "fa";

    const schema = yup.object({
        name: yup.string().required(t("contacts.form.nameError")),
        email: yup
            .string()
            .email(t("contacts.form.emailError"))
            .required(t("contacts.form.emailError")),
        phone: yup.string().required(t("contacts.form.phoneError")),
        company: yup.string(),
        category: yup
            .string()
            .oneOf(["Work", "Personal", "Family"])
            .required(t("contacts.form.category")),
    });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            company: "",
            category: "Work",
        },
    });

    useEffect(() => {
        if (initialData) {
            reset(initialData);
        } else {
            reset({
                name: "",
                email: "",
                phone: "",
                company: "",
                category: "Work",
            });
        }
    }, [initialData, reset]);

    const inputClass =
        "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#A995D5] focus:ring-2 focus:ring-[#A995D5]/20";

    return (
        <div
            dir={isRTL ? "rtl" : "ltr"}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
        >
            <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-semibold text-gray-800">
                            {initialData
                                ? t("contacts.form.editTitle")
                                : t("contacts.form.addTitle")}
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            {t("contacts.form.description")}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onCancel}
                        disabled={isSubmitting}
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("contacts.form.name")}
                        </label>
                        <input
                            {...register("name")}
                            placeholder={t("contacts.form.namePlaceholder")}
                            className={inputClass}
                        />
                        {errors.name && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("contacts.form.email")}
                        </label>
                        <input
                            {...register("email")}
                            type="email"
                            placeholder={t("contacts.form.emailPlaceholder")}
                            className={inputClass}
                        />
                        {errors.email && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("contacts.form.phone")}
                        </label>
                        <input
                            {...register("phone")}
                            placeholder={t("contacts.form.phonePlaceholder")}
                            className={inputClass}
                        />
                        {errors.phone && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.phone.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("contacts.form.company")}
                        </label>
                        <input
                            {...register("company")}
                            placeholder={t("contacts.form.companyPlaceholder")}
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-sm font-medium text-gray-700">
                            {t("contacts.form.category")}
                        </label>
                        <select
                            {...register("category")}
                            className={inputClass}
                        >
                            <option value="Work">
                                {t("contacts.form.work")}
                            </option>
                            <option value="Personal">
                                {t("contacts.form.personal")}
                            </option>
                            <option value="Family">
                                {t("contacts.form.family")}
                            </option>
                        </select>
                    </div>

                    <div className="flex justify-end gap-3 pt-3">
                        <button
                            type="button"
                            onClick={onCancel}
                            disabled={isSubmitting}
                            className="rounded-xl border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {t("common.cancel")}
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="rounded-xl bg-[#A995D5] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#8973BB] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {isSubmitting
                                ? t("common.loading")
                                : initialData
                                  ? t("contacts.form.save")
                                  : t("contacts.form.add")}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ContactForm;

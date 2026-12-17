import { useTranslation } from "react-i18next";
import { ShieldCheck, LockKeyhole } from "lucide-react";

function AccountSettings() {
    const { t } = useTranslation();

    return (
        <section className="rounded-2xl border border-[#F1E4EA] bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center gap-3">
                <div className="rounded-xl bg-[#F8E9EF] p-3 text-[#713D53]">
                    <ShieldCheck size={22} />
                </div>

                <div>
                    <h2 className="text-lg font-bold text-[#29243C]">
                        {t("settings.account")}
                    </h2>

                    <p className="text-sm text-gray-500">
                        {t("settings.accountDescription")}
                    </p>
                </div>
            </div>

            <div className="flex items-start gap-3 rounded-xl bg-[#F8E9EF] p-4">
                <LockKeyhole
                    size={20}
                    className="mt-1 shrink-0 text-[#713D53]"
                />

                <div>
                    <h3 className="font-semibold text-[#713D53]">
                        Account security
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-gray-600">
                        Account security settings will be available once
                        authentication is implemented.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default AccountSettings;

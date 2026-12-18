import { useState } from "react";
import { useTranslation } from "react-i18next";
import { UserRound, Save } from "lucide-react";

function ProfileSettings() {
    const { t } = useTranslation();

    const [profile, setProfile] = useState(() => {
        const savedProfile = localStorage.getItem("contactly-profile");

        return savedProfile
            ? JSON.parse(savedProfile)
            : {
                  name: "Alex Morgan",
                  email: "alex.morgan@example.com",
                  jobTitle: "Frontend Developer",
              };
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        localStorage.setItem("contactly-profile", JSON.stringify(profile));

        alert(t("settings.profileSaved"));
    };

    const inputClass =
        "w-full rounded-xl border border-[#EEEAF6] bg-white px-4 py-3 text-sm text-[#29243C] outline-none transition focus:border-[#8973BB] focus:ring-4 focus:ring-[#8973BB]/10";

    return (
        <div className="rounded-3xl border border-[#EEEAF6] bg-white p-6 sm:p-8">
            <div className="mb-7 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCEAF1] text-[#8973BB]">
                    <UserRound size={22} />
                </div>

                <div>
                    <h3 className="font-bold text-[#29243C]">
                        {t("settings.profile")}
                    </h3>
                    <p className="mt-1 text-xs text-[#9993A8]">
                        {t("settings.profileDescription")}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                    <label className="mb-2 block text-sm font-semibold text-[#29243C]">
                        {t("settings.fullName")}
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={profile.name}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-[#29243C]">
                        {t("settings.email")}
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={profile.email}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>

                <div>
                    <label className="mb-2 block text-sm font-semibold text-[#29243C]">
                        {t("settings.jobTitle")}
                    </label>

                    <input
                        type="text"
                        name="jobTitle"
                        value={profile.jobTitle}
                        onChange={handleChange}
                        className={inputClass}
                    />
                </div>

                <div className="flex justify-end pt-2">
                    <button
                        type="submit"
                        className="flex items-center gap-2 rounded-xl bg-[#8973BB] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#8973BB]"
                    >
                        <Save size={17} />
                        {t("settings.saveChanges")}
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ProfileSettings;

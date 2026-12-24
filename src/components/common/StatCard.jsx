import { Users, Heart, UserPlus, UsersRound, TrendingUp } from "lucide-react";
import { useTranslation } from "react-i18next";

const iconMap = {
    users: Users,
    heart: Heart,
    "user-plus": UserPlus,
    "users-round": UsersRound,
};

const colorMap = {
    purple: {
        background: "bg-[#EAE3FF]",
        icon: "bg-[#D9CBFF] text-[#8973BB]",
        change: "text-[#8973BB]",
    },
    pink: {
        background: "bg-[#FFE6DF]",
        icon: "bg-[#FFD2C6] text-[#EF806C]",
        change: "text-[#EF806C]",
    },
    green: {
        background: "bg-[#DFF5E9]",
        icon: "bg-[#C5EBD7] text-[#3E9E72]",
        change: "text-[#3E9E72]",
    },
    yellow: {
        background: "bg-[#FFF1C9]",
        icon: "bg-[#FFE5A0] text-[#B78B26]",
        change: "text-[#B78B26]",
    },
};

function StatCard({ stat }) {
    const Icon = iconMap[stat.icon];
    const colors = colorMap[stat.color];
    const { t } = useTranslation();
    return (
        <article
            className={`rounded-3xl ${colors.background} p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-[#29243C]/5 sm:p-6`}
        >
            <div className="flex items-start justify-between">
                <div
                    className={`flex h-11 w-11 items-center justify-center rounded-2xl ${colors.icon}`}
                >
                    {Icon && <Icon size={21} strokeWidth={2} />}
                </div>

                {stat.change && (
                    <span
                        className={`flex items-center gap-1 rounded-full bg-white/70 px-2.5 py-1 text-xs font-bold ${colors.change}`}
                    >
                        <TrendingUp size={13} />
                        {stat.change}
                    </span>
                )}
            </div>

            <div className="mt-6">
                <p className="text-sm font-medium text-[#77718A]">
                    {t(`dashboard.${stat.title}`)}
                </p>

                <h3 className="mt-1 text-3xl font-extrabold tracking-tight text-[#29243C]">
                    {stat.value}
                </h3>

                <p className="mt-2 text-xs text-[#898398]">
                    {t(`dashboard.${stat.description}`)}
                </p>
            </div>
        </article>
    );
}

export default StatCard;

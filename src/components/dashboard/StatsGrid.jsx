import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";

import StatCard from "../common/StatCard";

function StatsGrid() {
    const { t } = useTranslation();

    const contacts = useSelector((state) => state.contacts.contacts);
    const loading = useSelector((state) => state.contacts.loading);

    const dashboardStats = [
        {
            id: 1,
            title: "totalContacts",
            value: contacts.length,
            icon: "users",
            color: "purple",
            change: " ",
            description: "totalContactsDescription",
        },
        {
            id: 2,
            title: "favorites",
            value: contacts.filter((contact) => contact.isFavorite).length,
            icon: "heart",
            color: "pink",
            change: " ",
            description: "favoritesDescription",
        },
        {
            id: 3,
            title: "workContacts",
            value: contacts.filter((contact) => contact.category === "Work")
                .length,
            icon: "user-plus",
            color: "green",
            change: " ",
            description: "workContactsDescription",
        },
        {
            id: 4,
            title: "personalContacts",
            value: contacts.filter((contact) => contact.category === "Personal")
                .length,
            icon: "users-round",
            color: "yellow",
            change: " ",
            description: "personalContactsDescription",
        },
    ];

    if (loading) {
        return (
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="h-36 animate-pulse rounded-3xl bg-[#F7F3F5]"
                    />
                ))}
            </section>
        );
    }

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardStats.map((stat) => (
                <StatCard key={stat.id} stat={stat} />
            ))}
        </section>
    );
}

export default StatsGrid;

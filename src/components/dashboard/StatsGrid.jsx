import StatCard from "../common/StatCard";
import { dashboardStats } from "../../data/mockData";

function StatsGrid() {

    return (
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {dashboardStats.map((stat) => (
                <StatCard key={stat.id} stat={stat} />
            ))}
        </section>
    );
}

export default StatsGrid;

import WelcomeSection from "../components/dashboard/WelcomeSection";
import StatsGrid from "../components/dashboard/StatsGrid";
import RecentContacts from "../components/dashboard/RecentContacts";
import ActivityChart from "../components/dashboard/ActivityChart";

function DashboardPage() {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <WelcomeSection />
            <StatsGrid />
            <ActivityChart />
            <RecentContacts />
        </div>
    );
}

export default DashboardPage;

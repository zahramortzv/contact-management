import WelcomeSection from "../components/dashboard/WelcomeSection";
import StatsGrid from "../components/dashboard/StatsGrid";
import RecentContacts from "../components/dashboard/RecentContacts";

function DashboardPage() {
    return (
        <div className="mx-auto max-w-7xl space-y-8">
            <WelcomeSection />
            <StatsGrid />
            <RecentContacts />
        </div>
    );
}

export default DashboardPage;

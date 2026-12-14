import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function MainLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="flex min-h-screen bg-[#F7F5FC]">
            {/* Mobile Overlay */}
            {isSidebarOpen && (
                <button
                    onClick={closeSidebar}
                    className="fixed inset-0 z-40 bg-[#29243C]/40 backdrop-blur-[2px] lg:hidden"
                    aria-label="Close sidebar"
                />
            )}

            {/* Sidebar */}
            <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

            {/* Main Content */}
            <div className="flex min-h-screen min-w-0 flex-1 flex-col">
                <Header onMenuClick={() => setIsSidebarOpen((prev) => !prev)} />

                <main className="flex-1 p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default MainLayout;

import { useState } from "react";
import Sidebar from "../components/layout/sidebar";
import Navbar from "../components/layout/navbar";
import { Outlet } from "react-router-dom";
import Footer from "../pages/footer";
import DashboardLoading from "../loading/dashboardLoading";

function SharedLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const openSidebar = () => setIsSidebarOpen(true);
    const closeSidebar = () => setIsSidebarOpen(false);

    return (
        <div className="min-h-screen bg-[#172C2A]">

            <Sidebar
                isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />

            <div className="min-w-0 md:ml-64">
                <Navbar onMenuClick={openSidebar} />

                <main className="p-4 sm:p-6 lg:p-8">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
    );
}

export default SharedLayout;
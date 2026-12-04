import Sidebar from "./Sidebar";
import TopNavbar from "./TopNavbar";

import { Outlet } from "react-router";



function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar />

      <div className="flex-1">

        <TopNavbar />

        <main className="p-6">
          <Outlet />
        </main>

      </div>

    </div>
  );
}

export default DashboardLayout;
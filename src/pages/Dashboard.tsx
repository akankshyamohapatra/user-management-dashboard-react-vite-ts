
import SummaryCard from "@/components/dashboard/SummaryCard";

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Dashboard Heading */}

      <div>
        <h2 className="text-2xl font-bold">
          Dashboard Overview
        </h2>

        <p className="text-gray-500 mt-1">
          Welcome to your Admin Dashboard.
        </p>
      </div>


      {/* Summary Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <SummaryCard
          title="Total Users"
          value={10}
          description="Registered users"
        />

        <SummaryCard
          title="Active Users"
          value={8}
          description="Currently active"
        />

      </div>

    </div>
  );
}

export default Dashboard;

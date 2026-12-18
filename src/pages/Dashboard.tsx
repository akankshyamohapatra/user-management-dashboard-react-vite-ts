
import SummaryCard from "@/components/dashboard/SummaryCard";

import { useEffect, useState } from "react";

import type { User } from "@/types/type";

import { getUsers } from "@/services/apiService";

function Dashboard() {

    const [users, setUsers] = useState<User[]>([])

    const [loading, setLoading] = useState<boolean>(true);

    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        async function fetchUsers() {
            try{
                const data = await getUsers();
                setUsers(data);
            } catch (error){
                setError("Unable to fetch dashboard statistics");
                console.error(error);
            } finally{
                setLoading(false);
            }
        }

        fetchUsers();
    }, []);


    if(loading){
        return <p>Loading dashboard statistics...</p>
    }

    if(error){
        return <p className="text-red-500">{error}</p>
    }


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
          value={users.length}
          description="Registered users"
        />

        {/* <SummaryCard
          title="Active Users"
          value={8}
          description="Currently active"
        /> */}

      </div>

    </div>
  );
}

export default Dashboard;

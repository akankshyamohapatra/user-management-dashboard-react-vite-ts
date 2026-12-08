
import { useEffect, useState } from "react";

import type { User } from "@/types/type";

import { getUsers } from "@/services/apiService"; 

import UserTable from "../components/users/UserTable";

function Users() {

  const [users, setUsers] = useState<User[]>([]);

  const [loading, setLoading] = useState<boolean>(true);

  const [error, setError] = useState<string | null>(null);


  useEffect(() => {

    async function fetchUsers() {

      try {

        const data = await getUsers();

        setUsers(data);

      } catch (err) {

        setError("Unable to load users");

      } finally {

        setLoading(false);

      }

    }

    fetchUsers();

  }, []);


  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }


  return (

    <div className="space-y-6">

      <div>

        <h2 className="text-2xl font-bold">
          Users
        </h2>

        <p className="text-gray-500 mt-1">
          Manage your users
        </p>

      </div>

      <UserTable users={users} />

    </div>

  );
}

export default Users;

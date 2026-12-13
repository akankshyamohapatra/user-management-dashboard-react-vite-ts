
import { useEffect, useState } from "react";

import type { User } from "@/types/type"; 

import { getUsers, createUser, updateUser } from "@/services/apiService"; 

import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
  } from "../components/ui/dialog";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [creating, setCreating] = useState<boolean>(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // Fetch users
  useEffect(() => {
    async function fetchUsers() {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch {
        setError("Unable to load users");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  // Create a new user
  async function handleCreateUser(userData: {
    name: string;
    email: string;
    phone: string;
  }) {
    try {
      setCreating(true);
      setCreateError(null);

      const createdUser = await createUser(userData);

      const newUser: User = {
        ...createdUser,
        username: createdUser.name,
      };

      setUsers((currentUsers) => [...currentUsers, newUser]);

      setDialogOpen(false);

    } catch {
      setCreateError("Unable to create user");
    } finally {
      setCreating(false);
    }
  }

  //handle editing

function handleEditUser(user: User) {

setSelectedUser(user);
setDialogOpen(true);
}




async function handleSubmitUser(userData: {
    name: string;
    email: string;
    phone: string;
  }) {
    try {
      setCreating(true);
      setCreateError(null);
  
      if (selectedUser) {
        // UPDATE existing user
  
        const updatedUser: User = {
          ...selectedUser,
          ...userData,
        };
  
        const response = await updateUser(updatedUser);
  
        setUsers((currentUsers) =>
          currentUsers.map((user) =>
            user.id === selectedUser.id ? response : user
          )
        );
  
      } else {
        // CREATE new user
  
        const createdUser = await createUser(userData);
  
        const newUser: User = {
          ...createdUser,
          username: createdUser.name,
        };
  
        setUsers((currentUsers) => [...currentUsers, newUser]);
      }
  
      setDialogOpen(false);
      setSelectedUser(null);
  
    } catch {
      setCreateError(
        selectedUser
          ? "Unable to update user"
          : "Unable to create user"
      );
    } finally {
      setCreating(false);
    }
  }
  








  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p className="text-red-500">{error}</p>;
  }

  
return (
    <div className="space-y-6">
  
      <div className="flex items-center justify-between">
  
        <div>
          <h2 className="text-2xl font-bold">Users</h2>
          <p className="text-gray-500 mt-1">
            Manage your users
          </p>
        </div>
  
        <button
          onClick={() => setDialogOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
        >
          Add User
        </button>
  
      </div>
  
      <Dialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      >
        <DialogContent>
  
          <DialogHeader>
            <DialogTitle>{selectedUser? "Edit User" : "Add New User"}</DialogTitle>
  
            <DialogDescription>
            {selectedUser
             ? "Update the user's information."
            : "Enter the details below to create a new user."}
            </DialogDescription>
          </DialogHeader>
  
          <UserForm 
          onSubmit={handleSubmitUser} 
          intialData={selectedUser}
          submitLabel={selectedUser ? "Save Changes" : "Save User"}
          />
  
          {creating && (
            <p className="text-sm text-blue-500">
              Creating user...
            </p>
          )}
  
          {createError && (
            <p className="text-sm text-red-500">
              {createError}
            </p>
          )}
  
        </DialogContent>
      </Dialog>
  
      <UserTable 
      users={users} 
      onEdit={handleEditUser}
      />
  
    </div>
  );
  
}

export default Users;

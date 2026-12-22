
import { useEffect, useState } from "react";

import { Input} from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import type { User } from "@/types/type"; 

import { getUsers, createUser, updateUser,deleteUser } from "@/services/apiService"; 

import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";

import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
  } from "../components/ui/dialog";

  import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
  } from "../components/ui/alert-dialog";

function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const [creating, setCreating] = useState<boolean>(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const [dialogOpen, setDialogOpen] = useState(false);

  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const [searchTerm, setSearchTerm] = useState("");

  const [currentPage, setCurrentPage] = useState(1);

  const [usersPerPage] = useState(5);

  const indexOfLastUser = currentPage * usersPerPage;

  const indexOfFirstUser = indexOfLastUser - usersPerPage;



const filteredUsers = users.filter((user) => 

    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) 
);


const currentUsers = filteredUsers.slice(
    indexOfFirstUser,
    indexOfLastUser
);


const totalPages = Math.ceil(filteredUsers.length / usersPerPage);


useEffect(() => {
    if(totalPages === 0){
        setCurrentPage(1);
    } else if (currentPage > totalPages){
        setCurrentPage(totalPages);
    }
},[currentPage, totalPages]);






function goToNextPage() {
    setCurrentPage((previousPage) => previousPage + 1);
}

function goToPreviousPage() {
    setCurrentPage((previousPage) => previousPage - 1);  
}


useEffect(() => {

    setCurrentPage(1);
}, [searchTerm])




  // Fetch users

  async function fetchUsers() {
    try {
      setLoading(true);
      setError(null);


      const data = await getUsers();
      setUsers(data);
    } catch {
      setError("Unable to load users");
    } finally {
      setLoading(false);
    }
  }






  useEffect(() => {
    // async function fetchUsers() {
    //     try {
    //       const data = await getUsers();
    //       setUsers(data);
    //     } catch {
    //       setError("Unable to load users");
    //     } finally {
    //       setLoading(false);
    //     }
    //   }

    fetchUsers();
  }, []);




  // Create a new user

//   async function handleCreateUser(userData: {
//     name: string;
//     email: string;
//     phone: string;
//   }) {
//     try {
//       setCreating(true);
//       setCreateError(null);

//       const createdUser = await createUser(userData);

//       const newUser: User = {
//         ...createdUser,
//         username: createdUser.name,
//       };

//       setUsers((currentUsers) => [...currentUsers, newUser]);

//       setDialogOpen(false);

//     } catch {
//       setCreateError("Unable to create user");
//     } finally {
//       setCreating(false);
//     }
//   }




  //handle editing

function handleEditUser(user: User) {

setSelectedUser(user);
setDialogOpen(true);
setCreateError(null);
}



//handle submit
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
  

//handle delete

function handleDeleteUser(user: User) {

    setUserToDelete(user);
}


async function confirmDeleteUser(){
    if(!userToDelete) return;

    try{
        await deleteUser(userToDelete.id);

        setUsers((currentUsers) =>
        currentUsers.filter((user) => user.id !== userToDelete.id)
        );

        setUserToDelete(null);
    } catch {
        setCreateError("Unable to delete user");
    }
}










  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return (
        <div>
    <p className="text-red-500">{error}</p>

    <Button 
    onClick = {fetchUsers}
    className="mt-5"
    >Retry</Button>

</div>
);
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
          onClick={() => {setDialogOpen(true);
            setSelectedUser(null);
            setCreateError(null);
          }}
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
          initialData={selectedUser}
          submitLabel={selectedUser ? "Save Changes" : "Save User"}
          apiError={createError}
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





      <AlertDialog
  open={userToDelete !== null}
  onOpenChange={(open) => {
    if (!open) {
      setUserToDelete(null);
    }
  }}
>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>
        Are you absolutely sure?
      </AlertDialogTitle>

      <AlertDialogDescription>
        This action cannot be undone. This will delete{" "}
        {userToDelete?.name} from your user list.
      </AlertDialogDescription>
    </AlertDialogHeader>

    <AlertDialogFooter>
      <AlertDialogCancel>
        Cancel
      </AlertDialogCancel>

      <AlertDialogAction onClick={confirmDeleteUser}>
        Delete
      </AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>



{/* <div className="flex items-center justify-between gap-4"> */}

<div className="space-y-4">
<label className="font-bold"> Search Users :</label>

  <Input
    placeholder="Search by name or email..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />
</div>





  
      <UserTable 
    // users={users}  first step
    //   users={filteredUsers}  2nd step
    users={currentUsers} 
      onEdit={handleEditUser}
      onDelete={handleDeleteUser}
      />





<div className="flex items-center justify-between mt-4">

  <Button
    variant="outline"
    onClick={goToPreviousPage}
    disabled={currentPage === 1}
  >
    Previous
  </Button>

  <p className="text-sm">
    Page {currentPage} of {totalPages}
  </p>

  <Button
    variant="outline"
    onClick={goToNextPage}
    disabled={currentPage === totalPages || totalPages === 0}
  >
    Next
  </Button>

</div>






  
    </div>
  );
  
}

export default Users;

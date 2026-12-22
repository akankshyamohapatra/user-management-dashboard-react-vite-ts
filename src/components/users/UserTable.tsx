
import type { User } from "@/types/type"; 

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from "../ui/table"; 

  

interface UserTableProps {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}

function UserTable({ users, onEdit,onDelete }: UserTableProps) {

  return (
    <div className="bg-white rounded-xl border shadow-sm">


      <Table>

        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

        {users.length === 0 ? (
    <TableRow>
      <TableCell colSpan={5} className=" h-40 text-center">
      <div className="flex flex-col items-center justify-center">

      <p className="text-base font-medium text-gray-700">
        No users found.
        </p>

        <p className="mt-1 text-sm text-gray-500">
      Try changing your search or add a new user.
    </p>
        </div>
      </TableCell>
    </TableRow>
  ) : (

          users.map((user) => (

            <TableRow key={user.id} className="transition-colors hover:bg-gray-50">

              <TableCell>{user.id}</TableCell>

              <TableCell>{user.name}</TableCell>

              <TableCell>{user.email}</TableCell>

              <TableCell>{user.phone}</TableCell>

              <TableCell>
              <div className="flex gap-3">
                <button
                    onClick = {() => onEdit(user)}
                    className="text-blue-600 hover:underline"
                    >
                        Edit
                </button>

                <button
                    onClick = {() => onDelete(user)}
                    className="text-red-600 hover:underline"
                    >
                       Delete
                </button>
                </div>
              </TableCell>

            </TableRow>

          ))
        )}
        

        </TableBody>

      </Table>

      </div>
    
  );
}

export default UserTable;

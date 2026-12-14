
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
      <TableCell colSpan={5} className="text-center">
        No users found.
      </TableCell>
    </TableRow>
  ) : (

          users.map((user) => (

            <TableRow key={user.id}>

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
                    className="text-blue-600 hover:underline"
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

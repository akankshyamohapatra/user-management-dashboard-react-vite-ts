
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
}

function UserTable({ users, onEdit }: UserTableProps) {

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

          {users.map((user) => (

            <TableRow key={user.id}>

              <TableCell>{user.id}</TableCell>

              <TableCell>{user.name}</TableCell>

              <TableCell>{user.email}</TableCell>

              <TableCell>{user.phone}</TableCell>

              <TableCell>
                <button
                    onClick = {() => onEdit(user)}
                    className="text-blue-600 hover:underline"
                    >
                        Edit
                </button>
              </TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </div>
  );
}

export default UserTable;

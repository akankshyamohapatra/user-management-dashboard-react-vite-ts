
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
}

function UserTable({ users }: UserTableProps) {

  return (
    <div className="bg-white rounded-xl border shadow-sm">

      <Table>

        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Name</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Phone</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>

          {users.map((user) => (

            <TableRow key={user.id}>

              <TableCell>{user.id}</TableCell>

              <TableCell>{user.name}</TableCell>

              <TableCell>{user.email}</TableCell>

              <TableCell>{user.phone}</TableCell>

            </TableRow>

          ))}

        </TableBody>

      </Table>

    </div>
  );
}

export default UserTable;

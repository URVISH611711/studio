"use client";

import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

// Mock user data
const users = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    registrationDate: "2023-10-27",
    status: "Active",
    role: "User",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    registrationDate: "2023-10-26",
    status: "Active",
    role: "User",
  },
  {
    id: "3",
    name: "Sam Wilson",
    email: "sam.wilson@example.com",
    registrationDate: "2023-10-25",
    status: "Inactive",
    role: "User",
  },
  {
    id: "4",
    name: "Alice Johnson",
    email: "alice.j@example.com",
    registrationDate: "2023-10-24",
    status: "Active",
    role: "User",
  },
  {
    id: "5",
    name: "Bob Brown",
    email: "bob.b@example.com",
    registrationDate: "2023-10-23",
    status: "Banned",
    role: "User",
  },
  {
    id: "6",
    name: "Urvish Baraiya",
    email: "baraiyaurvish611@gmail.com",
    registrationDate: "2023-10-22",
    status: "Active",
    role: "Admin",
  },
];

function getInitials(name: string) {
    const names = name.split(' ');
    if (names.length > 1) {
        return `${names[0][0]}${names[names.length - 1][0]}`;
    }
    return name.substring(0, 2);
}


export function UserTable() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead className="hidden sm:table-cell">Email</TableHead>
            <TableHead className="hidden md:table-cell">Registration Date</TableHead>
            <TableHead className="hidden md:table-cell">Role</TableHead>
            <TableHead className="text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={`https://i.pravatar.cc/40?u=${user.id}`} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <div className="font-medium">{user.name}</div>
                </div>
              </TableCell>
              <TableCell className="hidden sm:table-cell">{user.email}</TableCell>
              <TableCell className="hidden md:table-cell">
                {user.registrationDate}
              </TableCell>
              <TableCell className="hidden md:table-cell">
                 <Badge
                  variant={
                    user.role === "Admin"
                      ? "default"
                      : "secondary"
                  }
                  className="capitalize"
                >
                  {user.role}
                </Badge>
              </TableCell>
              <TableCell className="text-right">
                 <Badge
                  variant={
                    user.status === "Active"
                      ? "default"
                      : user.status === "Inactive"
                      ? "secondary"
                      : "destructive"
                  }
                  className="capitalize"
                >
                  {user.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

"use client";

import { useState } from "react";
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import type { User } from "@/types";

// Mock user data
const users: User[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    registrationDate: "2023-10-27",
    status: "Active",
    role: "User",
    occupation: "Software Engineer",
    courses: "Advanced React, AI Prompt Engineering",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    registrationDate: "2023-10-26",
    status: "Active",
    role: "User",
    occupation: "UX Designer",
    courses: "Figma for UI/UX, Design Thinking Fundamentals",
  },
  {
    id: "3",
    name: "Sam Wilson",
    email: "sam.wilson@example.com",
    registrationDate: "2023-10-25",
    status: "Inactive",
    role: "User",
    occupation: "Project Manager",
    courses: "Agile Project Management",
  },
  {
    id: "4",
    name: "Alice Johnson",
    email: "alice.j@example.com",
    registrationDate: "2023-10-24",
    status: "Active",
    role: "User",
    occupation: "Data Scientist",
    courses: "Machine Learning with Python, Data Visualization",
  },
  {
    id: "5",
    name: "Bob Brown",
    email: "bob.b@example.com",
    registrationDate: "2023-10-23",
    status: "Banned",
    role: "User",
    occupation: "Student",
    courses: "Introduction to Computer Science",
  },
  {
    id: "6",
    name: "Urvish Baraiya",
    email: "baraiyaurvish611@gmail.com",
    registrationDate: "2023-10-22",
    status: "Active",
    role: "Admin",
    occupation: "Cloud Architect",
    courses: "Google Cloud Certification, Kubernetes Deep Dive",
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
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  const handleRowClick = (user: User) => {
    setSelectedUser(user);
  };

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) {
      setSelectedUser(null);
    }
  };

  return (
    <>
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
              <TableRow key={user.id} onClick={() => handleRowClick(user)} className="cursor-pointer">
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

      <Dialog open={!!selectedUser} onOpenChange={handleOpenChange}>
        <DialogContent>
          {selectedUser && (
            <>
              <DialogHeader>
                <DialogTitle>{selectedUser.name}</DialogTitle>
                <DialogDescription>{selectedUser.email}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div>
                  <h4 className="text-sm font-semibold">Occupation</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedUser.occupation || "Not provided"}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">Courses & Skills Improvement</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedUser.courses || "Not provided"}
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

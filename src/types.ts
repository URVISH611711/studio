
export interface User {
  id: string;
  name: string;
  email: string;
  registrationDate: string;
  status: "Active" | "Inactive" | "Banned";
  role: "User" | "Admin";
  occupation?: string;
  courses?: string;
}

"use server";

import * as z from "zod";

const registerSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(8, {
    message: "Password must be at least 8 characters.",
  }),
});

export async function registerUser(values: z.infer<typeof registerSchema>) {
  const validatedFields = registerSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, message: "Invalid fields provided." };
  }

  // Simulate network delay and backend processing
  await new Promise((resolve) => setTimeout(resolve, 1000));

  console.log("Registering user:", validatedFields.data.email);

  // In a real application, you would handle database insertion here.
  // For this example, we always return success.

  return { success: true, message: "Registration successful!" };
}


const occupationSchema = z.object({
  occupation: z.string().min(2, {
    message: "Occupation must be at least 2 characters.",
  }),
  courses: z.string().min(2, {
    message: "Courses must be at least 2 characters.",
  }),
});

export async function updateUserOccupation(values: z.infer<typeof occupationSchema>) {
    const validatedFields = occupationSchema.safeParse(values);

    if (!validatedFields.success) {
        return { success: false, message: "Invalid fields provided." };
    }

    // Simulate network delay and backend processing
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Updating user occupation:", validatedFields.data);

    return { success: true, message: "Information updated successfully!" };
}

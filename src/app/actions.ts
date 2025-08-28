"use server";

import * as z from "zod";
import { generateWelcomeEmail } from "@/ai/flows/welcome-email-flow";
import { sendEmail } from "@/services/email";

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
  
  // Generate and "send" welcome email
  try {
    const emailContent = await generateWelcomeEmail({
      name: validatedFields.data.name,
      email: validatedFields.data.email,
    });
    
    await sendEmail({
      to: validatedFields.data.email,
      subject: "Welcome to Account Forge!",
      body: emailContent,
    });

  } catch (error) {
    console.error("Failed to generate or send welcome email:", error);
    // We can decide if this should fail the registration or not.
    // For now, we'll just log the error and continue.
  }


  // For this example, we always return success.
  return { success: true, message: "Registration successful!" };
}

const loginSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(1, {
    message: "Password is required.",
  }),
});

export async function loginUser(values: z.infer<typeof loginSchema>) {
  const validatedFields = loginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, message: "Invalid fields provided." };
  }

  // Simulate network delay and backend processing
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  // In a real app, you'd verify credentials against a database.
  // For this example, we'll accept any login.
  console.log("Logging in user:", validatedFields.data.email);


  // We'll return a dummy name since we don't have a database.
  return { success: true, message: "Login successful!", name: "Existing User" };
}

const adminLoginSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(1, {
    message: "Password is required.",
  }),
});

export async function loginAdmin(values: z.infer<typeof adminLoginSchema>) {
  const validatedFields = adminLoginSchema.safeParse(values);

  if (!validatedFields.success) {
    return { success: false, message: "Invalid fields provided." };
  }

  // Simulate network delay and backend processing
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  const { email, password } = validatedFields.data;

  if (email === "baraiyaurvish611@gmail.com" && password === "Urvish123") {
    console.log("Admin login successful:", email);
    return { success: true, message: "Admin login successful!" };
  }
  
  console.log("Admin login failed for:", email);
  return { success: false, message: "Invalid email or password." };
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

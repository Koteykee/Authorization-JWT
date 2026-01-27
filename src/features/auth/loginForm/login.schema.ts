import { z } from "zod";

export const loginSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, { message: "Enter username" })
    .max(30, { message: "Username must be at most 30 characters" })
    .nonempty("Username is required"),
  password: z
    .string()
    .trim()
    .min(3, { message: "Password must be at least 3 characters" })
    .max(30, { message: "Password must be at most 30 characters" })
    .nonempty("Password is required"),
});

export type LoginFormData = z.infer<typeof loginSchema>;

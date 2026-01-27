import { z } from "zod";

export const registrationSchema = z
  .object({
    username: z
      .string()
      .trim()
      .min(4, { message: "Login must be at least 4 characters" })
      .max(30, { message: "Login must be at most 30 characters" })
      .nonempty("Username is required"),
    password: z
      .string({ message: "" })
      .trim()
      .min(4, { message: "Password must be at least 4 characters" })
      .max(30, { message: "Password must be at most 30 characters" })
      .nonempty("Password is required"),
    confirmPassword: z.string().trim(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type RegistrationFormData = z.infer<typeof registrationSchema>;

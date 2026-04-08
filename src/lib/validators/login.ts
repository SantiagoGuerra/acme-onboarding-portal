import { z } from "zod";
import { emailSchema } from "./email";

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

export function validateLogin(email: string, password: string): {
  valid: boolean;
  error?: string;
} {
  const result = loginSchema.safeParse({ email, password });
  if (result.success) {
    return { valid: true };
  }
  return {
    valid: false,
    error: result.error.issues[0]?.message || "Invalid credentials",
  };
}

import * as z from "zod";

export const forgotPasswordValidator = z.object({
  email: z.string().email(),
});

export const tempPasswordValidator = z.object({
  password: z.string().min(6).max(6),
});

export const updatePasswordValidator = z
  .object({
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword);

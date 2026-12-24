import * as z from "zod";

const signupValidator = z.object({
  fullName: z.string().min(1).max(32),
  email: z.email(),
  password: z.string().min(8),
  acceptTerms: z.boolean().refine((data) => data === true),
});

export default signupValidator;

import * as z from "zod";

const loginValidator = z.object({
  email: z.email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default loginValidator;

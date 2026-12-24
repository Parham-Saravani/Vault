import * as z from "zod";

const loginValidator = z.object({
  email: z.email(),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export default loginValidator;

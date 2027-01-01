import generateToken from "@/lib/generateToken";
import { takeUserData } from "@/lib/query";
import loginValidator from "@/Validators/loginValidator";
import bcrypt from "bcrypt";

export async function POST(request: Request) {
  const { email, password } = await request.json();
  console.log(email);
  
  const isDataValid = loginValidator.safeParse({ email, password });
  if (isDataValid.success) {
    const userData = await takeUserData(email);
    if (userData === "USER_NOT_FOUND") {
      return Response.json({ message: "USER_NOT_FOUND" }, { status: 404 });
    }
    const deHashPassword = await bcrypt.compare(password, userData.password);
    if (!deHashPassword) {
      return Response.json(
        { message: "EMAIL_PASSWORD_INCORRECT" },
        { status: 404 },
      );
    }
    const token = generateToken(userData.id);
    return Response.json(
      { message: "LOGIN_SUCCESS" },
      {
        headers: {
          "Set-Cookie": `auth-token=${token};HttpOnly; Secure; Path=/; Max-Age=604800`,
        },
      },
    );
  }
  return new Response(
    JSON.stringify({ message: "email and password are required!" }),
    { status: 400 },
  );
}

import generateToken from "@/lib/generateToken";
import { signUpData } from "@/types/type";
import signupValidator from "@/Validators/signupValidator";
import { DatabaseError } from "pg";
import bcrypt from "bcrypt";
import { createUserStorage, registerNewUser } from "@/lib/query";

const hashRounds = 10;

export async function POST(request: Request) {
  const data: signUpData = await request.json();
  const validateData = signupValidator.safeParse(data);

  if (validateData.success) {
    const hashedPassword = await bcrypt.hash(data.password, hashRounds);

    try {
      const createdUserData = await registerNewUser({
        fullName: data.fullName,
        email: data.email,
        hashedPassword,
      });
      await createUserStorage(createdUserData.id);

      const token = generateToken(createdUserData.id);
      const userData = {
        fullName: createdUserData.fullName,
        email: createdUserData.email,
        imageurl: createdUserData.imageurl,
      };

      return new Response(
        JSON.stringify({ userData, message: "ACCOUNT_CREATED" }),
        {
          status: 201,
          headers: {
            "Set-Cookie": `auth-token=${token};HttpOnly; Secure; Path=/; Max-Age=604800`,
          },
        },
      );
    } catch (error) {
      if (error instanceof DatabaseError) {
        if (error.code === "23505") {
          return Response.json({
            message: "EMAIL_USED",
          });
        } else {
          return Response.json({
            message: "Something happend please try again",
          });
        }
      }
    }
  }
  return new Response(JSON.stringify({ data: validateData }), {});
}

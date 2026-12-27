import connectToDataBase from "@/lib/db";
import generateToken from "@/lib/generateToken";
import { signUpData } from "@/types/type";
import signupValidator from "@/Validators/signupValidator";
import { DatabaseError } from "pg";
import bcrypt from "bcrypt";

const hashRounds = 10;

export async function POST(request: Request) {
  const pool = await connectToDataBase();
  const data: signUpData = await request.json();
  const validateData = signupValidator.safeParse(data);

  if (validateData.success) {
    const hashedPassword = await bcrypt.hash(data.password, hashRounds);

    try {
      const createUserStatus = await pool.query(
        `INSERT INTO users("fullName", email , password)
          VALUES($1, $2, $3)
          RETURNING id, email, "fullName", imageurl`,
        [data.fullName, data.email, hashedPassword],
      );
      const createUserStorage = await pool.query(
        `
        INSERT INTO storage(user_id)
          VALUES($1)
        `,
        [createUserStatus.rows[0].id],
      );
      const token = generateToken(createUserStatus.rows[0].id);
      const userData = {
        fullName: createUserStatus.rows[0].fullName,
        email: createUserStatus.rows[0].email,
        imageurl: createUserStatus.rows[0].imageurl,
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

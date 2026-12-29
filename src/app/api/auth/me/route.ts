import connectToDataBase from "@/lib/db";
import verifyToken from "@/lib/verifyToken";
import { cookies } from "next/headers";

export async function GET() {
  try {
    const pool = await connectToDataBase();

    const cookie = await cookies();
    const token = cookie.get("auth-token");
    if (!token?.value) return Response.json({ message: "TOKEN_NOT_FOUND" });
    const userUUID = verifyToken(token?.value);

    const userData = await pool.query(
      `SELECT "fullName" , email , imageurl ,subscription FROM users
    WHERE id = $1`,
      [userUUID],
    );

    return Response.json(userData.rows);
  } catch (error) {
    return Response.json({ message: "Something happend" });
  }
}

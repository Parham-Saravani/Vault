import { CreateUserQueryData } from "@/types/type";
import connectToDataBase from "./db";

export const registerNewUser = async ({
  fullName,
  email,
  hashedPassword,
}: CreateUserQueryData) => {
  const pool = await connectToDataBase();
  const { rows } = await pool.query(
    `INSERT INTO users("fullName", email , password)
          VALUES($1, $2, $3)
          RETURNING id, email, "fullName", imageurl`,
    [fullName, email, hashedPassword],
  );
  return rows[0];
};

export const createUserStorage = async (id: string) => {
  const pool = await connectToDataBase();
  const createUserStorage = await pool.query(
    `
        INSERT INTO storage(user_id)
          VALUES($1)
        `,
    [id],
  );

  return createUserStorage;
};

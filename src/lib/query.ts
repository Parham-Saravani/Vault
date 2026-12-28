import { CreateUserQueryData, userStorageDataType } from "@/types/type";
import connectToDataBase from "./db";
import verifyToken from "./verifyToken";
import { DatabaseError } from "pg";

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

export const userStorageDataQuery = async (token: string) => {
  try {
    const userID = verifyToken(token);
    const pool = await connectToDataBase();
    const storageDataQuery = await pool.query(
      `
      SELECT files_count , shared_files , storage_used , total_storage FROM storage
        WHERE user_id = $1`,
      [userID],
    );
    const storageData: userStorageDataType = storageDataQuery.rows[0];
    return storageData;
  } catch (error) {
    console.log(error);
    
    if (error instanceof DatabaseError) {
      throw new Error("Database Error => ", error);
    }
    throw new Error("Something happend");
  }
};

export const takeLatestFilesQuery = async (token: string) => {
  try {
    const pool = await connectToDataBase();
    const userID = verifyToken(token);
    
    const latestFiles = await pool.query(`
      SELECT files.id, users."fullName" AS owner , files.name, files.size, files.type , files.modified FROM files 
        JOIN users
        ON files.user_id = users.id
        LIMIT 6`);

    return latestFiles.rows;
  } catch (error) {
    console.log(error);

    if (error instanceof DatabaseError) {
      throw new Error("Database Error => ", error);
    }
    throw new Error("Something happend");
  }
};

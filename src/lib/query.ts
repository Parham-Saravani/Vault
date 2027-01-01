import {
  createUserFileEndpointType,
  CreateUserQueryData,
  UpdateUserStorageType,
  userStorageDataType,
} from "@/types/type";
import connectToDataBase from "./db";
import verifyToken from "./verifyToken";
import { DatabaseError } from "pg";

export const registerNewUser = async ({
  fullName,
  email,
  hashedPassword,
}: CreateUserQueryData) => {
  try {
    const pool = await connectToDataBase();
    const { rows } = await pool.query(
      `INSERT INTO users("fullName", email , password)
          VALUES($1, $2, $3)
          RETURNING id, email, "fullName", imageurl`,
      [fullName, email, hashedPassword],
    );
    return rows[0];
  } catch (error) {
    throw new Error("Something happend");
  }
};

export const takeUserData = async (email: string) => {
  try {
    const pool = await connectToDataBase();
    const data = await pool.query(
      `
      SELECT email , id ,password FROM users
        WHERE email = $1`,
      [email],
    );
    const userData = data.rows[0];
    if (userData) {
      return userData;
    } else {
      return "USER_NOT_FOUND";
    }
  } catch (error) {
    throw new Error("Something happend");
  }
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
    const filesUploadThisWeek = await pool.query(
      `
      SELECT COUNT(*) FROM files
        WHERE user_id = $1 AND created_at >= DATE_TRUNC('week', CURRENT_DATE)::DATE`,
      [userID],
    );
    const filesUploadedToday = await pool.query(
      `
      SELECT COUNT(*) FROM files
        WHERE user_id = $1 AND created_at = CURRENT_DATE`,
      [userID],
    );
    const storageDataQuery = await pool.query(
      `
      SELECT files_count , shared_files , storage_used , total_storage FROM storage
        WHERE user_id = $1`,
      [userID],
    );
    const storageData: userStorageDataType = storageDataQuery.rows[0];
    return {
      filesUploadThisWeek: filesUploadThisWeek.rows[0].count,
      storageData,
      filesUploadedToday: filesUploadedToday.rows[0].count,
    };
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

    const latestFiles = await pool.query(
      `
      SELECT files.id, users."fullName" AS owner , files.name, files.size, files.type , files.modified FROM files 
        JOIN users
        ON files.user_id = users.id
        WHERE files.user_id = $1
        `,
      [userID],
    );

    return latestFiles.rows;
  } catch (error) {
    console.log(error);

    if (error instanceof DatabaseError) {
      throw new Error("Database Error => ", error);
    }
    throw new Error("Something happend");
  }
};
export const createUserFile = async (data: createUserFileEndpointType) => {
  const { token, type, name, size } = data;
  try {
    const pool = await connectToDataBase();
    const userID = verifyToken(token);

    const latestFiles = await pool.query(
      `
      INSERT INTO files(name , user_id, type , size) 
        VALUES($1,$2,$3,$4)
      `,
      [name, userID, type, size],
    );

    return "generated";
  } catch (error) {
    if (error instanceof DatabaseError) {
      throw new Error("Database Error => ", error);
    }
    throw new Error("Something happend");
  }
};

export const updateUserStorage = async ({
  token,
  size,
}: UpdateUserStorageType) => {
  try {
    const pool = await connectToDataBase();
    const userID = verifyToken(token);

    await pool.query(
      `
      UPDATE storage
        SET files_count = files_count + $1 , storage_used = storage_used + $2
        WHERE user_id = $3
      `,
      [1, size, userID],
    );

    return "updated";
  } catch (error) {
    if (error instanceof DatabaseError) {
      throw new Error("Database Error => ", error);
    }
    throw new Error("Something happend");
  }
};

export const takeUserStorage = async (token: string) => {
  try {
    const pool = await connectToDataBase();
    const userID = verifyToken(token);
    const storage = await pool.query(
      `
      SELECT total_storage , storage_used FROM storage
        WHERE user_id = $1`,
      [userID],
    );
    return {
      total: +storage.rows[0].total_storage,
      used: +storage.rows[0].storage_used,
    };
  } catch (error) {
    throw new Error();
  }
};

import { Pool } from "pg";

const connectToDataBase = async () => {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });

  return pool;
};

export default connectToDataBase;

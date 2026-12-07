import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const pool = mysql.createPool({
  host: process.env.db_host ?? process.env.host,
  user: process.env.db_user ?? process.env.user,
  password: process.env.db_password ?? process.env.password,
  database: process.env.db_name ?? process.env.database,
  port: Number(process.env.db_port ?? process.env.db_port) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
});
// Convert pool to use promises
const db = pool.promise();

// Reusable Database Query Function
async function connectDb(q, params = []) {
  try {
    const [result] = await db.execute(q, params);
    return result;
  } catch (error) {
    console.error("Database Query Error:", error);
    throw error;
  }
}

export default connectDb;

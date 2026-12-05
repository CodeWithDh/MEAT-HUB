import dotenv from "dotenv";
dotenv.config();

import mysql from "mysql2";
import express from "express";

const connection = mysql.createConnection({
  host: process.env.db_host || "127.0.0.1",
  user: process.env.db_user || "meathub",
  password: process.env.db_password || "Meathub@04",
  database: process.env.db_name || "db",
  port: process.env.db_port || 3306,
  waitForConnections: true,
  connectionLimit: 10,
});
// Convert connection to use promises
const db = connection.promise();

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

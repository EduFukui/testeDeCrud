import mysql from "mysql2/promise"

import dotenv from "dotenv"

dotenv.config()

export const pool = mysql.createPool({
    host: process.env.DB_HOST,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    port: Number(process.env.DB_PORT || 3306)
})
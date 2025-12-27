import dotenv from "dotenv"
dotenv.config({ path: ".env.local" }) // ⬅️ PENTING

import mysql from "mysql2/promise"
import { hash } from "bcryptjs"

async function seed() {
  console.log("DB CONFIG:", {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
  })

  const db = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT)
  })

  const passwordPlain = "123456"
  const passwordHash = await hash(passwordPlain, 10)

  await db.execute(
    `INSERT INTO auth_users (username, email, password, role)
     VALUES (?, ?, ?, ?)`,
    ["admin", "admin@mail.com", passwordHash, "admin"]
  )

  console.log("✅ Seed auth user berhasil")
  console.log("👤 Username: admin")
  console.log("🔑 Password:", passwordPlain)

  await db.end()
}

seed().catch(console.error)

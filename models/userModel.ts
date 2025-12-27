import { db } from "@/lib/db"
import { User } from "@/types/user"

export async function findAll(
  search = "",
  limit = 10,
  offset = 0
): Promise<User[]> {
  const [rows] = await db.query(
    `SELECT * FROM users
     WHERE name LIKE ?
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
    [`%${search}%`, limit, offset]
  )
  return rows as User[]
}

export async function countAll(search = ""): Promise<number> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows]: any = await db.query(
    `SELECT COUNT(*) as total FROM users WHERE name LIKE ?`,
    [`%${search}%`]
  )
  return rows[0].total
}

export async function create(data: Pick<User, "name" | "email">) {
  return db.query(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [data.name, data.email]
  )
}

export async function update(id: number, data: Partial<User>) {
  return db.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [data.name, data.email, id]
  )
}

export async function remove(id: number) {
  return db.query("DELETE FROM users WHERE id=?", [id])
}

export async function getUsers(limit: number, offset: number, q = "") {
  return db.query(
    `SELECT * FROM users
     WHERE name LIKE ?
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
    [`%${q}%`, limit, offset]
  )
}

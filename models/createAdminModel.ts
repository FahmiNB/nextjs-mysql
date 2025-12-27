import { db } from "@/lib/db"
import { AuthUser } from "@/types/user"

export async function findAll(
  search = "",
  limit = 10,
  offset = 0
): Promise<AuthUser[]> {
  const [rows] = await db.query(
    `SELECT * FROM auth_users
     WHERE name LIKE ?
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
    [`%${search}%`, limit, offset]
  )
  return rows as AuthUser[]
}

export async function countAll(search = ""): Promise<number> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows]: any = await db.query(
    `SELECT COUNT(*) as total FROM auth_users WHERE name LIKE ?`,
    [`%${search}%`]
  )
  return rows[0].total
}

export async function create(data: Pick<AuthUser, "username" | "email" | "password" | "role">) {
  return db.query(
    "INSERT INTO auth_users (username, email, password, role) VALUES (?, ?, ?, ?)",
    [data.username, data.email, data.password, data.role]
  )
}

export async function update(id: number, data: Partial<AuthUser>) {
  return db.query(
    "UPDATE auth_users SET username=?, email=?, password=?, role=? WHERE id=?",
    [data.username, data.email, data.password, data.role, id]
  )
}

export async function remove(id: number) {
  return db.query("DELETE FROM auth_users WHERE id=?", [id])
}

export async function getUsers(limit: number, offset: number, q = "") {
  return db.query(
    `SELECT * FROM auth_users
     WHERE username LIKE ?
     ORDER BY id DESC
     LIMIT ? OFFSET ?`,
    [`%${q}%`, limit, offset]
  )
}

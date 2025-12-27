import { db } from "@/lib/db"

export async function findAllAuthUsers() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows]: any = await db.query("SELECT * FROM auth_users")
  return rows
}

export async function findByUsername(username: string) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows]: any = await db.query(
    "SELECT * FROM auth_users WHERE username=? LIMIT 1",
    [username]
  )
  return rows[0]
}

export async function CreateAuthUser(username: string, email: string, password: string, role: string) {
  return db.query(
    "INSERT INTO auth_users (username, email, password, role) VALUES (?, ?, ?, ?)",
    [username, email, password, role]
  )
}

export async function updateAuthUser(id: number, data: { username?: string; email?: string; password?: string; role?: string }) {
  const fields = []
  const values = []

  if (data.username) {
    fields.push("username=?")
    values.push(data.username)
  }
  if (data.email) {
    fields.push("email=?")
    values.push(data.email)
  }
  if (data.password) {
    fields.push("password=?")
    values.push(data.password)
  }
  if (data.role) {
    fields.push("role=?")
    values.push(data.role)
  }

  values.push(id)

  const sql = `UPDATE auth_users SET ${fields.join(", ")} WHERE id=?`
  return db.query(sql, values)
}

export async function deleteAuthUser(id: number) {
  return db.query("DELETE FROM auth_users WHERE id=?", [id])
}   

export async function getAuthUserById(id: number) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows]: any = await db.query(
    "SELECT * FROM auth_users WHERE id=? LIMIT 1",
    [id]
  )
  return rows[0]
}
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { signJwt } from "@/lib/auth"
import { db } from "@/lib/db"
import { cookies } from "next/headers"

export async function POST(req: Request) {
  const { username, password } = await req.json()
  console.log("LOGIN ATTEMPT:", username)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [rows]: any = await db.query(
    "SELECT * FROM auth_users WHERE username = ? LIMIT 1",
    [username]
  )

  console.log("DB RESULT:", rows)

  const user = rows[0]
  if (!user) {
    console.log("USER NOT FOUND")
    return NextResponse.json({ message: "User not found" }, { status: 401 })
  }

  const valid = await bcrypt.compare(password, user.password)
  console.log("PASSWORD VALID:", valid)

  if (!valid) {
    return NextResponse.json({ message: "Wrong password" }, { status: 401 })
  }

  const token = signJwt({
    id: user.id,
    username: user.username,
    role: user.role
  })

  ;(await cookies()).set("token", token, {
    httpOnly: true,
    path: "/",
    sameSite: "lax"
  })

  return NextResponse.json({
    success: true,
    user: {
      id: user.id,
      username: user.username,
      role: user.role
    }
  })
}


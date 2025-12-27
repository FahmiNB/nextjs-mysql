import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST(req: Request) {
  const { username, password } = await req.json()

  if (username === "admin" && password === "123") {
    const cookieStore = await cookies()

    cookieStore.set("session", "loggedin", {
      httpOnly: true,
      path: "/",
      sameSite: "lax"
    })

    return NextResponse.json({ success: true })
  }

  return NextResponse.json({ success: false }, { status: 401 })
}

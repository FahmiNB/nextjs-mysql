import { NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET auth users
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT id, username, email, role FROM auth_users ORDER BY id DESC"
    )

    return NextResponse.json({
      success: true,
      data: rows
    })
  } catch (error) {
    console.error("GET AUTH USERS ERROR:", error)
    return NextResponse.json(
      { success: false, message: "Failed to fetch auth users" },
      { status: 500 }
    )
  }
}

// CREATE auth user
export async function POST(req: Request) {
  try {
    const { username, email, password, role } = await req.json()

    await db.query(
      "INSERT INTO auth_users (username, email, password, role) VALUES (?, ?, ?, ?)",
      [username, email, password, role]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("CREATE AUTH USER ERROR:", error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}   
// UPDATE auth user
export async function PUT(req: Request) {
  try {
    const { id, username, email, password, role } = await req.json()

    await db.query(
      "UPDATE auth_users SET username = ?, email = ?, password = ?, role = ? WHERE id = ?",
      [username, email, password, role, id]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("UPDATE AUTH USER ERROR:", error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}

// DELETE auth user
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json()

    await db.query(
      "DELETE FROM auth_users WHERE id = ?",
      [id]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE AUTH USER ERROR:", error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}
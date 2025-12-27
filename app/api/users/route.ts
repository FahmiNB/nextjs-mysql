import { NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET users
export async function GET() {
  try {
    const [rows] = await db.query(
      "SELECT id, name, email FROM users ORDER BY id DESC"
    )

    return NextResponse.json({
      success: true,
      data: rows
    })
  } catch (error) {
    console.error("GET USERS ERROR:", error)
    return NextResponse.json(
      { success: false, message: "Failed to fetch users" },
      { status: 500 }
    )
  }
}

// CREATE user
export async function POST(req: Request) {
  try {
    const { name, email } = await req.json()

    await db.query(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [name, email]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("CREATE USER ERROR:", error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}

// UPDATE user
export async function PUT(req: Request) {
  try {
    const { id, name, email } = await req.json()

    await db.query(
      "UPDATE users SET name = ?, email = ? WHERE id = ?",
      [name, email, id]
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("UPDATE USER ERROR:", error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}

// DELETE user
export async function DELETE(req: Request) {
  try {
    const { id } = await req.json()

    await db.query("DELETE FROM users WHERE id = ?", [id])

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("DELETE USER ERROR:", error)
    return NextResponse.json(
      { success: false },
      { status: 500 }
    )
  }
}
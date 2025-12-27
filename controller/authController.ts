import bcrypt from "bcryptjs"
import { signJwt, verifyJwt  } from "@/lib/auth"
import * as AuthModel from "@/models/authUserModel"

export async function login(username: string, password: string) {
  const user = await AuthModel.findByUsername(username)

  if (!user) throw new Error("User not found")

  const valid = await bcrypt.compare(password, user.password)
  if (!valid) throw new Error("Wrong password")

    const token = signJwt({
    id: user.id,
    username: user.username,
    role: user.role
  })
    return token
// CREATE TABLE auth_users ( id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(50) UNIQUE, email VARCHAR(100), password VARCHAR(255), role ENUM('admin','user') DEFAULT 'user', created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP );

}

export function me(token: string) {
    return verifyJwt(token)
    }

export async function getAuthUsers() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [rows]: any = await AuthModel.findAllAuthUsers()
    return rows
}

export async function register(username: string, email: string, password: string, role: string) {
  const hashedPassword = await bcrypt.hash(password, 10)
  return AuthModel.CreateAuthUser(username, email, hashedPassword, role)
}

export async function updateAuthUser(id: number, data: { username?: string; email?: string; password?: string; role?: string }) {
    if (data.password) {
        data.password = await bcrypt.hash(data.password, 10)
    }
    return AuthModel.updateAuthUser(id, data)
}

export async function deleteAuthUser(id: number) {
    return AuthModel.deleteAuthUser(id)
}

export async function getAuthUserById(id: number) {
    return AuthModel.getAuthUserById(id)
}

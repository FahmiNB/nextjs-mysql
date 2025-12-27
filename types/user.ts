export interface User {
  id: number
  name: string
  email: string
  created_at: string
}

export interface AuthUser {
  id: number
  username: string
  email: string
  password: string
  role: "admin" | "user"
  created_at: string
}
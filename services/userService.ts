import { User, AuthUser } from "@/types/user"

export async function fetchUsers() {
  const res = await fetch("/api/users")
  return res.json()
}

export async function fetchAuthUserall() {
  const res = await fetch(`/api/auth-users`)
  return res.json()
}
export async function fetchAuthUser(id: number) {
  const res = await fetch(`/api/auth-users/${id}`)
  return res.json()
}

export async function createUser(data: Pick<User, "name" | "email">) {
  return fetch("/api/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
}

export async function createAuthUser(data: Pick<AuthUser, "username" | "email" | "password" | "role">) {
  return fetch("/api/auth-users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
}

export async function updateUser(user: User) {
  return fetch("/api/users", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  })
}

export async function updateAuthUser(user: AuthUser) {
  return fetch("/api/auth-users", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  })
}

export async function deleteUser(id: number) {
  return fetch("/api/users", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  })
}

export async function deleteAuthUser(id: number) {
  return fetch("/api/auth-users", {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  })
}



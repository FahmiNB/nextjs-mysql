import jwt from "jsonwebtoken"

const JWT_SECRET = process.env.JWT_SECRET!

export type JwtPayload = {
  id: number
  username: string
  role: string
}

export function signJwt(payload: JwtPayload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" })
}

export function verifyJwt(token: string) {
  return jwt.verify(token, JWT_SECRET) as JwtPayload
}

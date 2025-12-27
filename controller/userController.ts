import * as UserModel from "@/models/userModel"

export async function getUsers(params: URLSearchParams) {
  const page = Number(params.get("page") || 1)
  const limit = Number(params.get("limit") || 5)
  const search = params.get("search") || ""
  const offset = (page - 1) * limit

  const data = await UserModel.findAll(search, limit, offset)
  const total = await UserModel.countAll(search)

  return {
    data,
    meta: {
      page,
      limit,
      total,
      totalPage: Math.ceil(total / limit)
    }
  }
}

export const createUser = UserModel.create
export const updateUser = UserModel.update
export const deleteUser = UserModel.remove
import prisma from "../config/prisma"
import { hashPassword, comparePassword, generateToken } from "../utils/auth"

export const signupUser = async (name: string, email: string, password: string) => {
  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) {
    throw new Error("User with this email already exists.")
  }

  const hashedPassword = await hashPassword(password)
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  })

  const token = generateToken(user.id)
  return { user, token }
}

export const loginUser = async (email: string, password: string) => {
  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) {
    throw new Error("Invalid credentials.")
  }

  const isValidPassword = await comparePassword(password, user.password)
  if (!isValidPassword) {
    throw new Error("Invalid credentials.")
  }

  const token = generateToken(user.id)
  return { user, token }
}

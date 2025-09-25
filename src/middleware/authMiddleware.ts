import { GraphQLError } from "graphql"
import { verifyToken } from "../utils/auth"
import prisma from "../config/prisma" 
import type { PrismaClient } from "@prisma/client" 

export interface Context {
  userId?: string
  prisma: PrismaClient
}

export const authMiddleware = ({ req }: any): Context => {
  const token = req.headers.authorization?.split("Bearer ")[1]

  if (token) {
    try {
      const { userId } = verifyToken(token)
      return { userId, prisma }
    } catch (error) {
      throw new GraphQLError("Authentication token is invalid or expired.", {
        extensions: {
          code: "UNAUTHENTICATED",
        },
      })
    }
  }

  return { prisma }
}

export const isAuthenticated = (context: Context) => {
  if (!context.userId) {
    throw new GraphQLError("You must be logged in to perform this action.", {
      extensions: {
        code: "UNAUTHENTICATED",
      },
    })
  }
}


import prisma from "../config/prisma"
import type { TodoStatus } from "@prisma/client"

interface CreateTodoInput {
  title: string
  description?: string
  dueDate?: Date
}

interface UpdateTodoInput {
  title?: string
  description?: string
  status?: TodoStatus
  dueDate?: Date
}

interface ListTodosFilters {
  status?: TodoStatus
  dueDate?: Date
  skip?: number
  take?: number
}

export const createTodo = async (userId: string, input: CreateTodoInput) => {
  return prisma.todo.create({
    data: {
      ...input,
      userId,
    },
  })
}

export const updateTodo = async (userId: string, todoId: string, input: UpdateTodoInput) => {
  const todo = await prisma.todo.findUnique({ where: { id: todoId } })

  if (!todo || todo.userId !== userId) {
    throw new Error("Todo not found or you don't have permission to update it.")
  }

  return prisma.todo.update({
    where: { id: todoId },
    data: input,
  })
}

export const deleteTodo = async (userId: string, todoId: string) => {
  const todo = await prisma.todo.findUnique({ where: { id: todoId } })

  if (!todo || todo.userId !== userId) {
    throw new Error("Todo not found or you don't have permission to delete it.")
  }

  await prisma.todo.delete({ where: { id: todoId } })
  return true
}

export const listTodos = async (userId: string, filters: ListTodosFilters) => {
  const { status, dueDate, skip, take } = filters
  const where: any = { userId }

  if (status) {
    where.status = status
  }
  if (dueDate) {
    where.dueDate = {
      gte: new Date(dueDate.setHours(0, 0, 0, 0)),
      lt: new Date(dueDate.setHours(23, 59, 59, 999)),
    }
  }

  return prisma.todo.findMany({
    where,
    skip,
    take,
    orderBy: {
      createdAt: "desc",
    },
  })
}

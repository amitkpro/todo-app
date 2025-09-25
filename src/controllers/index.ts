import { signupUser, loginUser } from "../services/userService"
import { createTodo, updateTodo, deleteTodo, listTodos } from "../services/todoService"
import { isAuthenticated, type Context } from "../middleware/authMiddleware"

export const resolvers = {
  Query: {
    todos: async (_: any, { filters }: any, context: Context) => {
      isAuthenticated(context)
      return listTodos(context.userId!, filters)
    },
  },
  Mutation: {
    signup: async (_: any, { input }: any) => {
      const { name, email, password } = input
      return signupUser(name, email, password)
    },
    login: async (_: any, { input }: any) => {
      const { email, password } = input
      return loginUser(email, password)
    },
    createTodo: async (_: any, { input }: any, context: Context) => {
      isAuthenticated(context)
      return createTodo(context.userId!, input)
    },
    updateTodo: async (_: any, { id, input }: any, context: Context) => {
      isAuthenticated(context)
      return updateTodo(context.userId!, id, input)
    },
    deleteTodo: async (_: any, { id }: any, context: Context) => {
      isAuthenticated(context)
      return deleteTodo(context.userId!, id)
    },
  },
  Todo: {
    user: async (parent: any, _: any, context: Context) => {
      // This resolver is for when a Todo object is returned and we need to fetch its associated user.
      if (parent.user) {
        return parent.user
      }
      return context.prisma.user.findUnique({ where: { id: parent.userId } })
    },
  },
  User: {
    todos: async (parent: any, _: any, context: Context) => {
      // This resolver is for when a User object is returned and we need to fetch their associated todos.
      if (parent.todos) {
        return parent.todos
      }
      return context.prisma.todo.findMany({ where: { userId: parent.id } })
    },
  },
}

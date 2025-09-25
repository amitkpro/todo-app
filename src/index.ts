import "dotenv/config"
import { ApolloServer } from "@apollo/server"
import { startStandaloneServer } from "@apollo/server/standalone"
import { typeDefs } from "./schema" 
import { resolvers } from "./controllers" 
import { authMiddleware, type Context } from "./middleware/authMiddleware" 
import prisma from "./config/prisma" 

async function startApolloServer() {
  const server = new ApolloServer<Context>({
    // Specify Context type for ApolloServer
    typeDefs,
    resolvers,
  })

  const { url } = await startStandaloneServer(server, {
    listen: { port: Number.parseInt(process.env.PORT || "4000") },
    context: async ({ req }) => {
      const context = authMiddleware({ req })
      return { ...context, prisma }
    },
  })

  console.log(`🚀 Server ready at ${url}`)
}

startApolloServer()

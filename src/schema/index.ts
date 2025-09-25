import { gql } from "graphql-tag"

export const typeDefs = gql`
  enum TodoStatus {
    PENDING
    IN_PROGRESS
    DONE
  }

  type User {
    id: ID!
    name: String!
    email: String!
    createdAt: String!
    updatedAt: String!
    todos: [Todo!]!
  }

  type Todo {
    id: ID!
    title: String!
    description: String
    status: TodoStatus!
    dueDate: String
    createdAt: String!
    updatedAt: String!
    user: User!
  }

  type AuthPayload {
    token: String!
    user: User!
  }

  input SignupInput {
    name: String!
    email: String!
    password: String!
  }

  input LoginInput {
    email: String!
    password: String!
  }

  input CreateTodoInput {
    title: String!
    description: String
    dueDate: String
  }

  input UpdateTodoInput {
    title: String
    description: String
    status: TodoStatus
    dueDate: String
  }

  input ListTodosInput {
    status: TodoStatus
    dueDate: String
    skip: Int
    take: Int
  }

  type Query {
    todos(filters: ListTodosInput): [Todo!]!
  }

  type Mutation {
    signup(input: SignupInput!): AuthPayload!
    login(input: LoginInput!): AuthPayload!
    createTodo(input: CreateTodoInput!): Todo!
    updateTodo(id: ID!, input: UpdateTodoInput!): Todo!
    deleteTodo(id: ID!): Boolean!
  }
`

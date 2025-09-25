# Todo App Backend

A robust backend service for a Todo application built with **Node.js**, **TypeScript**, **Apollo GraphQL**, and **PostgreSQL** using **Prisma ORM**.

## 🚀 Features

- **GraphQL API** with Apollo Server
- **JWT Authentication** for secure user sessions
- **PostgreSQL** database with Prisma ORM
- **TypeScript** for type safety
- **CRUD operations** for todos with filtering and pagination
- **Docker support** for easy deployment

## 📋 Table of Contents

- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Running the Project](#running-the-project)
- [Database Setup](#database-setup)
- [GraphQL API](#graphql-api)
- [Docker Setup](#docker-setup)
- [Contributing](#contributing)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/amitkpro/todo-app.git
cd todo-backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```env
PORT=4000
DATABASE_URL=postgresql://user:password@localhost:5432/tododb
JWT_SECRET=your_jwt_secret_here
```

## 🔧 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `PORT` | Server port number | ✅ |
| `DATABASE_URL` | PostgreSQL connection string | ✅ |
| `JWT_SECRET` | Secret key for JWT authentication | ✅ |

## 🏃‍♂️ Running the Project

### Development Mode
Start the development server with hot-reload:
```bash
npm run dev
```

### Production Mode
1. Build the TypeScript files:
```bash
npm run build
```

2. Start the production server:
```bash
npm start
```

The GraphQL Playground will be available at `http://localhost:4000/graphql`

## 💾 Database Setup

### Prisma Commands

1. **Run database migrations:**
```bash
npx prisma migrate dev --name init
```

2. **Generate Prisma client:**
```bash
npx prisma generate
```

3. **Open Prisma Studio (Database GUI):**
```bash
npx prisma studio
```

## 🔌 GraphQL API

### Authentication
All Todo operations require a valid JWT token in the Authorization header:
```http
Authorization: Bearer YOUR_JWT_TOKEN
```

### User Operations

#### Signup
```graphql
mutation Signup {
  signup(input: { 
    name: "John Doe"
    email: "john@example.com"
    password: "securepassword123"
  }) {
    token
    user {
      id
      name
      email
    }
  }
}
```

#### Login
```graphql
mutation Login {
  login(input: { 
    email: "john@example.com"
    password: "securepassword123"
  }) {
    token
    user {
      id
      name
      email
    }
  }
}
```

### Todo Operations

#### Create Todo
```graphql
mutation CreateTodo {
  createTodo(input: { 
    title: "Complete project documentation"
    description: "Write comprehensive README and API docs"
    dueDate: "2024-12-31T23:59:59Z"
  }) {
    id
    title
    description
    status
    dueDate
    createdAt
  }
}
```

#### Get Todos (with filtering and pagination)
```graphql
query GetTodos {
  todos(filters: { 
    status: PENDING    # Options: PENDING, IN_PROGRESS, DONE
    skip: 0           # Pagination: records to skip
    take: 10          # Pagination: records to return
  }) {
    id
    title
    description
    status
    dueDate
    createdAt
  }
}
```

#### Update Todo
```graphql
mutation UpdateTodo {
  updateTodo(id: "todo-id-here", input: { 
    title: "Updated title"
    description: "Updated description"
    status: IN_PROGRESS
    dueDate: "2024-12-31T23:59:59Z"
  }) {
    id
    title
    description
    status
    updatedAt
  }
}
```

#### Delete Todo
```graphql
mutation DeleteTodo {
  deleteTodo(id: "todo-id-here")
}
```

## 🐳 Docker Setup

### Prerequisites
- Docker and Docker Compose installed

### Setup Steps

1. **Create `docker-compose.yml`:**
```yaml
version: "3.9"
services:
  db:
    image: postgres:15
    restart: always
    environment:
      POSTGRES_USER: user
      POSTGRES_PASSWORD: password
      POSTGRES_DB: tododb
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  backend:
    build: .
    command: npm run dev
    volumes:
      - .:/app
      - /app/node_modules
    ports:
      - "4000:4000"
    environment:
      DATABASE_URL: postgresql://user:password@db:5432/tododb
      JWT_SECRET: your_jwt_secret
    depends_on:
      - db

volumes:
  postgres_data:
```

2. **Create `Dockerfile`:**
```dockerfile
FROM node:20

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

RUN npx prisma generate

EXPOSE 4000

CMD ["npm", "run", "dev"]
```

3. **Start the containers:**
```bash
docker-compose up --build
```

4. **Stop the containers:**
```bash
docker-compose down
```

### Access Points
- **Backend Server:** `http://localhost:4000/graphql`
- **Prisma Studio:** `http://localhost:5555`

## 📝 Notes

- Prisma automatically reads the `DATABASE_URL` from your `.env` file
- Run database migrations before starting the server for the first time
- JWT tokens are required for all Todo operations (except user signup/login)
- Replace all placeholder values with actual data when testing the API


# NextNest-PrismaMongo-CRUD

A full-stack boilerplate with Next.js (App Router), NestJS (REST API), Prisma (MongoDB), JWT authentication, refresh token rotation, role-based access, password reset, and ready-to-use CRUD services.

## 🚀 Features

### Backend (NestJS)
- **Authentication System**
  - JWT-based authentication with access and refresh tokens
  - Refresh token rotation for enhanced security
  - Session revocation table to track and revoke tokens
  - Role-based access control (USER, ADMIN)
  - Password hashing with bcrypt

- **Database**
  - MongoDB with Prisma ORM
  - Optimized schema with proper relationships
  - Automatic database migrations

- **API Features**
  - RESTful API design
  - Comprehensive CRUD operations
  - Input validation with class-validator
  - Swagger API documentation
  - CORS enabled for frontend integration

- **Security**
  - JWT token validation
  - Password hashing
  - Input sanitization
  - Role-based authorization

## 📁 Project Structure

```
NextNest-PrismaMongo-CRUD/
├── server/                 # NestJS Backend
│   ├── src/
│   │   ├── auth/          # Authentication module
│   │   ├── posts/         # CRUD operations module
│   │   ├── prisma/        # Database service
│   │   └── main.ts        # Application entry point
│   ├── prisma/
│   │   └── schema.prisma  # Database schema
│   └── package.json
├── client/                # Next.js Frontend (coming soon)
└── README.md
```

## 🛠️ Backend Setup

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd NextNest-PrismaMongo-CRUD
   ```

2. **Install backend dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Environment Configuration**
   ```bash
   # Copy and configure environment variables
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   DATABASE_URL="mongodb://localhost:27017/nextnest-crud"
   JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
   JWT_REFRESH_SECRET="your-super-secret-refresh-key-change-this-in-production"
   JWT_EXPIRES_IN="15m"
   JWT_REFRESH_EXPIRES_IN="7d"
   PORT=3001
   NODE_ENV=development
   ```

4. **Database Setup**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   ```

5. **Start the development server**
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:3001`
Swagger documentation: `http://localhost:3001/api`

## 📚 API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login user
- `POST /auth/refresh` - Refresh access token
- `POST /auth/logout` - Logout user
- `GET /auth/profile` - Get user profile

### Posts (CRUD)
- `GET /posts` - Get all posts (with optional search and filter)
- `GET /posts/my-posts` - Get current user's posts
- `GET /posts/:id` - Get a specific post
- `POST /posts` - Create a new post
- `PATCH /posts/:id` - Update a post
- `DELETE /posts/:id` - Delete a post

## 🔐 Authentication Flow

1. **Registration**: User registers with email and password
2. **Login**: User logs in and receives access + refresh tokens
3. **API Access**: Use access token in Authorization header
4. **Token Refresh**: Use refresh token to get new access token
5. **Logout**: Revoke refresh token

## 🗄️ Database Schema

### User Model
- `id`: Unique identifier
- `email`: Unique email address
- `password`: Hashed password
- `firstName`, `lastName`: Optional name fields
- `role`: USER or ADMIN
- `isActive`: Account status
- `createdAt`, `updatedAt`: Timestamps

### RefreshToken Model
- `id`: Unique identifier
- `token`: Refresh token string
- `userId`: Reference to user
- `expiresAt`: Token expiration
- `isRevoked`: Token revocation status

### Post Model
- `id`: Unique identifier
- `title`: Post title
- `content`: Post content
- `published`: Publication status
- `authorId`: Reference to author
- `createdAt`, `updatedAt`: Timestamps

## 🚧 Coming Soon

- **Frontend (Next.js)**
  - Modern UI with Tailwind CSS
  - shadcn/ui components
  - Authentication pages
  - CRUD interface
  - Responsive design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

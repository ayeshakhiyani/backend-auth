# Backend - Express.js Authentication Server

## Overview
Express.js server with JWT-based authentication system.

## Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

## Environment Variables
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret key for JWT signing
- `JWT_EXPIRE` - Token expiration time
- `MONGODB_URI` - Database connection string
- `NODE_ENV` - Environment (development/production)
- `FRONTEND_URL` - Frontend URL for CORS

## API Routes
- `/api/auth/register` - User registration
- `/api/auth/login` - User login
- `/api/auth/logout` - User logout
- `/api/user/profile` - Get user profile (protected)

## Middleware
- CORS middleware for frontend communication
- JWT authentication middleware for protected routes
- Error handling middleware

## Dependencies
- express - Web framework
- jsonwebtoken - JWT creation/verification
- bcryptjs - Password hashing
- dotenv - Environment variable management
- cors - Cross-origin resource sharing

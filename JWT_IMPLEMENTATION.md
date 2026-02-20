# JWT Authentication Implementation

## Overview
JWT (JSON Web Token) authentication has been successfully implemented in this Spring Boot application. This provides token-based authentication for API endpoints.

## Features
- User registration and login
- JWT token generation on successful authentication
- Token validation for protected endpoints
- bcrypt password encoding for security
- Stateless session management

## API Endpoints

### Public Endpoints
- `GET /` - Welcome endpoint (no authentication required)
- `POST /api/auth/login` - Login user and get JWT token
- `POST /api/auth/register` - Register new user

### Protected Endpoints
- `GET /api/protected` - Returns data (requires valid JWT token)

## How to Use

### 1. Register a New User
**Request:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "newuser",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "newuser",
  "message": "Login successful"
}
```

### 2. Login
**Request:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "password123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiJ9...",
  "username": "admin",
  "message": "Login successful"
}
```

### 3. Access Protected Endpoint
**Request:**
```bash
GET /api/protected
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

## Default Users
The application comes with two default users:
- **Username:** admin, **Password:** password123
- **Username:** user, **Password:** password123

## Configuration
Edit `application.properties` to customize JWT settings:
```properties
jwt.secret=your-super-secret-jwt-key-change-this-in-production
jwt.expiration=86400000  # Token expiration in milliseconds (24 hours)
```

**⚠️ IMPORTANT:** Change the `jwt.secret` to a strong, secure key in production!

## Security Notes
1. Always use HTTPS in production
2. Store JWT tokens securely on the client side
3. Change the default secret key
4. Implement token refresh mechanism for better security
5. Add more validation and error handling as needed
6. Consider adding rate limiting to prevent brute force attacks

## Files Created/Modified
- `src/main/java/jar/security/JwtUtil.java` - JWT token utility
- `src/main/java/jar/security/JwtFilter.java` - JWT authentication filter
- `src/main/java/jar/security/SecurityConfig.java` - Spring Security configuration
- `src/main/java/jar/service/AuthService.java` - Authentication service
- `src/main/java/jar/dto/AuthRequest.java` - Login/Register request DTO
- `src/main/java/jar/dto/AuthResponse.java` - Login/Register response DTO
- `src/main/java/jar/controller/Index.java` - Updated with auth endpoints
- `pom.xml` - Added JJWT dependencies
- `application.properties` - Added JWT configuration

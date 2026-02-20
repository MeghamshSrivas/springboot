# JWT Authentication Frontend Setup Guide

## What's Been Done

I've created a complete frontend for your JWT authentication system with the following features:

### Frontend Features:
1. **Modern UI** - Beautiful, responsive login/register interface
2. **Login Form** - Authenticate existing users
3. **Register Form** - Create new user accounts
4. **Dashboard** - Post-login interface showing:
   - Welcome message with username
   - JWT Token display with copy-to-clipboard functionality
   - Protected data fetcher (calls `/api/protected` endpoint)
   - Logout button
5. **Token Management** - Automatic token storage in localStorage
6. **Error Handling** - Clear error messages for login/registration failures

### Files Created:
- `public/index.html` - Main HTML interface
- `public/styles.css` - Beautiful CSS styling
- `public/app.js` - JavaScript for API communication

## Important: Java Installation Required

Before running the application, you **MUST** install Java JDK because the Spring Boot backend requires it.

### Steps to Install Java:

1. **Download Java JDK 11 or higher**
   - Go to https://www.oracle.com/java/technologies/downloads/
   - Download JDK for Windows

2. **Install Java**
   - Run the installer
   - Note the installation path (usually `C:\Program Files\Java\jdk-XX`)

3. **Set JAVA_HOME Environment Variable**
   - Right-click "This PC" → Properties
   - Click "Advanced system settings"
   - Click "Environment Variables"
   - Click "New..." under "System variables"
   - Variable name: `JAVA_HOME`
   - Variable value: `C:\Program Files\Java\jdk-XX` (your actual path)
   - Click OK and restart your terminal/IDE

4. **Verify Installation**
   ```powershell
   java -version
   ```

## Running the Application

Once Java is installed and JAVA_HOME is set:

```powershell
cd m:\tt6\springboot
.\mvnw.cmd spring-boot:run
```

**Expected Output:**
- Server will start on `http://localhost:8080`
- You should see "Started DemoApplication in X seconds"

## How to Use the Frontend

### 1. Access the Application
- Open browser: `http://localhost:8080`
- You'll see the login page

### 2. Login with Default Credentials
```
Username: admin
Password: password123
```

Or use the other default user:
```
Username: user
Password: password123
```

### 3. Register New User
- Click "Don't have an account? Register"
- Fill in username and password
- Submit to create account and auto-login

### 4. Access Protected Data
- After login, click "Fetch Protected Data"
- This calls the `/api/protected` endpoint with your JWT token
- Response will show the protected data (currently returns `{"data":"Maggie"}`)

## API Endpoints

### Public Endpoints:
```
POST /api/auth/login
POST /api/auth/register
GET /
GET /index.html
GET /styles.css
GET /app.js
```

### Protected Endpoints (require JWT token):
```
GET /api/protected
```

## Frontend Structure

### Key JavaScript Functions:
- `toggleForms()` - Switch between login and register
- `showDashboard(username, token)` - Display user dashboard
- `copyToken()` - Copy JWT to clipboard
- `fetchProtectedData()` - Call protected endpoint
- `logout()` - Clear token and logout

### Data Storage:
- JWT Token stored in `localStorage.jwtToken`
- Username stored in `localStorage.username`
- Automatic login on page reload if token exists

## Configuration

### Server Port (8080)
Edit `src/main/resources/application.properties`:
```properties
server.port=8080
```

### JWT Secret
Edit `src/main/resources/application.properties`:
```properties
jwt.secret=your-super-secret-jwt-key-change-this-in-production-environment-atleast-32-characters
jwt.expiration=86400000  # 24 hours in milliseconds
```

## Troubleshooting

### "Java not found" error
- Java is not installed or JAVA_HOME is not set
- Follow the Java installation steps above

### Frontend shows but API calls fail
- Check that Spring Boot is running on port 8080
- Check browser console (F12) for CORS errors
- Verify JWT token is valid

### Login fails with "Unable to connect to server"
- Make sure backend is running: `.\mvnw.cmd spring-boot:run`
- Check that port 8080 is free
- Check console for any errors

## Files Modified in Backend

- `src/main/java/jar/security/SecurityConfig.java` - Added CORS configuration
- `src/main/java/jar/dto/P.java` - Changed data value to "Maggie"

## Next Steps

1. Install Java and set JAVA_HOME
2. Run `.\mvnw.cmd spring-boot:run`
3. Open `http://localhost:8080` in browser
4. Test login/register/protected endpoints
5. Customize as needed (add database, more endpoints, etc.)

## Security Notes

⚠️ **IMPORTANT FOR PRODUCTION:**
1. Change the JWT secret to a strong, random string
2. Never hardcode secrets - use environment variables
3. Always use HTTPS in production
4. Implement token refresh mechanism
5. Add rate limiting for login attempts
6. Validate all user inputs
7. Consider adding 2FA

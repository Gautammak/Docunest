# Frontend-Backend Integration Documentation

## Overview

The application follows a modern frontend-backend architecture with proper separation of concerns, comprehensive validation, and clean API integration patterns.

## Frontend Project Structure

### `src/utils/`
Utility functions and helpers organized by feature.

#### `src/utils/validation/`
**Validation utilities for form handling and data validation**

- **`validators.ts`** - Core validation functions
  - `email()` - Validates email format
  - `password()` - Validates password length
  - `confirmPassword()` - Checks password match
  - `hasUpperCase()` / `hasLowerCase()` / `hasNumber()` / `hasSpecialChar()` - Password strength checks

- **`auth.ts`** - Authentication-specific validation
  - `validateLoginForm()` - Validates login credentials (email + password)
  - `validatePasswordStrength()` - Complex password validation
  - `validateRegisterForm()` - Full registration form validation

#### `src/utils/api/`
**API client and service layer**

- **`config.ts`** - Axios instance configuration
  - Sets up base URL from environment variables
  - Implements request interceptor for JWT token injection
  - Implements response interceptor for 401 error handling
  - Auto-redirects to login on token expiry

- **`auth.ts`** - Authentication API calls
  - `loginAPI()` - POST /api/auth/login
  - `logoutAPI()` - POST /api/auth/logout
  - `registerAPI()` - POST /api/auth/register
  - `getCurrentUserAPI()` - GET /api/auth/me

### `src/hooks/`
Custom React hooks for state management and business logic.

- **`useAuth.ts`** - Authentication operations
  - `useLogin()` - Login handling with validation
  - `useLogout()` - Logout handling
  - `useCurrentUser()` - Fetch current user info

- **`useForm.ts`** - Generic form state management
  - `useForm()` - Generic form hook for any form
  - `useLoginForm()` - Pre-configured login form hook
  - Handles values, errors, submission, and field changes

### `src/context/AuthContext.tsx`
Global authentication context provider

- `AuthProvider` - Wraps app with auth state
- `useAuth()` - Hook to access auth context
- Features:
  - Manages user session state
  - Stores JWT token in localStorage
  - Auto-restores session on app load
  - Handles login/logout operations
  - Provides loading and error states

### `src/types/`
TypeScript type definitions

- **`auth.ts`** - Authentication types
  - `LoginCredentials` interface
  - `AuthState` interface
  - `ApiError` interface

### `src/components/Login.tsx`
Login component with integrated validation and API calls

- Uses `useLoginForm()` for form state
- Uses `useAuth()` for authentication
- Validates input before API call
- Shows loading state during request
- Displays error messages from API
- Automatic form reset on success

## Backend Project Structure

### `routes/authRoutes.js`
Authentication API endpoints

```
POST /api/auth/signup    - Register new user
POST /api/auth/login     - Login user
POST /api/auth/logout    - Logout user
GET  /api/auth/me        - Get current user
```

### `controller/authController.js`
Authentication business logic

- **`signup`** - User registration
  - Validates email uniqueness
  - Hashes password with bcrypt
  - Creates user in database

- **`login`** - User authentication
  - Finds user by email
  - Compares password with bcrypt
  - Generates JWT token
  - Returns user data and token

- **`logout`** - Clears user session
  - Returns success message

### `server.js`
Express server configuration

- CORS enabled for frontend URL
- JSON body parser
- Database connection
- Route mounting

### `models/User.js`
MongoDB User schema

### `config/db.js`
Database connection setup

## Data Flow

### Login Flow

1. **User enters credentials** → Login component
2. **Client-side validation** → validateLoginForm()
3. **API call** → loginAPI() via axios
4. **Server validation** → authController.login()
5. **Password comparison** → bcrypt.compare()
6. **Token generation** → jwt.sign()
7. **Response to client** → { token, user }
8. **Store token** → localStorage.setItem('authToken', token)
9. **Update context** → AuthProvider sets user
10. **Redirect** → Dashboard

### Error Handling

#### Client-Side
- Form validation errors caught before API call
- Network errors caught and displayed
- API errors passed to UI

#### Server-Side
- Invalid credentials → 400 status
- Server errors → 500 status
- All errors return structured response: `{ success, message }`

#### Token Management
- Token stored in localStorage
- Auto-injected in request headers via interceptor
- Auto-cleared on 401 response
- Auto-redirect to login on token expiry

## Configuration

### Frontend `.env.local`
```env
VITE_API_URL=http://localhost:5000/api
```

### Backend `.env`
```env
JWT_SECRET=your_jwt_secret_key
FRONTEND_URL=http://localhost:5173
MONGODB_URI=mongodb://...
```

## Usage Examples

### Using Authentication in Components

```typescript
import { useAuth } from '@/context/AuthContext';

function MyComponent() {
  const { user, isLoading, error, logout } = useAuth();

  if (isLoading) return <div>Loading...</div>;
  if (!user) return <div>Not authenticated</div>;

  return (
    <div>
      <h1>Welcome {user.name}</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
```

### Using Custom Hooks in Components

```typescript
import { useLogin } from '@/hooks/useAuth';
import { validateLoginForm } from '@/utils/validation/auth';

function LoginForm() {
  const { login, isLoading, error } = useLogin();

  const handleSubmit = async (email: string, password: string) => {
    const result = await login(email, password);
    if (result.success) {
      // Navigate to dashboard
    }
  };

  return (
    // Form JSX
  );
}
```

### Validation Examples

```typescript
import { validateLoginForm, validatePasswordStrength } from '@/utils/validation/auth';

// Validate login form
const { valid, errors } = validateLoginForm('user@example.com', 'password');

// Validate password strength
const { valid, errors } = validatePasswordStrength('MyPassword123!');
```

## Security Best Practices

1. **Password Hashing** - bcryptjs on backend
2. **JWT Tokens** - Secure token-based authentication
3. **CORS** - Restricted to frontend origin
4. **Token Storage** - localStorage with auto-expiry
5. **Input Validation** - Client and server-side validation
6. **Error Messages** - Generic error messages to prevent info leakage

## Testing

### Unit Tests
- Validation functions can be tested independently
- API functions can be mocked with axios mock
- Hooks can be tested with React Testing Library

### Integration Tests
- Full login flow from form to redirect
- Token persistence across page reloads
- Logout clearing data

## Future Enhancements

1. Add refresh token rotation
2. Implement 2FA/MFA
3. Add password reset flow
4. Implement role-based access control (RBAC)
5. Add audit logging
6. Implement rate limiting
7. Add email verification

## Troubleshooting

### CORS Errors
- Ensure backend CORS is configured correctly
- Check `FRONTEND_URL` environment variable
- Verify frontend is running on correct port

### 401 Unauthorized
- Token may have expired
- Token might not be stored correctly
- Check localStorage for 'authToken'

### Validation Errors
- Check email format (must have @ and domain)
- Check password meets minimum requirements
- Use validatePasswordStrength() for detailed errors

### Connection Issues
- Verify backend is running on port 5000
- Check `VITE_API_URL` environment variable
- Test API directly with Postman/curl

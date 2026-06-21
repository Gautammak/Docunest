# DocuNest Application - Quick Start Guide

## Prerequisites
- Node.js 14+
- MongoDB running locally or remote connection string
- Two terminal windows

## Setup Instructions

### 1. Backend Setup

```bash
cd mongodb

# Install dependencies
npm install

# Create .env file (copy from .env.example)
cp .env.example .env

# Edit .env and set:
# JWT_SECRET=your_secret_key_here
# MONGODB_URI=your_mongodb_connection_string
# FRONTEND_URL=http://localhost:5173

# Start backend server
npm run dev
# Server will run on http://localhost:5000
```

### 2. Frontend Setup

```bash
cd docunest-main

# Install dependencies (already done with axios added)
npm install

# Create .env.local (already created, verify it has:)
# VITE_API_URL=http://localhost:5000/api

# Start frontend dev server
npm run dev
# Frontend will run on http://localhost:5173
```

## Testing the Integration

### 1. Create a Test User (via Backend)

Using Postman or curl:

```bash
POST http://localhost:5000/api/auth/signup
Content-Type: application/json

{
  "name": "Test Admin",
  "email": "admin@docunest.com",
  "password": "Admin@123"
}
```

### 2. Test Login

1. Open http://localhost:5173 in browser
2. You should see the Login page
3. Enter your test credentials:
   - Email: admin@docunest.com
   - Password: Admin@123
4. Click "Sign In"
5. Should redirect to Dashboard on success

### 3. Verify Frontend-Backend Communication

Check browser DevTools:
- Network tab should show POST request to `http://localhost:5000/api/auth/login`
- Response should include `token` and `user` data
- Token should be stored in localStorage

## File Structure Summary

```
frontend (docunest-main/src/)
├── components/
│   └── Login.tsx (updated)
├── context/
│   └── AuthContext.tsx (updated)
├── hooks/
│   ├── useAuth.ts (new)
│   └── useForm.ts (new)
├── utils/
│   ├── api/
│   │   ├── config.ts (new)
│   │   └── auth.ts (new)
│   └── validation/
│       ├── validators.ts (new)
│       └── auth.ts (new)
└── types/
    └── auth.ts (new)

backend (mongodb/)
├── controller/
│   └── authController.js (updated)
├── routes/
│   └── authRoutes.js (updated)
├── server.js (updated - added CORS)
└── .env (new)
```

## Key Features

✅ Frontend validation before API calls  
✅ Backend CORS enabled for frontend  
✅ JWT token management  
✅ Async login with loading state  
✅ Error handling and display  
✅ Token auto-injection in requests  
✅ Session persistence  
✅ Automatic redirect on token expiry  

## Troubleshooting

### Issue: CORS errors
**Solution:** Make sure backend has CORS enabled and `FRONTEND_URL` is set correctly in `.env`

### Issue: "Failed to fetch" error
**Solution:** Check that backend is running on port 5000 and `VITE_API_URL` is correct

### Issue: Login not working
**Solution:** 
1. Verify user exists in MongoDB
2. Check JWT_SECRET is set in backend .env
3. Verify email and password match

### Issue: Token not persisting
**Solution:** Check browser localStorage has 'authToken' key

## Next Steps

1. Implement protected routes (Dashboard, etc.)
2. Add logout functionality
3. Implement password reset flow
4. Add role-based access control
5. Implement user registration flow

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Users (if implemented)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Support

For issues, check:
1. [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md) - Detailed documentation
2. Backend logs: Check console for errors
3. Browser DevTools: Check Network and Console tabs

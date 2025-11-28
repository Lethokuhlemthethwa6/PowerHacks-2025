# 🚀 SafeSphere Frontend - Quick Start Guide

## Prerequisites
- Node.js 18+ installed
- Backend running on port 5000
- MongoDB running

## Installation (Already Done!)

```bash
cd frontend
npm install
```

## Start Development Server

```bash
npm run dev
```

**App URL:** http://localhost:5174

## Default Credentials (Create These in Backend)

### Regular User
```
Email: user@safesphere.com
Password: password123
```

### Admin User
```
Email: admin@safesphere.com
Password: admin123
Role: admin (set in MongoDB)
```

## Quick Feature Test

### 1. Test Authentication
- Visit http://localhost:5174
- Click "Sign Up" 
- Create account
- Login

### 2. Test Incident Reporting
- Click "Report Incident"
- Fill form
- Upload image/video
- Submit
- Check moderation result

### 3. Test Admin Features (Admin Account Required)
- Login as admin
- Visit `/admin/dashboard`
- Manage incidents
- Change user roles
- View logs

## Project Structure Quick Reference

```
src/
├── api/          # Axios config
├── auth/         # Login, Signup, useAuth
├── pages/        # User pages
├── admin/        # Admin pages
├── components/   # Reusable UI
└── utils/        # Helper functions
```

## Common Issues & Solutions

### Port Already in Use
```bash
# Vite will auto-select another port (5174, 5175, etc.)
# Check terminal output for actual port
```

### Backend Not Connected
```bash
# Check .env file
VITE_API_URL=http://localhost:5000

# Verify backend is running
cd backend
npm run dev
```

### 401 Unauthorized
```bash
# Token expired or invalid
# Solution: Logout and login again
```

### Cannot Upload Files
```bash
# Check backend multer configuration
# Ensure Content-Type: multipart/form-data
# Max file size: 10MB
```

## Development Workflow

1. **Make Changes** → Files auto-reload (HMR)
2. **Check Console** → See API calls and errors
3. **Test Features** → Use browser dev tools
4. **Check Backend** → Verify API responses

## Build for Production

```bash
npm run build
```

Outputs to: `dist/` folder

## Preview Production Build

```bash
npm run preview
```

## Available Routes

### Public
- `/` - Home
- `/login` - Login
- `/signup` - Signup

### Protected
- `/report` - Report incident
- `/profile` - User profile
- `/incident/:id` - View incident

### Admin Only
- `/admin/dashboard` - Dashboard
- `/admin/incidents` - Manage incidents
- `/admin/users` - Manage users
- `/admin/logs` - View logs
- `/admin/analytics` - Analytics

## Tech Stack

- ⚛️ React 19
- ⚡ Vite 7
- 🎨 Tailwind CSS 4
- 🛣️ React Router v6
- 📡 Axios

## Support

Check these files for help:
- `README.md` - Full documentation
- `SETUP_COMPLETE.md` - Detailed setup info
- Code comments in components

---

**Need Help?** Check the browser console for errors!

**Happy Building! 🎉**

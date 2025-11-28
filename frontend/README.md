# SafeSphere Frontend

Modern, responsive React frontend for the SafeSphere safety incident reporting platform.

## 🚀 Tech Stack

- **React 19** - UI library
- **Vite 7** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API calls

## 📁 Project Structure

```
src/
├── api/              # API configuration
├── auth/             # Authentication pages & hooks
├── pages/            # User-facing pages
├── admin/            # Admin-only pages
├── components/       # Reusable components
├── utils/            # Utility functions
├── App.jsx           # Main app with routing
└── main.jsx          # Entry point
```

## 🔧 Setup & Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment**
   
   Create a `.env` file:
   ```env
   VITE_API_URL=http://localhost:5000
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

   App available at `http://localhost:5173`

## 🛣️ Routes

### Public Routes
- `/` - Home page with incident list
- `/login` - User login
- `/signup` - User registration
- `/incident/:id` - Incident details

### Protected Routes (Requires Login)
- `/report` - Report new incident
- `/profile` - User profile & reports
- `/moderation-alert` - Flagged content notification

### Admin Routes (Admin Only)
- `/admin/dashboard` - Admin overview
- `/admin/incidents` - Manage incidents
- `/admin/users` - User management
- `/admin/logs` - Moderation logs
- `/admin/analytics` - Analytics & predictions

## 🎯 Features

### Authentication
- JWT-based auth with localStorage
- Role-based access (User, Moderator, Admin)
- Protected routes

### User Features
- Browse and search incidents
- Report incidents with file uploads
- Comment on incidents
- View personal reports
- Real-time moderation feedback

### Admin Features
- Dashboard with statistics
- Manage incidents (approve/resolve/flag)
- User role management
- Moderation logs
- Analytics (with ML prediction placeholders)

## 📡 API Endpoints

Backend URL: `http://localhost:5000` (configurable via `.env`)

**Auth:** `/api/auth/login`, `/api/auth/signup`
**Incidents:** `/api/incidents`, `/api/incidents/:id`
**Admin:** `/api/admin/*`

## 🎨 UI Components

- **IncidentCard** - Compact incident display
- **CommentThread** - Comments with add functionality
- **FileUpload** - Multi-file upload with previews
- **StatBox** - Admin statistics display
- **Navbar** - Responsive navigation
- **Footer** - Site footer

## 📦 Build for Production

```bash
npm run build
```

Output: `dist/` directory

Preview build:
```bash
npm run preview
```

## 🔐 Authentication Hook

```jsx
const { user, token, login, logout, isAdmin, isModerator } = useAuth();
```

## 🤝 Development

- Uses Vite HMR for instant updates
- Tailwind CSS for styling
- Axios interceptors for auth
- React Router v6 for navigation

---

**Built for safer communities with React + Vite + Tailwind**

# SafeSphere - Incident Reporting Platform

A modern, full-stack web application for reporting and managing safety incidents with real-time updates, dark mode, PWA support, and comprehensive admin dashboard.

## 🌐 Live Demo

- **Frontend**: https://vercel.com/lethokuhle-mthethwas-projects/power-hacks-2025/7F937i9FYGs5YXfL9KjwA6PFrZ1R
- **Backend API**: https://powerhacks-2025.onrender.com

## 🚀 Features

- **User Authentication**: Secure JWT-based authentication with role-based access control
- **Incident Reporting**: Report incidents with file uploads, location tagging, and categorization
- **Real-time Updates**: WebSocket integration for live incident status updates
- **Dark Mode**: System-aware theme switching with persistence
- **PWA Support**: Installable progressive web app with offline capabilities
- **Social Features**: Upvote, follow, and share incidents
- **Admin Dashboard**: Comprehensive incident management and analytics
- **Email Notifications**: Automated email alerts for incident updates
- **Charts & Analytics**: Visual data representation with Recharts
- **Map Integration**: OpenStreetMap geocoding for location selection
- **Content Moderation**: AI-powered content moderation (OpenAI/Perspective API)
- **Responsive Design**: Beautiful UI built with Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- React 18.3.1
- Vite 7.2.4
- Tailwind CSS 4.1.17
- React Router 7.9.6
- Recharts (Data Visualization)
- Socket.IO Client (Real-time)
- React Share (Social Sharing)

### Backend
- Node.js & Express
- MongoDB with Mongoose
- Socket.IO (WebSockets)
- JWT Authentication
- Helmet (Security)
- Morgan (Logging)
- Nodemailer (Email)
- Multer (File Uploads)
- Express Rate Limit

## 📦 Installation

### Prerequisites
- Node.js >= 18.0.0
- MongoDB (local or Atlas)
- npm >= 9.0.0

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm start
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with backend URL
npm run dev
```

## 🌐 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions for:
- Render (Backend)
- Vercel (Frontend)
- MongoDB Atlas

Quick deployment:
1. Push to GitHub
2. Connect to Render for backend
3. Connect to Vercel for frontend
4. Set environment variables
5. Deploy!

## 📝 Environment Variables

### Backend (.env)
```
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://...
JWT_SECRET=your-secret-key
FRONTEND_URL=https://your-frontend.vercel.app
MODERATION_PROVIDER=openai
OPENAI_API_KEY=sk-...
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

### Frontend (.env.production)
```
VITE_API_URL=https://your-backend.onrender.com
```

## 🔐 Security Features

- Helmet for HTTP headers security
- CORS protection
- Rate limiting (100 requests per 15 minutes)
- JWT token authentication
- Input validation
- Password hashing with bcrypt
- Content moderation

## 📱 PWA Features

- Offline support with Service Worker
- App manifest for installation
- Custom app icons
- Standalone display mode
- Quick actions (Report Incident, View Profile)

## 🎨 UI/UX Features

- Modern gradient designs
- Glass morphism effects
- Smooth animations
- Toast notifications
- Error boundaries
- Loading states
- Responsive layouts
- Dark mode support

## 🚦 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Incidents
- `GET /api/incidents` - List incidents (with pagination)
- `POST /api/incidents` - Create incident
- `GET /api/incidents/:id` - Get incident details
- `PUT /api/incidents/:id` - Update incident
- `DELETE /api/incidents/:id` - Delete incident

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - List all users
- `PUT /api/admin/users/:id` - Update user role

## 📊 Database Schema

### User
- name, email, password
- role (user/moderator/admin)
- createdAt, updatedAt

### Incident
- title, description, category
- location (address, lat, lng)
- status, priority
- user, assignedTo
- upvotes, followers
- statusHistory
- moderationScore
- files (media uploads)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👥 Team

SafeSphere - PLP Africa Final Hackathon Project

## 🙏 Acknowledgments

- PLP Africa for the opportunity
- OpenAI for content moderation
- MongoDB Atlas for database hosting
- Render & Vercel for deployment platforms
- frontend/ (React + Vite)

See backend/README.md and frontend/README.md for quick-start commands.

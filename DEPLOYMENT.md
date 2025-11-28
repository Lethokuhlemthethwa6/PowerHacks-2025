# SafeSphere Deployment Guide

## Prerequisites
- MongoDB Atlas account (free tier)
- Render account (for backend)
- Vercel account (for frontend)
- GitHub repository

## Backend Deployment (Render)

### 1. Setup MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user
4. Whitelist all IPs (0.0.0.0/0) for Render access
5. Get connection string: `mongodb+srv://<username>:<password>@cluster.mongodb.net/safesphere`

### 2. Deploy to Render
1. Push code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Configure:
   - **Name**: safesphere-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

6. Add Environment Variables:
   ```
   NODE_ENV=production
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/safesphere
   JWT_SECRET=your-super-secret-jwt-key-min-32-chars
   MODERATION_PROVIDER=openai
   OPENAI_API_KEY=sk-your-openai-key (optional)
   USE_S3=false
   ```

7. Click "Create Web Service"
8. Copy your backend URL: `https://safesphere-backend.onrender.com`

### Alternative: Render Blueprint (Automated)
1. Place `render.yaml` in backend directory
2. Go to Render Dashboard → "New +" → "Blueprint"
3. Connect repository and deploy
4. Set environment variables in Render dashboard

## Frontend Deployment (Vercel)

### 1. Update Environment Variables
1. Edit `frontend/.env.production`:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```

### 2. Deploy to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: dist

5. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```

6. Click "Deploy"
7. Your frontend will be live at: `https://your-project.vercel.app`

### Alternative: Vercel CLI
```bash
cd frontend
npm install -g vercel
vercel --prod
```

## Post-Deployment Configuration

### 1. Update CORS in Backend
Edit `backend/server.js` to allow your Vercel domain:
```javascript
const corsOptions = {
  origin: [
    'http://localhost:5173',
    'https://your-project.vercel.app'
  ],
  credentials: true
};
app.use(cors(corsOptions));
```

### 2. Test the Deployment
1. Visit your Vercel URL
2. Create an account
3. Report an incident
4. Check MongoDB Atlas to verify data is saved

## Troubleshooting

### Backend Issues
- **503 Service Unavailable**: Wait 50 seconds (Render free tier spins down)
- **MongoDB Connection Failed**: Check connection string and IP whitelist
- **Environment Variables Missing**: Set in Render dashboard

### Frontend Issues
- **API Errors**: Verify `VITE_API_URL` in Vercel environment variables
- **Build Failed**: Check `npm run build` locally first
- **CORS Errors**: Update backend CORS configuration

### Common Fixes
```bash
# Clear Vercel cache
vercel --prod --force

# Restart Render service
# Go to Dashboard → Service → Manual Deploy → Deploy Latest Commit
```

## Production Checklist
- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed to Render
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set
- [ ] CORS configured for production domain
- [ ] Test account creation
- [ ] Test incident reporting
- [ ] Check error logs in Render/Vercel

## Free Tier Limitations
- **Render**: 750 hours/month, spins down after inactivity
- **Vercel**: 100 GB bandwidth, 6000 build minutes/month
- **MongoDB Atlas**: 512 MB storage

## Scaling Considerations
- Upgrade to paid plans for 24/7 uptime
- Enable S3 for file uploads (currently using local storage)
- Add Redis for caching
- Implement CDN for static assets

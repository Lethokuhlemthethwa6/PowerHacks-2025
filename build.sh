#!/bin/bash

# SafeSphere Production Build Script

echo "🚀 Building SafeSphere for Production..."

# Build Backend
echo "📦 Checking backend dependencies..."
cd backend
if [ ! -d "node_modules" ]; then
  echo "Installing backend dependencies..."
  npm install
fi

# Build Frontend
echo "📦 Building frontend..."
cd ../frontend
if [ ! -d "node_modules" ]; then
  echo "Installing frontend dependencies..."
  npm install
fi

echo "Building frontend for production..."
npm run build

if [ $? -eq 0 ]; then
  echo "✅ Frontend build successful!"
  echo "📁 Build output in: frontend/dist"
else
  echo "❌ Frontend build failed!"
  exit 1
fi

# Test production build locally
echo ""
echo "🧪 Testing production build locally..."
cd ..
echo "To test locally:"
echo "1. cd backend && npm start"
echo "2. cd frontend && npm run preview"

echo ""
echo "✅ Production build complete!"
echo "📝 See DEPLOYMENT.md for deployment instructions"

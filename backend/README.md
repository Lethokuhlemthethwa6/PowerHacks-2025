# SafeSphere - MERN Hackathon Starter
A privacy-first MERN scaffold designed for the "Safety by Design" + "Survivor Support" hackathon themes.

## Structure
- backend/ - Node.js + Express + Mongoose API
- frontend/ - React + Vite + Tailwind (starter)

## Quick start (backend)
1. cd backend
2. cp .env.example .env and edit
3. npm install
4. npm run dev
API runs on port 4000 by default.

## Moderation
The `/api/moderation/score` route provides a simple mock risk score. Replace with a real moderation API in production.

## Next steps
- Add JWT-protected routes
- Add file uploads and secure storage
- Integrate a real moderation/AI service (Perspective / OpenAI moderation)
- Build out frontend forms and dashboards

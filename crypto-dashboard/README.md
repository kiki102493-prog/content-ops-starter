# Crypto Dashboard (React + Node.js + MongoDB)

This folder contains a full-stack crypto dashboard you can run locally or deploy on free tiers.

## Structure
- `frontend`: React + Tailwind + Recharts + Framer Motion UI.
- `backend`: Node.js + Express + MongoDB API + Binance data.

## Backend Setup
1. Copy the environment template:
   ```bash
   cp backend/.env.example backend/.env
   ```
2. Fill in values for MongoDB Atlas, session secret, and client origin.
3. Install dependencies and run:
   ```bash
   cd backend
   npm install
   npm run dev
   ```

## Frontend Setup
1. Copy the environment template:
   ```bash
   cp frontend/.env.example frontend/.env
   ```
2. Install dependencies and run:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Deployment Notes
- Backend: Deploy on Render or Railway, add environment variables from `.env`.
- Frontend: Deploy on Vercel, set `VITE_API_BASE_URL` to your backend URL.
- MongoDB: Use MongoDB Atlas free tier.

## Security Notes
- The backend uses cookie-based sessions stored in MongoDB.
- Always set a strong `SESSION_SECRET`.

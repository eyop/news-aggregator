# News Aggregator

A full-stack news aggregator app with Google login, user preferences, OpenAI-powered news summaries, and a modern React/Tailwind UI.

## Features
- User authentication (Google OAuth, email/password)
- Fetches top headlines from NewsAPI
- Summarizes news articles using OpenAI
- User dashboard/profile
- User preferences for news categories
- Infinite scroll for news feed
- Toast notifications for feedback
- Responsive, modern UI

## Setup
1. Clone the repo and install dependencies in both `backend` and `frontend` folders:
   ```powershell
   cd backend; npm install
   cd ../frontend; npm install
   ```
2. Copy `.env.example` to `.env` in the root and fill in your keys.
3. Start backend:
   ```powershell
   cd backend; npm run start
   ```
4. Start frontend:
   ```powershell
   cd ../frontend; npm start
   ```

## Deployment
- Build frontend: `npm run build` in `frontend`.
- Use services like Vercel, Netlify, or your own server for hosting frontend.
- Use services like Heroku, Render, or your own server for backend.

## Environment Variables
See `.env.example` for required variables.


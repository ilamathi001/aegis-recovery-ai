# AegisRecovery AI — Production Deployment Guide

AegisRecovery AI is configured for seamless deployment to Vercel (Frontend), Render (Backend), and Supabase (Database).

---

## 1. Frontend Deployment (Vercel)

1. Import the repository in [Vercel Dashboard](https://vercel.com/new).
2. Set Environment Variables:
   - `VITE_API_URL`: `https://aegis-backend.onrender.com/api/v1`
   - `VITE_GEMINI_API_KEY`: your Google Gemini API key.
3. Deploy! Vercel will automatically build using `vercel.json`.

---

## 2. Backend Deployment (Render)

1. Connect repository in [Render Dashboard](https://dashboard.render.com).
2. Select **Web Service** and choose `render.yaml`.
3. Set environment variables:
   - `GEMINI_API_KEY`
   - `DATABASE_URL`

---

## 3. Database Deployment (Supabase)

1. Create a project in [Supabase Console](https://supabase.com).
2. Go to **SQL Editor** and paste `database/schema.sql`.
3. Enable PostGIS extension and copy database connection URI to Render environment variables.

# Dental Clinic Full-Stack Website

Production-style full-stack starter for an India-focused dental brand website.

## Stack
- Frontend: React + Router v6 + Axios + Tailwind + Framer Motion + Swiper + Helmet + Toaster
- Backend: Node.js + Express + Sequelize + MySQL + JWT auth
- Extras: CORS, rate limit on auth, Multer upload endpoints, Nodemailer booking email hook

## Run Backend
1. `cd backend`
2. Copy `.env.example` to `.env` and fill secrets
3. `npm install`
4. `npm run dev`

## Run Frontend
1. `cd frontend`
2. Copy `.env.example` to `.env`
3. `npm install`
4. `npm run dev`

## API Base
- Backend: `http://localhost:5000/api`
- Frontend: `http://localhost:5173`

## Notes
- Add real cloud storage for uploaded images (doctor/blog photos) in production.
- Add PDF generation library on backend for downloadable receipts.
- Add SMS provider integration (Twilio/MSG91) for booking notifications.

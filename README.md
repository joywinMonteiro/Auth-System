# Auth System

Features:
- Register / Login with email & password
- JWT access + refresh tokens (rotation)
- Role-based access (user/admin)
- Google OAuth (Passport)
- Password reset via email (nodemailer/Ethereal)

Setup:
1. Copy `.env.example` -> `.env` and fill values (MONGO_URI, JWT_SECRET, FRONTEND_URL etc.)
2. `npm install`
3. `npm run dev` (requires nodemon) or `npm start`

Notes:
- If you don't set SMTP credentials, the app uses Ethereal for test emails and logs a preview URL to console.
- Frontend should handle receiving tokens on OAuth callback (redirect URL includes tokens).

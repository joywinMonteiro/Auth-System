# 🔐 Auth-System (Node.js + Express + MongoDB)

A production-ready **Authentication & Authorization System** built with Node.js, Express, MongoDB, JWT, and Passport (Google OAuth).  
Includes role-based access (admin/user), refresh tokens, password reset, and Docker support.

---

## ✨ Features
- User **Register & Login** with JWT
- **Access + Refresh tokens**
- **Role-based access control** (Admin/User)
- `GET /me` → current user profile
- Admin-only: **Get all users** / **Delete user**
- **Password reset** via email
- **Google OAuth** login
- **Dockerized** for easy setup (Node + MongoDB)

---

## 📦 Tech Stack
- **Backend**: Node.js, Express
- **Database**: MongoDB + Mongoose
- **Auth**: JWT, Passport (Google OAuth)
- **Email**: Nodemailer
- **Containerization**: Docker & Docker Compose

---

## ⚡ Installation

### 1. Clone the repo
```bash
git clone https://github.com/joywinMonteiro/Auth-System.git
cd Auth-System

## Install dependencies
npm install


## Run Locally
npm run dev
## Server runs at: http://localhost:5000


## Build and start containers
docker-compose up --build -d



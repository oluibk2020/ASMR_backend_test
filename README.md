# ASMR Client Portal Backend

This is the backend service for the ASMR Client Portal prototype.  
It provides authentication, client dashboard data, PDF report serving, and an optional admin route for updating project status.

---

## 🚀 Tech Stack
- **Node.js** + **Express.js** (server)
- **PostgreSQL** (database)
- **Prisma ORM** (database queries)
- **JWT** (authentication)
- **argon2** (password hashing)
- **Joi / joi-password-complexity** (input validation)
- **Config** (configuration management)
- **CORS** (cross-origin requests)

---

## 📂 Features
- Secure login system with JWT authentication.
- Fetch client profile (name, project status) from database.
- Serve downloadable sample PDF report.
- Admin route (bonus) to update client project status.
- Input validation with Joi.
- Passwords hashed with Argon2.

---

## ⚙️ Setup Instructions

### 1. Clone Repository
```bash
git clone <your-backend-repo-url>
cd backend

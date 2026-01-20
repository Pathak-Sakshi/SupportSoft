# SupportSoft – MERN Stack Authentication System

A secure and scalable authentication system built using **React.js, Node.js, Express.js, MySQL**, and **JWT**, following industry-level best practices.

---

## 🚀 Tech Stack

### Frontend
- React.js
- React-Bootstrap
- Formik & Yup (Form handling & validation)
- Axios

### Backend
- Node.js
- Express.js
- JWT (Access & Refresh Tokens)
- bcrypt (Password hashing)
- Joi (Input validation)
- Express Rate Limiter (Security)

### Database
- MySQL
- Sequelize ORM (Automatic table creation)

---

## ✨ Features Implemented

- User Registration & Login
- Password hashing using bcrypt
- JWT-based authentication
- Protected routes using middleware
- Refresh token implementation
- Logout API (Refresh token invalidation)
- Rate limiting on Login API (Brute-force protection)
- Backend input validation using Joi
- Frontend validation using Yup
- Automatic table creation using Sequelize
- Professional UI using React-Bootstrap

---

## ▶️ How to Run the Project

### 🔹 Backend Setup

```bash
cd backend
npm install
node server.js

> ⚠️ Important Notes:
>
> - Ensure that the MySQL server is running before starting the backend.
> - The database name used in this project is `supportsoft`.
> - Database tables are created automatically using Sequelize ORM on server start.


## 📝 Notes

- Input validation using Joi/Zod was new to me. I studied the official documentation and successfully implemented backend validation following best practices.
- The codebase is structured with scalability, readability, and maintainability in mind.

# 📝 Todo App Backend (Node.js + Express + Prisma + MongoDB)

---

Live Demo
https://taskmanager-oxk9.onrender.com
---

A secure and scalable backend for a Todo Manager application.  
Built using **Node.js**, **Express**, **Prisma ORM**, **MongoDB**, **JWT Authentication**, and **bcrypt**.

This backend powers a modern Todo App frontend built with React + Redux + Tailwind CSS.

---

## 🚀 Features

- 🔐 User Authentication (Register + Login)
- 🔑 JWT-based Authorization
- 🔒 Fully Protected Routes
- 🗂 Task CRUD (Create, Read, Update, Delete)
- ✔ Toggle Task Completion
- ✏ Update Task Description
- 🧵 Prisma ORM with MongoDB Driver
- 🧩 Clean Modular Architecture


---
🛠️ Installation & Local Setup for Frontend

cd frontend

1️⃣ npm install
2️⃣ npm run dev


## 📁 Folder Structure

backend/
│── prisma/
│ └── schema.prisma
│
│── src/
│ ├── config/
│ │ └── prismaClient.js
│ ├── controllers/
│ │ ├── authController.js
│ │ └── taskController.js
│ ├── middlewares/
│ │ └── authMiddleware.js
│ ├── routes/
│ │ ├── authRoutes.js
│ │ └── taskRoutes.js
│ ├── app.js
│ └── server.js
│
│── .env
│── .gitignore
│── package.json
│── README.md

Base URL:

http://localhost:3000/api

🛠️ Installation & Local Setup for Backend

1️⃣ Clone the repository
git clone https://github.com/Coder-Nidhi-07/TaskManager
cd backend

2️⃣ Install dependencies
npm install

3️⃣ Generate Prisma Client
npx prisma generate

4️⃣ Start development server
npm run dev

🧾 Task Routes

📌 GET /tasks
📌 POST /tasks/create
📌 POST /tasks/delete
📌 POST /tasks/toggle
📌 POST /tasks/update-description

🔐 Authentication Routes

📌 POST /auth/register
📌 POST /auth/login




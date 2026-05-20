# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# Campus Lost & Found Portal

## 📌 Project Description

Campus Lost & Found Portal is a MERN stack web application developed to help students report, search, and claim lost or found items within a college campus.

Users can:

- Register and login
- Post lost or found items
- Upload item images
- Search and filter items
- Claim items
- View claim requests
- Manage items through admin panel

---

# 🚀 Technologies Used

## Frontend

- React.js
- React Router DOM
- Axios
- React Icons
- CSS

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Multer
- JWT Authentication

---

# ✨ Features

## 👤 User Authentication

- User Registration
- User Login
- Logout System

## 📦 Lost & Found Item Management

- Add Lost Item
- Add Found Item
- Upload Item Image
- Category Selection
- Location Details

## 🔍 Search & Filter

- Search items by keyword
- Filter items using dropdown categories

## 🙋 Claim Request System

- Claim lost/found items
- View claim requests
- Claim status management

## 🛠️ Admin Panel

- Manage items
- Delete inappropriate posts
- View claim requests

---

# 📁 Project Structure

```bash
LostFound-Portal/
│
├── client/
├── server/
├── README.md
```

---

# ⚙️ Installation Steps

## 1️⃣ Clone Repository

```bash
git clone <your-github-link>
```

---

## 2️⃣ Frontend Setup

```bash
cd client
npm install
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

## 3️⃣ Backend Setup

```bash
cd server
npm install
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# 🗄️ MongoDB Setup

Create a `.env` file inside server folder.

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=secretkey
```

Example MongoDB connection:

```env
mongodb://127.0.0.1:27017/lostfound
```

---

# 📸 Screenshots

## 🔐 Login Page

![Login Page](screenshots/login.png)

## 🏠 Dashboard

![Dashboard](screenshots/dashboard.png)

## ➕ Add Item Page

![Add Item](screenshots/additem.png)

## 🔍 Search Items

![Add Item](screenshots/searchitem.png)

## 🙋 Claims Page

![Add Item](screenshots/claimrequest.png)

## 🛠️ Admin Panel

![Add Item](screenshots/adminpanel.png)

---

# 👨‍💻 Developed By

Usha M

---

# 📚 Project Type

MERN Stack Mini Project / Internship Project

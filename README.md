# Soft Pastel Login & Signup Authentication Web Application

[![GitHub Repository](https://img.shields.io/badge/GitHub-Repository-blue?logo=github)](https://github.com/1at24cs054-rgb/DBMS)

An elegant, secure, and modern full-stack Login & Signup application designed with a beautiful glassmorphism **Soft Pastel UI theme** (lavender, pastel pink, light blue, and off-white).

Built with **Node.js, Express, and MongoDB**, this project serves as a robust foundation for college database projects, demonstrating secure password storage via **Bcrypt** hashing and session management through secure **HttpOnly JWT cookies**.

---

## 🎨 Theme & UI Design
- **Color Palette**: Blends soothing pastel lavender, sky blue, and pink gradients with clean, off-white card surfaces.
- **Glassmorphism**: Login cards features semi-transparent backgrounds with backdrop blur (`backdrop-filter: blur(12px)`) and subtle drop-shadows.
- **Animations**: Entrance slide-ups, floating blobs, glowing inputs on focus, card shaking on errors, and custom sliding toast notifications.
- **Responsiveness**: Completely mobile-friendly fluid layout adapting seamlessly from phones to large desktops.
- **Toggle Visibility**: Emojis toggle password fields (`👁️` and `🙈`) natively.

---

## 🚀 Key Features
1. **User Signup/Register**: Checks for empty inputs, enforces minimum password lengths, prevents duplicate emails, hashes passwords securely using Bcrypt (10 salt rounds), and stores credentials in MongoDB.
2. **User Login**: Validates email and password, verifies Bcrypt hashes, signs a JSON Web Token (JWT), and issues a secure HttpOnly session cookie.
3. **Forgot/Reset Password**: Allows users to instantly change passwords by verifying their email. Reflects changes in MongoDB immediately.
4. **Protected Dashboard**: A secure homepage `/dashboard.html` that reads the cookie. Unauthenticated visits are blocked and automatically redirected to login.
5. **Toast Notifications**: Interactive popup notifications displaying clean success and error messages without interrupting UI flows.

---

## 📂 Folder Structure
```
DBMS/
├── backend/
│   ├── config/
│   │   └── db.js              # MongoDB connection helper
│   ├── controllers/
│   │   └── authController.js  # Registration, login, logout, and reset password logic
│   ├── middleware/
│   │   └── authMiddleware.js  # Intercepts protected requests & decodes cookies
│   ├── routes/
│   │   └── authRoutes.js      # Router maps endpoints to controllers
│   ├── .env.example           # Variables template for database & secrets
│   └── server.js              # Node.js Express server entry point
├── frontend/
│   ├── css/
│   │   └── styles.css         # Modern styling design system (pastel theme)
│   ├── js/
│   │   ├── auth.js            # Input verification and form submissions
│   │   ├── dashboard.js       # Authenticates session on load & handles logout
│   │   └── toast.js           # Toast alerts creation and animation helper
│   ├── index.html             # Login Page (default entry point)
│   ├── signup.html            # Registration Page
│   ├── forgot-password.html   # Password Reset Page
│   └── dashboard.html         # Secure User Dashboard Page
├── schema.sql                 # Legacy SQL schema file (not required for MongoDB)
├── package.json               # Required dependencies list & startup commands
└── README.md                  # Project instructions guide
```

---

## 🛠️ Step-by-Step Local Setup

### 1. Prerequisites & Cloning
Ensure you have the following installed on your machine:
- **Node.js** (v16.0 or higher) - [Download Node.js](https://nodejs.org/)
- **MongoDB** (local or Atlas) - [Download MongoDB](https://www.mongodb.com/try/download/community) or configure a MongoDB Atlas cluster

Then clone the repository and navigate to the project directory:
```bash
git clone https://github.com/1at24cs054-rgb/DBMS.git
cd DBMS
```

---

### 2. Database Setup
Before starting the backend, configure MongoDB:
1. Start your local MongoDB server or connect to your MongoDB Atlas URI.
2. The project will create the required `users` collection automatically when a user signs up.

---

### 3. Environment Configurations
A template file `.env` is created in the project root containing default credentials.
If you need to change your MongoDB connection string, edit `.env`:
```env
PORT=5000
NODE_ENV=development

# MongoDB Connection
MONGO_URI=mongodb://localhost:27017/auth_demo

# Security Keys
JWT_SECRET=super_secret_pastel_theme_key_12345
JWT_EXPIRES_IN=7d
```

---

### 4. Install Dependencies
Open your terminal (PowerShell, Command Prompt, or Bash) in the project directory `DBMS` and run:
```bash
npm install
```
This downloads `express`, `mongoose`, `bcryptjs`, `jsonwebtoken`, `cookie-parser`, `cors`, and `dotenv`.

---

### 5. Running the Application
To run the server locally, run the script:
```bash
npm start
```
Or to run with node auto-reload watching for edits:
```bash
npm run dev
```

Your server will boot and display:
```
[Database] Connected successfully to MongoDB at the configured MONGO_URI
[Server] Core running in development mode
[Server] Local URL: http://localhost:5000
[Server] Frontend served directly from root path.
```

Now, navigate your web browser to: **[http://localhost:5000](http://localhost:5000)** to view the application!

---

## 📡 Backend API Endpoints

### Public Endpoints

| Method | Endpoint | Description | Request Body Payload |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/signup` | Registers a new user. Hashes password with bcrypt. | `{ "name": "Name", "email": "test@example.com", "password": "password123" }` |
| `POST` | `/api/auth/login` | Validates credentials and returns an HttpOnly token cookie. | `{ "email": "test@example.com", "password": "password123" }` |
| `POST` | `/api/auth/forgot-password` | Updates password directly for a registered email address. | `{ "email": "test@example.com", "newPassword": "newpassword123" }` |
| `POST` | `/api/auth/logout` | Clears user auth cookie. | *None* |

### Protected Endpoints (Requires valid HttpOnly Cookie)

| Method | Endpoint | Description | Headers / Cookies | Response Body Payload |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/auth/me` | Fetches details of the logged-in user. | `Cookie: token=JWT_HASH` | `{ "success": true, "user": { "id": 1, "name": "Test User", "email": "test@example.com" } }` |

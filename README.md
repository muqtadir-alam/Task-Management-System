# Task Management System

A full-stack software engineering assessment focused on building a secure, scalable, and beautifully designed Task Management System.

Built according to the **Track A: Full-Stack Engineer** specifications.

## Project Structure

This is a monorepo containing both the frontend and backend applications:

- [`/backend`](./backend) - Node.js, Express, and MongoDB API (TypeScript)
- [`/frontend`](./frontend) - Next.js (App Router), Ant Design, and Tailwind CSS (TypeScript)

## Features

- **Authentication System**: Secure JWT-based authentication featuring automatic session rehydration (Access & Refresh tokens).
- **Task Management**: Full CRUD operations with user-scoped data access.
- **Advanced UI/UX**: Premium aesthetic with debounced search, modern glassmorphism, responsive navigation, and robust error handling.
- **Type Safety**: End-to-end strictly-typed system using TypeScript configurations.

## Getting Started

To run the full stack application locally:

### 1. Start the Backend API
Navigate to the `backend` directory, install dependencies, configure your environment variables (MongoDB URI and JWT Secret), and start the development server.
See the [Backend README](./backend/README.md) for detailed instructions.

### 2. Start the Frontend Next.js Client
Navigate to the `frontend` directory, install dependencies, and start the development server.
See the [Frontend README](./frontend/README.md) for detailed instructions.

---

## User Guide

### 1. Creating a Standard User & Logging In
1. Start both the frontend and backend servers locally.
2. Navigate your web browser to the frontend portal at `http://localhost:3000`.
3. Click **"Create one now"** at the bottom of the Login screen to navigate to the Registration page.
4. Input your Full Name, Email, and a secure password. Submit the form to create your standard `user` account.
5. You will be automatically redirected to the Login page. Enter your new credentials to securely log into the Dashboard.

### 2. Creating an Admin Account
To maintain robust security, accounts cannot arbitrarily register themselves as Admins through the public API. 
To elevate an account to Administrative privileges:
1. Register a standard user account through the web UI as described above.
2. Open your MongoDB manager (e.g., MongoDB Compass or MongoDB Atlas).
3. Connect to your Database and navigate to the `users` collection.
4. Find the newly created user document.
5. Edit the `"role"` field by changing the string from `"user"` to `"admin"`.
6. Click Update/Save. 
7. The next time this user logs in or refreshes their access token, their JWT will be signed with secure Admin privileges.

---

## Production / Deployment URLs

Once you deploy your application to a live server, this project utilizes isolated frontend and backend URLs:

- **Frontend Production URL**: `https://task-management-system-38v5.vercel.app/` *(Recommended host: Vercel)*
- **Backend Production URL**: `https://task-management-system-liart-eight.vercel.app/` *(Recommended host: Render or Heroku)*

**Deployment Checklist:**
1. Update your Backend's accepted CORS origins to allow traffic exclusively from your live Frontend Production URL.
2. Update the `NEXT_PUBLIC_API_URL` securely in your Frontend's Vercel environment variables to point directly to the live Backend URL.
3. Keep your `JWT_SECRET` string secure; never push it to a public GitHub repository.

---

## 🧪 Assessor / Recruiter Testing For Admin Account 

To quickly evaluate the live platform without needing to register a new account, you may use the following pre-configured credentials:

- **Email Address:** `muqtadir.alam.dev@gmail.com`
- **Password:** `Admin@123`

These credentials will organically authenticate you and provide immediate access to the production dashboard.

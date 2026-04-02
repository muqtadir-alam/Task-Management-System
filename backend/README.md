# Task Management System API

The backend REST API for the Task Management System, built with Node.js, Express, TypeScript, and MongoDB.

## Tech Stack
- **Node.js & Express**: Core API framework.
- **TypeScript**: Ensuring strict type safety and cleaner object references.
- **MongoDB & Mongoose**: Fast, flexible NoSQL database with optimized queries.
- **JWT Authentication**: Short-lived access tokens (`15m`) and long-lived refresh tokens (`7d`).
- **Bcryptjs**: Secure password hashing.

## Architecture

The backend utilizes a **Service-Controller pattern** to distinctly separate business logic from HTTP transport:
- `/services` - Holds all core application and database logic.
- `/controllers` - Handles only HTTP payloads and coordinates with `sendSuccess` and `sendError` utilities.
- `/middleware` - Authorizes endpoints by authenticating JWT access tokens.

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the `backend` directory containing:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secret_key
   ```

3. Start the development server using `nodemon`:
   ```bash
   npm run dev
   ```
   The API will listen on `http://localhost:5000`.

## Scripts
- `npm run dev` - Run the local development server.
- `npx tsc --noEmit` - Perform a strict TypeScript type checking sweep.

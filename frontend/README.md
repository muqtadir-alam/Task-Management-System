# Task Management System Frontend

The client interface for the Task Management System, built with Next.js App Router, fully typed in TypeScript.

## Tech Stack
- **Next.js 16+ (App Router)**: Powerful React framework enabling rapid page transitions.
- **TypeScript**: Strict front-end typings mapping exactly to the backend responses.
- **Tailwind CSS v4**: Utility-first CSS framework configured for dynamic animations and glassmorphism.
- **Ant Design (antd)**: Enterprise-class React UI components utilized for premium layout structures.
- **Axios**: Intelligent HTTP client featuring a custom response interceptor for automatic, silent JWT token refreshments.

## Core Features
1. **Debounced Live Search API**: Start typing a task name, and the list filters automatically after a smooth 400ms delay without needing to press enter.
2. **Modular Architecture**: The dashboard is split into cleanly organized pieces (`DashboardHeader`, `TaskControls`, `TaskItem`), wrapped in `React.memo()` for high performance toggling.
3. **Session Rehydration**: Hard-reloading the page preserves your session securely using `/auth/refresh` intercepts.

## Setup & Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Generate the `.env` equivalent configuration (Ensure the Next.js target aligns with your local Backend port):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:5000/api/v1
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```
   The website will run on `http://localhost:3000`.

## Scripts
- `npm run dev` - Start local development.
- `npm run build` - Build the production standalone Next.js bundle.

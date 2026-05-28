# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript.

The project helps sales teams manage leads with authentication, role-based access control, advanced filtering, searching, sorting, pagination, and CSV export functionality.

---

## Live Links

Frontend Live URL: `https://dashboard-six-zeta-36.vercel.app/`

Backend API URL: `https://smart-dashboard-1-x1iw.onrender.com`

Note: The backend is hosted on Render free tier, so the first request may take a few seconds if the server is inactive.

---

## Tech Stack

### Frontend
- React.js
- TypeScript
- Tailwind CSS
- React Router DOM
- Axios
- React Toastify
- Vite

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Cookie Parser
- CORS

---

## Features

- User registration and login
- JWT authentication using secure HTTP-only cookies
- Protected frontend routes
- Role-based access control for `admin` and `sales`
- Create, read, update and delete leads
- View single lead details via API
- Search leads by name or email
- Filter leads by status and source
- Sort leads by latest or oldest
- Backend pagination with 10 records per page
- Loading and empty states in UI
- CSV export for admin users
- Responsive dashboard UI
- Reusable frontend components
- Docker setup for frontend, backend and MongoDB

---

## RBAC Rules

### Admin
- Can view all leads
- Can update and delete any lead
- Can export all leads as CSV

### Sales User
- Can create leads
- Can view only leads created by them
- Can update/delete only their own leads
- Cannot export CSV

---

## Environment Variables

### Backend: `backend/.env`

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
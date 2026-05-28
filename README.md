# Smart Leads Dashboard

A full-stack Lead Management Dashboard built with the MERN stack and TypeScript.

## Tech Stack

Frontend:
- React.js
- TypeScript
- Tailwind CSS
- React Router DOM
- Axios
- React Toastify

Backend:
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Cookie Parser
- CORS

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
- Docker setup for frontend, backend and MongoDB

## RBAC Rules

Admin:
- Can view all leads
- Can update and delete any lead
- Can export all leads as CSV

Sales user:
- Can create leads
- Can view only leads created by them
- Can update/delete only their own leads
- Cannot export CSV

## Environment Variables

Backend: `backend/.env`

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/smartleads
JWT_SECRET=your_jwt_secret
CLIENT_URL=http://localhost:5173
```

Frontend: `frontend/.env`

```env
VITE_API_URL=http://localhost:3000/api
```

## Local Setup

Install backend dependencies:

```bash
cd backend
npm install
npm run dev
```

Install frontend dependencies:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at:

```bash
http://localhost:5173
```

## Docker Setup

Run the complete project with MongoDB:

```bash
docker compose up --build
```

Services:
- Frontend: `http://localhost:5173`
- Backend API: `http://localhost:3000/api`
- MongoDB: `mongodb://localhost:27017`

Stop containers:

```bash
docker compose down
```

Remove MongoDB volume as well:

```bash
docker compose down -v
```

## API Documentation

Auth:

```http
POST /api/auth/register
POST /api/auth/login
GET /api/auth/me
POST /api/auth/logout
```

Register body:

```json
{
  "name": "Admin User",
  "email": "admin@example.com",
  "password": "secret123",
  "role": "admin"
}
```

Login body:

```json
{
  "email": "admin@example.com",
  "password": "secret123"
}
```

Leads:

```http
GET /api/leads
GET /api/leads/:id
POST /api/leads
PUT /api/leads/:id
DELETE /api/leads/:id
GET /api/leads/export/csv
```

Lead body:

```json
{
  "name": "Rahul Sharma",
  "email": "rahul@example.com",
  "status": "Qualified",
  "source": "Instagram"
}
```

Query examples:

```http
GET /api/leads?status=Qualified&source=Instagram&search=rahul&sort=latest&page=1
GET /api/leads?sort=oldest&page=2
```

Pagination response includes:

```json
{
  "pagination": {
    "totalLeads": 25,
    "currentPage": 1,
    "totalPages": 3,
    "limit": 10
  }
}
```

## Build Checks

Backend:

```bash
cd backend
npm run build
```

Frontend:

```bash
cd frontend
npm run build
```

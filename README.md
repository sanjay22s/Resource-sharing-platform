# CampusHub – College Resource Sharing Platform

CampusHub is a full-stack SaaS-style web application built with React + Vite, Tailwind CSS, Node.js, Express.js, MongoDB Atlas, JWT Authentication, bcrypt, Multer, and Cloudinary.

## Features

- Modern glassmorphism + soft neumorphism UI
- Fully responsive landing pages and dashboard
- Dark/light mode with animated SaaS-style React screens
- Lucide icon system and Framer Motion page transitions
- JWT authentication with role-based access
- Upload, search, manage, and download academic resources
- Premium dashboard analytics and activity feed
- Admin panel with review and management controls

## Architecture

- Frontend: `frontend/`
- Backend: `backend/`

## Getting Started

### Backend

1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. Update the following values in `.env`:
   - `MONGO_URI`
   - `JWT_SECRET`
   - `ADMIN_INVITE_CODE`
   - `CLOUDINARY_CLOUD_NAME`
   - `CLOUDINARY_API_KEY`
   - `CLOUDINARY_API_SECRET`
5. `npm run dev`

### Frontend

1. `cd frontend`
2. `npm install`
3. Copy `.env.example` if you need a custom API endpoint
4. `npm run dev`

### Environment Variables

Backend `.env` example:

```text
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_here
ADMIN_INVITE_CODE=change_this_before_creating_admins
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Frontend environment can optionally define `VITE_API_BASE_URL` if your backend is hosted remotely.

## Recommended Folder Structure

- `backend/controllers`
- `backend/routes`
- `backend/models`
- `backend/middleware`
- `frontend/src/components`
- `frontend/src/pages`
- `frontend/src/contexts`
- `frontend/src/services`

## Notes

- Use MongoDB Atlas for production-ready database hosting.
- Cloudinary stores uploaded files and image assets.
- JWT is used for auth tokens, and protected routes validate user sessions.

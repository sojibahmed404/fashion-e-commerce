# AURELIA E-Commerce Platform

A premium full-stack git add.
 platform built with modern React, Tailwind CSS, Node.js, Express, MongoDB, JWT authentication, and Cloudinary.

## Architecture

- `backend/` — Express API, MongoDB models, authentication, product/order routes, security middleware
- `frontend/` — React + Vite SPA, Tailwind CSS UI, Redux Toolkit state management, routing, checkout and dashboard flows

## Features

- Customer registration, login, profile and protected routes
- Product catalog with filtering, sorting, pagination, and search
- Product detail view with gallery, size/color selection, quantity control, wishlist actions
- Cart management, order summary, checkout flow, and payment method selection
- Admin guard and dashboard placeholders
- Security middleware: Helmet, CORS, compression, rate limiting
- Cloudinary-ready image integration and responsive premium UI

## Setup

### Backend

1. `cd backend`
2. `npm install`
3. Copy `.env.example` to `.env` and fill values
4. `npm run dev`

### Frontend

1. `cd frontend`
2. `npm install`
3. Copy `.env.example` to `.env`
4. `npm run dev`

## Deployment

- Frontend: Vercel or Netlify
- Backend: Render or Railway
- Database: MongoDB Atlas

## Environment Variables

### Backend
- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`
- `FRONTEND_URL`

### Frontend
- `VITE_API_URL`

## Next Steps

- Add Stripe payment integration in checkout controller and frontend
- Add admin product CRUD pages and analytics charts
- Build wishlist and recently viewed product systems
- Add unit tests and end-to-end tests

# Angadi — Frontend (React + Vite)

A complete React/Vite frontend for the `ecommerce-backend` you provided. Every API
call in this app maps to a real, existing endpoint in your backend — nothing is mocked.

## Stack
React 18 · Vite · React Router · Redux Toolkit · Axios · Tailwind CSS · Formik + Yup · React Toastify · React Icons

## What's implemented vs. what your backend doesn't have

Implemented and wired to real endpoints:
- Register / login (JWT stored in localStorage, attached automatically via an Axios interceptor)
- Product browsing: search, category/price/rating/stock filters, sorting, pagination
- Product detail page + related products
- Cart (client-side, since there's no cart API) → checkout → `POST /api/orders`
- My orders, order details, cancel order
- Profile view/edit/delete
- Recommendations on the home page (`GET /api/recommendations/:userId`) for logged-in users
- Full admin area: dashboard stats, product CRUD, order status management, user role
  management/deletion — all gated behind `AdminRoute` and your backend's `authorizeRoles("Admin")`

Intentionally **not** built, because the backend has no corresponding routes:
wishlist, coupons/discount codes, image upload, refresh tokens, forgot/reset password.
If you add those to the backend later, the frontend has a matching `api/*.js` file
pattern to slot them into.

## Project structure
```
src/
  api/            axios instance + one file per backend resource (auth, users, products, orders, recommendations)
  app/            Redux store, authSlice, cartSlice
  components/     shared UI (Navbar, ProductCard, Pagination, etc.)
  hooks/          useAuth
  layouts/        MainLayout (storefront), AdminLayout (dashboard sidebar)
  pages/          storefront pages
  pages/admin/    admin dashboard pages
  routes/         ProtectedRoute, AdminRoute
  utils/          formatting helpers
```

## Run it locally

### 1. Start the backend first
```bash
cd ecommerce-backend
npm install
npm run dev        # starts on http://localhost:5000, needs MongoDB running locally
```
Make sure MongoDB is running at the URI in the backend's `.env`
(`mongodb://127.0.0.1:27017/ecommerce_db` by default).

### 2. Start this frontend
```bash
cd angadi-frontend
npm install
npm run dev         # starts on http://localhost:5173
```
It already has a `.env` pointing at `http://localhost:5000/api`. If your backend runs
elsewhere, edit `VITE_API_BASE_URL` in `.env`.

### 3. Try it out
- Go to `http://localhost:5173/register` and create an account. To test the admin
  area, register a second account and pick **"Admin (demo)"** as the account type
  (your backend explicitly allows this — see `authentication.js`) — or use
  `PUT /api/users/:id/role` via Postman on an existing account.
- As Admin, add a few products from **Admin → Products → Add product** so the
  storefront has something to show.
- As a regular user, browse, add to cart, and check out — this creates a real
  order in your MongoDB via `POST /api/orders`.

### Build for production
```bash
npm run build      # outputs to dist/
npm run preview    # serve the production build locally
```
`dist/` is a static build — deployable as-is to Netlify, Vercel, or any static host,
as long as `VITE_API_BASE_URL` points at your deployed backend.

# Cloud Deployment Guide (MongoDB Atlas + Render + Frontend)

This guide explains how to deploy the **What's Fare Fair** MERN application to the cloud with MongoDB Atlas (`food` database, `menu_data` collection), Render (Node.js/Express backend), and Vercel / Netlify / Render Static Site (React frontend).

---

## 1. Database Deployment (MongoDB Atlas)

1. Log in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free **M0 Cluster**.
2. Under **Database Access**, create a database user (e.g., `restaurant_admin`) with a strong password and `Read and write to any database` permission.
3. Under **Network Access**, add `0.0.0.0/0` (allow access from anywhere) so Render's dynamic IPs can connect.
4. Click **Connect -> Drivers** and copy your connection string. Update the database name in the URI path to **`food`**:
   ```text
   mongodb+srv://restaurant_admin:<PASSWORD>@cluster0.xxxxx.mongodb.net/food?retryWrites=true&w=majority
   ```
5. When the backend starts and connects to this URI, Mongoose automatically creates the **`food`** database and **`menu_data`**, **`customers`**, **`orders`**, and **`users`** collections (seeding initial menu records if `menu_data` is empty).

---

## 2. Backend Deployment (Render)

1. Push this project folder to a GitHub repository.
2. In the [Render Dashboard](https://dashboard.render.com/), click **New + -> Web Service** (or use **Blueprint** with `render.yaml`).
3. Configure the service:
   - **Root Directory:** `backend`
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add the following **Environment Variables** in Render:
   | Key | Value |
   | :--- | :--- |
   | `NODE_ENV` | `production` |
   | `MONGODB_URI` | `mongodb+srv://restaurant_admin:<PASSWORD>@cluster0.xxxxx.mongodb.net/food?retryWrites=true&w=majority` |
   | `JWT_SECRET` | A strong random secret (e.g. 32+ chars) |
   | `CORS_ORIGIN` | Your deployed frontend URL (e.g. `https://whats-fare-fair.vercel.app`) or `*` |
5. Deploy and copy your Render backend URL, e.g. `https://restaurant-mern-backend.onrender.com`.
6. Verify `/api/status` returns `"connected": true` and `"databaseName": "food"`.

---

## 3. Frontend Deployment (Vercel / Netlify / Render Static Site)

1. Import the same GitHub repository into **Vercel** (or **Netlify** / **Render Static Site**).
2. Configure build settings:
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Set the environment variable:
   | Key | Value |
   | :--- | :--- |
   | `VITE_API_URL` | `https://restaurant-mern-backend.onrender.com` |
4. SPA rewrites are already preconfigured via `frontend/vercel.json` and `frontend/public/_redirects`.
5. Redeploy if you set `VITE_API_URL` after the first build (Vite bakes `VITE_*` variables at build time).

---

## 4. Post-Deployment Verification Checklist

1. **Database Connection:** Visit `https://<your-backend>.onrender.com/api/status` and verify `database.connected === true`, `database.databaseName === "food"`, and `collections` includes `menu_data`.
2. **Registration & Login:** Open `/auth` on the deployed frontend, register a new user, sign out, and sign back in. Verify the user document is stored in Atlas `food.users` and `/api/auth/me` validates the JWT.
3. **Menu CRUD (`menu_data`):**
   - Open **Database & CRUD** (`/admin`), click **Insert Menu Item**, and submit a new dish.
   - Refresh the page to confirm retrieval from MongoDB Atlas (`food.menu_data`).
   - Click **Delete** on the test dish to confirm deletion in MongoDB Atlas.
4. **Order Placement:** Click **Order Now** on any menu card, submit an order, and confirm it appears in **Live Orders** (`/orders`).

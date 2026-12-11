# Sammyy's Bookstore

A full-stack e-commerce web app for browsing and ordering books, with user accounts, an admin dashboard, and order history.

**Live demo:** https://sammyys-comicstore.onrender.com/
*(Hosted on Render's free tier, so the first load can take about 30 seconds while the server wakes up.)*

<p align="center">
  <img src="images/HomePage.png" width="720" alt="Home page">
</p>
<p align="center">
  <img src="images/Login.png" width="355" alt="loginpage">
  <img src="images/Admin.png" width="100%" alt="adminpage">
</p>

## Features

- **Browse and search** books, with a featured section and live title search
- **Book detail pages** with title, author, price, stock and description
- **Shopping cart** that persists in the browser
- **Checkout and order history**: place an order and view it later under "My Orders"
- **Authentication** with JWT (7-day tokens) and bcrypt-hashed passwords
- **Role-based access**: admins can add, edit, and delete books and view all orders; regular users cannot
- **pagination** browse multiple books with multiple pages
- **Admin dashboard** for managing the catalog

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, bcrypt |
| Frontend | HTML, CSS, vanilla JavaScript (served by Express) |
| Images | Hosted on Cloudinary |
| Hosting | Render |
| Dev tools | nodemon |

## Project Structure

```
backend/
  controllers/   auth, books, orders
  middlewares/   JWT auth + admin check
  models/        User, Book, Order
  routes/        auth, books, orders
  database/      MongoDB connection
  utils/         email helper
  server.js
frontend/
  *.html         index, book, cart, orders, login, register, admin, verify-otp
  css/  js/
```

## API Endpoints

### Auth
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in, returns a JWT |
| POST | `/api/auth/verify-otp` | Verify account with an OTP |

### Books
| Method | Endpoint | Access |
|---|---|---|
| GET | `/api/books` | Public |
| GET | `/api/books/:id` | Public |
| POST | `/api/books` | Admin |
| PUT | `/api/books/:id` | Admin |
| DELETE | `/api/books/:id` | Admin |

### Orders
| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/orders/add` | Logged-in user |
| GET | `/api/orders/my-orders` | Logged-in user |
| GET | `/api/orders/get` | Admin |

Protected routes expect an `Authorization: Bearer <token>` header.

## Running Locally

**Prerequisites:** Node.js and a MongoDB database (local or MongoDB Atlas).

```bash
git clone https://github.com/sampathmylar18-hash/ecommerce-bookstore.git
cd ecommerce-bookstore/backend
npm install
```

Create a `backend/.env` file (see `.env.example` below), then start the server:

```bash
npm run dev     # auto-restarts on changes (nodemon)
# or
npm start
```

Open `http://localhost:<PORT>`. Express serves the frontend, so there is nothing else to run.

### `.env.example`

```
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=a_long_random_string
```

### Creating an admin

New accounts are regular users. To make an admin, register an account, then set that user's `role` field to `"admin"` in your MongoDB `users` collection.

## Notes

- **Checkout is a demo.** Orders are recorded without taking a real payment.
- **OTP email is stubbed.** Email sending (SMTP) doesn't work on free hosting tiers, so the OTP is printed to the server console instead of being emailed, and accounts on this deployment are marked verified automatically.
- **Want to see payments and real email OTP?** The [`comicstore`](https://github.com/sampathmylar18-hash/comicstore) repo is an extended version of this project with Razorpay (test mode) payments, server-side price verification, duplicate-payment protection, rate limiting, and nodemailer OTP. It runs locally only, for the reason above.

## Author

**Sampath** ([@sampathmylar18-hash](https://github.com/sampathmylar18-hash)), BCA student at CMR University, Bengaluru.

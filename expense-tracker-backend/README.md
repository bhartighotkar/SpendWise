# SpendWise – Expense Tracker API

Node.js + Express + MongoDB API for the companion React application.

## Requirements
- Node.js 18 or later
- MongoDB running locally (default: `mongodb://127.0.0.1:27017/expense_tracker`)

## Setup
1. Open this folder in a terminal.
2. Run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set `JWT_SECRET` to a long, private random value. Keep `.env` out of source control and never share it.
5. Set `MONGO_URI` to your MongoDB connection string.
6. Run `npm run dev` (requires nodemon) or `npm start`.

The API starts on port 5000 by default. `GET /api/health` checks server availability.

## API overview
- `POST /api/auth/register`, `POST /api/auth/login`
- `GET/POST /api/expenses`, `PUT/DELETE /api/expenses/:id`
- `GET /api/budgets`, `PUT /api/budgets/:month` (month format `YYYY-MM`)
- `GET/POST /api/wallet`
- `GET/POST /api/goals`, `PATCH/DELETE /api/goals/:id`
- `POST /api/goals/:id/contributions` to add a dated contribution to one goal

All expense, budget, wallet and goal endpoints require `Authorization: Bearer <token>`. Data is scoped to the authenticated user. Passwords are hashed before storage. Collections are created by MongoDB when the first document is inserted.

Wallet entries are a savings ledger only; the application does not hold, transfer or process real money. Goal contributions update only that goal's saved total and progress; they do not automatically debit the wallet ledger.

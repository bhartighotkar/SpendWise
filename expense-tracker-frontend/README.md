# SpendWise – Expense Tracker

A clean, responsive personal expense tracker built with React and Chart.js.

## Requirements
- Node.js 18 or later
- The Expense Tracker API running on `http://localhost:5000`

## Setup
1. Open this folder in a terminal.
2. Run `npm install`.
3. Optional: copy `.env.example` to `.env` and set `REACT_APP_API_URL`.
4. Run `npm start` and open `http://localhost:3000`.

## Features
- Register and sign in
- Personal expense list with add, edit, delete and search
- Monthly spending overview and category chart
- Monthly budget planning
- Wallet savings ledger (record keeping only; no real money transfer)
- Individual savings goals with dated contributions, monthly totals, progress and contribution history
- Monthly and yearly reports
- Responsive desktop and mobile layout

The app expects the API in the companion `expense-tracker-backend` folder. No database records are seeded automatically.

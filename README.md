<p align="center">
  <img src=".github/cover.jpg" alt="SpendX: track your allowance, see where it goes" width="100%">
</p>

# SpendX

A budget tracker web app for logging your allowance and expenses each month.

<p>
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Express.js-444444?style=for-the-badge&logo=express&logoColor=white" alt="Express.js">
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white" alt="Chart.js">
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" alt="Bootstrap">
</p>

## About

As students, we get an allowance, but it is easy to lose track of where it goes. By the end of the month, many of us wonder why the money is already gone. We made SpendX to answer that question.

In SpendX, you add the allowance you receive and each expense you make, with a title, an amount, and a category such as Food, Bills, Transport, or Shopping. The app then shows three simple numbers: your budget, your expenses, and what is left. A bar chart groups your spending by category, so you can see at once where most of your money goes.

You can switch between months to compare your spending over time. Each user has their own account, so your budget stays private to you.

SpendX was built with React for the website, Node.js and Express for the server, and MongoDB for the database.

## Features

- **Account:** register and log in. Passwords are hashed, and each user only sees their own data.
- **Monthly view:** choose a month and year to see the budget for that period.
- **Allowance:** add, edit, and delete allowance entries. You can also reset the month.
- **Expenses:** add, edit, and delete expenses with a title, amount, and category.
- **Categories:** Food, Bills, Transport, Shopping, and Other.
- **Summary:** see your budget, expenses, and remaining balance at a glance.
- **Chart:** a bar chart shows your expenses by category.

## Tech Stack

| Part | Tools |
|---|---|
| Frontend | React, React Router, Bootstrap, Chart.js, Axios, SweetAlert2 |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose |
| Login | JSON Web Tokens (JWT), bcrypt |

## Getting Started

### Requirements

- Node.js
- MongoDB running on your computer (`mongodb://127.0.0.1:27017`)

### 1. Backend

```bash
cd backend
npm install
node server.js
```

The API runs at `http://localhost:5000` and uses a database named `budgetTracker`.

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

The app opens at `http://localhost:3000`.

## Project Structure

| Folder | Contents |
|---|---|
| `backend/server.js` | Starts the server and connects to MongoDB |
| `backend/routes/` | Login and budget routes |
| `backend/models/` | User and Budget models |
| `backend/middleware/` | Checks the login token on protected routes |
| `frontend/src/pages/` | Login and Dashboard pages |
| `frontend/src/components/` | Sidebar |
| `frontend/src/api.js` | Connects the frontend to the API |

## API

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in |
| GET | `/api/budget/:month` | Get the budget for a month |
| POST | `/api/budget` | Add an allowance |
| PUT / DELETE | `/api/budget/allowance/...` | Edit or delete an allowance |
| POST | `/api/budget/expense` | Add an expense |
| PUT / DELETE | `/api/budget/expense/...` | Edit or delete an expense |
| POST | `/api/budget/reset` | Reset a month |

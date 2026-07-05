# CodeForge

An AI-powered competitive programming platform inspired by LeetCode, built using the **MERN Stack (MongoDB, Express.js, React, Node.js)**. CodeForge enables users to practice coding problems, participate in contests, track coding streaks, receive AI-powered coding assistance, and engage with the community through discussions and real-time notifications.

---

# 🚀 Key Features

## 🔐 Authentication & Security

- JWT Authentication with secure cookies.
- Role-Based Access Control (Admin & User).
- Password encryption using bcrypt.
- API Rate Limiting.
- Helmet security headers.
- Request logging with Morgan.
- Protected REST APIs.

---

## 💻 Coding Platform

- Solve coding challenges across multiple difficulty levels.
- Submit and manage coding solutions.
- Track submission history.
- View accepted and failed submissions.
- Organized problem categories.

---

## 🤖 AI Coding Assistant

- AI-powered coding guidance.
- Hint generation for programming problems.
- Algorithm explanation support.
- Helps users improve problem-solving skills.

---

## 🏆 Contest System

- Participate in coding contests.
- Real-time contest management.
- Contest leaderboard support.
- Submission tracking during contests.

---

## 🔥 Coding Streaks

- Daily coding streak tracking.
- Progress monitoring.
- User activity analytics.

---

## 💬 Community Features

- Discussion forum for coding problems.
- Real-time notifications using Socket.IO.
- User interaction and engagement.

---

## ⚡ Performance Optimization

- Redis caching for faster API responses.
- Optimized MongoDB queries.
- Efficient backend architecture.

---

## 👨‍💼 Admin Dashboard

- Create, update and delete coding problems.
- Manage contests.
- Moderate discussions.
- Monitor users and submissions.

---

# 🛠️ Technology Stack

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Redis
- JWT Authentication
- Socket.IO
- Helmet
- Morgan
- Cookie Parser
- Express Rate Limit

## Frontend

- React
- Vite
- Tailwind CSS
- React Router
- Axios

---

# 📂 Directory Structure

```text
codeforge/
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── socket/
│   │   ├── utils/
│   │   └── scripts/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── assets/
│   └── package.json
│
└── README.md
```

---

# ⚙️ Getting Started

## Prerequisites

- Node.js (v18+)
- MongoDB
- Redis

---

## Backend Setup

```bash
cd backend
npm install
npm run dev
```

Backend runs on:

```
http://localhost:5000
```

---

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# ✨ Core Features

- JWT Authentication
- Coding Problems
- AI Coding Assistant
- Online Submissions
- Contest Management
- Coding Streaks
- Discussion Forum
- Real-Time Notifications
- Redis Caching
- Admin Dashboard
- Responsive UI

---

# 📈 Future Improvements

- Multi-language Code Execution
- Company-wise Question Sheets
- Interview Preparation Roadmaps
- AI Code Review
- Leaderboards
- Weekly Coding Challenges
- Friend System
- Badges & Achievements

---

# 👨‍💻 Built With

- React
- Node.js
- Express.js
- MongoDB
- Redis
- Socket.IO
- JWT
- Tailwind CSS
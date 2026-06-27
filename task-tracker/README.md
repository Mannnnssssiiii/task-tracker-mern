# ✅ TaskTracker — MERN Stack Task Management App

A full-featured Task Tracker web application built with the MERN stack (MongoDB, Express.js, React, Node.js).

## 🚀 Live Demo
- **Frontend:** [Your Vercel URL here]
- **Backend API:** [Your Render URL here]

---

## ✨ Features

### Core (Mandatory)
- ✅ **Full CRUD** — Create, Read, Update, Delete tasks
- ✅ **Form Validation** — Client-side + server-side validation with clear error messages
- ✅ **REST API** — Clean, RESTful endpoints with proper HTTP status codes
- ✅ **MongoDB Integration** — Mongoose ODM with schema validation and indexes
- ✅ **Responsive UI** — Works on mobile, tablet, and desktop
- ✅ **Dynamic Updates** — No page refresh; React state management with Context API

### Bonus Features
- 🎯 **Priority Levels** — High / Medium / Low with color-coded indicators
- 🔍 **Real-time Search** — Search tasks by title or description
- 🔽 **Filtering** — Filter by status (Todo / In Progress / Completed) and priority
- 📊 **Sorting** — Sort by date, due date, priority, or title
- 📈 **Progress Ring** — Animated SVG ring showing overall task completion %
- 📅 **Due Dates** — Set due dates with overdue detection and warnings
- 🔔 **Toast Notifications** — Success/error feedback for every action
- 💀 **Skeleton Loading** — Professional loading states
- ♻️ **Bulk Delete** — Clear all completed tasks in one click
- 🌐 **Environment Variables** — `.env` for both frontend and backend

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18 + Vite, Context API, CSS Variables |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| HTTP Client | Axios |
| Notifications | react-hot-toast |
| Fonts | Inter + JetBrains Mono (Google Fonts) |
| Deployment | Frontend → Vercel, Backend → Render |

---

## 📁 Project Structure

```
task-tracker/
├── backend/
│   ├── controllers/
│   │   └── taskController.js    # All CRUD logic
│   ├── models/
│   │   └── Task.js              # Mongoose schema with virtuals
│   ├── routes/
│   │   └── tasks.js             # Express routes
│   ├── server.js                # Entry point, MongoDB connection
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx       # Navigation + progress stats
    │   │   ├── TaskCard.jsx      # Task display + quick actions
    │   │   ├── TaskForm.jsx      # Create/Edit modal with validation
    │   │   └── ProgressRing.jsx  # Animated SVG progress ring
    │   ├── context/
    │   │   └── TaskContext.jsx   # Global state management
    │   ├── utils/
    │   │   └── api.js            # Axios instance + API calls
    │   ├── App.jsx               # Main layout + filtering/search
    │   ├── main.jsx
    │   └── index.css             # Design system with CSS variables
    ├── .env.example
    └── package.json
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks (supports ?status, ?priority, ?sort, ?order, ?search) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| PATCH | `/api/tasks/:id/status` | Update task status only |
| DELETE | `/api/tasks/:id` | Delete task |
| DELETE | `/api/tasks` | Delete all completed tasks |
| GET | `/api/health` | Health check |

---

## ⚙️ Local Setup

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)

### 1. Clone & Install
```bash
git clone <your-repo-url>
cd task-tracker
npm run install:all
```

### 2. Configure Environment Variables

**Backend** — create `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** — create `frontend/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Run Development Servers
```bash
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000/api

---

## 🌐 Deployment

### Backend → Render (Free)
1. Push code to GitHub
2. Go to [render.com](https://render.com) → New Web Service
3. Connect your GitHub repo, set root directory to `backend/`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables: `MONGODB_URI`, `FRONTEND_URL` (your Vercel URL)

### Frontend → Vercel (Free)
1. Go to [vercel.com](https://vercel.com) → New Project
2. Import GitHub repo, set root directory to `frontend/`
3. Framework preset: Vite
4. Add environment variable: `VITE_API_URL=https://your-render-url.onrender.com/api`
5. Deploy!

---

## 📝 Task Schema

```js
{
  title: String,          // required, 3–100 chars
  description: String,    // optional, max 500 chars
  status: String,         // 'todo' | 'in-progress' | 'completed'
  priority: String,       // 'low' | 'medium' | 'high'
  dueDate: Date,          // optional
  tags: [String],         // optional array
  createdAt: Date,        // auto
  updatedAt: Date,        // auto
  isOverdue: Boolean      // virtual field
}
```

---

Built with ❤️ using the MERN Stack

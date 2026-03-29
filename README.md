# 🚀 Kanban Task Collaboration System – Frontend

## 📌 Project Overview

This project is a **React-based dashboard** for managing tasks using a Kanban board along with **workflow automation and log monitoring**.

Users can:

* Create, update, and delete tasks
* Move tasks across stages
* Define automation workflows
* View system execution logs 

The frontend communicates with backend APIs using Axios.

---

# ⚙️ Tech Stack

* React (Vite)
* Axios
* Tailwind CSS
* React Router DOM
* React Hooks
* React Toastify

---

# 🔑 Implemented Features

## 🔐 1. User Authentication UI

* Login page
* Register page
* JWT token handling
* Protected routes

---

## 📋 2. Kanban Board

Three task stages:

* Todo
* In Progress
* Done

Each task card includes:

* Title
* Description
* Priority
* Assigned user
* Due date

Users can:

* Create tasks
* Edit tasks
* Delete tasks
* Move tasks between stages

---

## 🛠️ 3. Task CRUD UI

* Create Task
* Edit Task
* Delete Task

Modals are used for editing and deleting tasks.

---

## 🔍 4. Task Filters & Pagination

* Filter by status
* Filter by priority
* Search by title
* Pagination for performance


## 🔁 6. Workflow Automation UI (NEW)

Users can create automation rules:

> IF event → THEN action

### Supported Triggers

* task_created
* task_updated
* task_closed
* task_deleted

### Supported Actions

* log_message
* save_to_db

### Features

* Create workflow
* View workflows
* Delete workflows
* Prevent duplicate workflows

---

## 📜 7. Logs Viewer 

* Dark theme log viewer
* Single-line log stream
* Status-based coloring

Each log shows:

* Time
* Status (200 / 500)
* Trigger
* Action
* Workflow ID
* Message

---

# 📁 Folder Structure

```bash
src/
 ├── api/
 │     └── axiosInstance.js
 │
 ├── assets/
 │
 ├── Components/
 │     ├── Workflow/
 │     ├── DashNav.jsx
 │     └── Navbar.jsx
 │
 ├── Layouts/
 │
 ├── Model/
 │
 ├── pages/
 │     ├── addNewTask.jsx
 │     ├── dashboard.jsx
 │     ├── login.jsx
 │     ├── register.jsx
 │     ├── LogsPage.jsx
 │     └── WorkflowPage.jsx
 │
 ├── providers/
 │     └── authProvider.jsx
 │
 ├── utils/
 │     └── pagination.js
 │
 ├── App.jsx
 ├── App.css
 └── index.css
```

---

# 🔗 API Integration

## Authentication

```bash
POST /auth/register
POST /auth/login
```

## Tasks

```bash
POST /tasks
GET /tasks
PATCH /tasks/:id
DELETE /tasks/:id
```

## Workflows

```bash
POST /workflows
GET /workflows
DELETE /workflows/:id
```

## Logs

```bash
GET /logs
GET /logs/:workflowId
```

---

# 🚀 Setup Instructions

### 1. Clone repository

```bash
git clone <>
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Create `.env`

```bash
VITE_API_URL=http://localhost:3000
```

---

### 4. Run development server

```bash
npm run dev
```

App runs at:

```bash
http://localhost:5173
```

---

# ⚡ Key Highlights

* Clean component-based architecture
* Axios interceptor for API calls
* Tailwind CSS responsive UI
* Workflow automation system
* Real-time styled log viewer
* Optimized state management


## 👨‍💻 Author

**Prathmesh Gatade**
MERN Stack Developer

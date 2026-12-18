# TaskFlow – Smart Task Management System

## 1. Project Overview

TaskFlow is a full-stack task management web application developed using the MERN stack (MongoDB, Express.js, React.js, and Node.js).

The application helps users organize and manage their daily tasks by creating, viewing, updating, deleting, and searching tasks. Users can also assign priorities, track task statuses, and set due dates.

## 2. Project Objectives

- Build a functional full-stack web application.
- Implement RESTful APIs for task management.
- Store task information in MongoDB Atlas.
- Provide a simple and user-friendly dashboard.
- Practice frontend and backend integration.

## 3. Features

- Dashboard displaying task statistics.
- Create new tasks.
- View all tasks.
- Edit existing tasks.
- Delete tasks.
- Search tasks by title.
- Manage task status:
  - Pending
  - In Progress
  - Completed
- Manage task priority:
  - Low
  - Medium
  - High
- Add task descriptions and due dates.
- Persistent data storage using MongoDB Atlas.
- Responsive user interface.
- Loading, empty, and error states.

## 4. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server and build |
| CSS | Styling and responsive design |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| Git | Version control |
| GitHub | Source code hosting |
| CodeZero | AI-assisted development |

## 5. Project Structure

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── api.js
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskFlow
```

### Step 2: Install Backend Dependencies

```bash
npm install --prefix backend
```

### Step 3: Install Frontend Dependencies

```bash
npm install --prefix frontend
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root project directory.

Add:

```env
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
PORT=5000
```

Replace the placeholder with your own MongoDB Atlas connection string. Never publish your real database credentials.

### Step 5: Run the Backend

Open a terminal:

```bash
cd backend
npm run dev
```

Backend URL:

`http://localhost:5000`

### Step 6: Run the Frontend

Open a second terminal in the TaskFlow root directory:

```bash
npm run dev --prefix frontend
```

Frontend URL:

`http://localhost:5173`

## 7. REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve a task by ID |
| POST | /api/tasks | Create a new task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 8. Database Model

The Task model includes:

- Title
- Description
- Status
- Priority
- Due date
- Created and updated timestamps

## 9. Testing

The following functionality has been manually tested:

1. Creating tasks.
2. Viewing task details.
3. Updating task information.
4. Deleting tasks.
5. Searching tasks.
6. Changing task status and priority.
7. Verifying data persistence after refreshing the application.
8. MongoDB Atlas connectivity.

## 10. AI-Assisted Development Experience

CodeZero was used as an AI-assisted development tool during the development process.

### Development Activities

**Activity 1: Backend CRUD API Development**

Used CodeZero to assist with implementing task API routes for creating, reading, updating, and deleting tasks. Reviewed the generated code and checked the backend implementation.

**Activity 2: React Frontend Development**

Used CodeZero to assist with building the React frontend, dashboard, task management interface, and responsive styling. Independently checked the frontend build and application.

**Activity 3: Additional CodeZero Work**

Add a third genuine CodeZero activity here after completing and verifying it. Describe the task, what CodeZero assisted with, and how you independently verified the result.

**Activity 3: UI Workflow and Accessibility Improvements**

Used CodeZero to improve the TaskFlow dashboard by adding trimmed-title validation, save-state protection, active navigation updates, clear-filter functionality, and clearer loading and error messages. Improved dialog keyboard accessibility with Escape handling, focus trapping, and focus restoration. Also refined tablet and mobile layouts.

Verified the changes by running the production build successfully and manually testing the updated application.

## 11. Future Enhancements

- User authentication and authorization.
- Task categories and labels.
- Advanced filtering and sorting.
- Notifications and reminders.


## 12. Conclusion

TaskFlow demonstrates the development of a full-stack task management application using the MERN stack. It provides essential task management functionality with a cloud database, REST APIs, and an interactive React interface.

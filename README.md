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
- Form validation and clear filter functionality.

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
| Code0 | AI-assisted development |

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

## 6. Application Architecture

TaskFlow follows a MERN stack architecture:

```text
React Frontend (Vite)
       |
       | HTTP Requests (REST API)
       v
Node.js + Express.js Backend
       |
       | Mongoose
       v
MongoDB Atlas Database
```

### Application Workflow

1. The user interacts with the React frontend to create, view, update, or delete tasks.
2. The frontend sends HTTP requests to the Express.js REST API.
3. The backend processes requests and validates task data.
4. Mongoose communicates with MongoDB Atlas to store and retrieve task information.
5. The backend returns JSON responses to the frontend.
6. The frontend updates the dashboard to display the latest task information.

## 7. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/rutujanavale2101/TaskFlow.git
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

Add the following:

```env
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
PORT=5000
```

Replace the placeholder with your own MongoDB Atlas connection string.

**Important:** Never publish your real database credentials or `.env` file on GitHub.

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

## 8. REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

## 9. Database Model

The Task model includes the following fields:

- **Title:** Task name (required).
- **Description:** Additional task details.
- **Status:** Pending, In Progress, or Completed.
- **Priority:** Low, Medium, or High.
- **Due Date:** Task deadline.
- **Timestamps:** Automatically records creation and update dates.

MongoDB Atlas is used to store task information persistently.

## 10. Testing and Verification

The application was tested locally to verify its main features and functionality.

### Tests Performed

- **Create Task:** Verified that new tasks can be created successfully.
- **View Task:** Checked that task details are displayed correctly.
- **Update Task:** Verified that existing task information can be edited and saved.
- **Delete Task:** Checked that tasks can be deleted successfully.
- **Search:** Tested searching for tasks by title.
- **Filters:** Verified status and priority filters and clear-filter functionality.
- **Form Validation:** Checked that empty or whitespace-only task titles are not accepted.
- **Data Persistence:** Refreshed the application and checked that saved tasks remained available.
- **Dialog Interaction:** Tested Escape-key handling and keyboard interactions.

### Build Verification

Ran the frontend production build successfully using:

```bash
npm run build --prefix frontend
```

The production build completed successfully.

## 11. AI-Assisted Development Experience

Code0 was used as an AI-assisted development tool during the development and improvement of TaskFlow. The generated changes were reviewed and independently verified.

### Development Activities

**Activity 1: Backend CRUD API Development**

Used Code0 to assist with implementing task API routes for creating, reading, updating, and deleting tasks. Reviewed the generated code and checked the backend implementation.

**Activity 2: React Frontend Development**

Used Code0 to assist with building the React frontend, dashboard, task management interface, and responsive styling. Independently checked the frontend build and application.

**Activity 3: UI Workflow and Accessibility Improvements**

Used Code0 to improve the TaskFlow dashboard by adding trimmed-title validation, save-state protection, active navigation updates, clear-filter functionality, and clearer loading and error messages. Improved dialog keyboard accessibility with Escape handling, focus trapping, and focus restoration. Also refined tablet and mobile layouts.

Verified the changes by running the production build successfully and manually testing the updated application.

### Independent Verification

Code0 assisted with development and code improvements. The generated changes were reviewed, the production build was executed, and application features were manually tested to verify the results.

## 12. Known Limitations

- User authentication and authorization are not currently implemented.
- The application currently focuses on core task management functionality.
- A configured MongoDB Atlas connection is required to store task data.
- The application is currently intended to run locally and does not include a live deployment.

## 13. Future Enhancements

- User authentication and authorization.
- Task categories and labels.
- Advanced filtering and sorting.
- Notifications and reminders.

## 14. Conclusion

TaskFlow demonstrates the development of a full-stack task management application using the MERN stack. It provides essential task management functionality through REST APIs, MongoDB Atlas integration, and an interactive React interface.

This project provided practical experience in frontend development, backend API development, database integration, application testing, version control, and AI-assisted software development.

## 15. Application Demo

Watch the TaskFlow application demonstration:

[Watch TaskFlow Project Demonstration](https://drive.google.com/file/d/10OvA9Am4SzsHXmxxo5OA8oYP0G1UlGmI/view?usp=drivesdk)
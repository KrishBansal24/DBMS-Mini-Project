# University Management System (DBMS Mini Project)

A beginner-friendly full-stack DBMS mini project using:
- Oracle FreeSQL (Oracle Database)
- Node.js + Express backend
- React + Vite frontend

All SQL queries are executed through backend APIs. No manual CRUD SQL execution is required.

## 1) Project Folder Structure

```text
DBMS Mini Project/
  database/
    schema.sql
  backend/
    .env.example
    package.json
    src/
      app.js
      server.js
      config/
        db.js
      controllers/
        studentController.js
        departmentController.js
        courseController.js
        facultyController.js
        progressController.js
        teachesController.js
        setupController.js
      middleware/
        errorHandler.js
      routes/
        studentRoutes.js
        departmentRoutes.js
        courseRoutes.js
        facultyRoutes.js
        progressRoutes.js
        teachesRoutes.js
        setupRoutes.js
      utils/
        query.js
  frontend/
    index.html
    package.json
    vite.config.js
    src/
      App.jsx
      main.jsx
      styles.css
      api/
        client.js
      components/
        NavBar.jsx
        MessageBanner.jsx
      pages/
        Dashboard.jsx
        AddStudent.jsx
        ViewStudents.jsx
        AddFaculty.jsx
        AssignCourse.jsx
        ViewProgressReports.jsx
  README.md
```

## 2) SQL Table Creation Script

The complete Oracle SQL schema is available in:
- `database/schema.sql`

It includes all required entities:
- College
- College_Contact
- Department
- Course
- Faculty
- Student
- Progress_Report
- Teaches

And includes:
- Primary keys
- Foreign keys
- Check constraints
- Unique constraint on college name

## 3) Backend (Node.js + Express + oracledb)

### Features implemented
- Oracle connection pool with environment variables
- Modular architecture (config, controllers, routes, middleware, utils)
- REST APIs for required operations
- Async/await throughout
- Error handling middleware
- Programmatic schema initialization API
- Programmatic sample data insertion API

### Backend setup

1. Open terminal in `backend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create `.env` from `.env.example` and fill values:
   ```env
   PORT=5000
   ORACLE_USER=your_username
   ORACLE_PASSWORD=your_password
   ORACLE_CONNECTION_STRING=localhost/FREEPDB1
   ORACLE_POOL_MIN=1
   ORACLE_POOL_MAX=5
   ORACLE_POOL_INCREMENT=1
   ```
4. Run backend:
   ```bash
   npm run dev
   ```

## 4) Frontend (React + Vite)

### Features implemented
- Pages:
  - Dashboard
  - Add Student
  - View Students
  - Add Faculty
  - Assign Course
  - View Progress Reports
- Clean UI with forms and tables
- Axios API integration
- Client-side form validation
- Success/error feedback messages

### Frontend setup

1. Open terminal in `frontend` folder.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run frontend:
   ```bash
   npm run dev
   ```
4. Open browser:
   - `http://localhost:5173`

## 5) Oracle FreeSQL Connection Notes

- Ensure Oracle database is running and accessible.
- Use valid Oracle service in `ORACLE_CONNECTION_STRING` (example: `localhost/FREEPDB1`).
- Install Oracle Instant Client if your machine setup requires it for `oracledb`.
- Keep backend running before starting frontend.

## 6) API Endpoints (with Purpose)

### Health
- `GET /api/health` → API status check

### Schema + Sample Data
- `POST /api/setup/init-schema` → Creates all required tables from schema script programmatically
- `POST /api/setup/seed-sample` → Inserts sample data programmatically

### Students
- `POST /api/students` → Add student
- `GET /api/students` → Get all students
- `PUT /api/students/:id` → Update student
- `DELETE /api/students/:id` → Delete student

### Departments
- `POST /api/departments` → Add department
- `GET /api/departments` → Get all departments

### Courses
- `POST /api/courses` → Add course
- `GET /api/courses` → Get all courses

### Faculty
- `POST /api/faculty` → Add faculty
- `GET /api/faculty` → Get all faculty

### Progress Reports
- `POST /api/progress-reports` → Add progress report
- `GET /api/progress-reports` → View all progress reports

### Teaching Assignment
- `POST /api/teaches/assign` → Assign faculty to course
- `GET /api/teaches` → View assignments

## 7) Recommended Usage Flow

1. Start backend and frontend.
2. Open Dashboard page.
3. Click **Initialize Schema**.
4. Click **Insert Sample Data**.
5. Use other pages to perform CRUD and assignments.

This ensures data flows correctly from UI -> backend -> Oracle DB.

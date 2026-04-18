# University Management System (DBMS Mini Project)

A beginner-friendly full-stack DBMS mini project using:
- MySQL Database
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

The complete MySQL SQL schema is available in:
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

## 3) ER Diagram

```mermaid
erDiagram
  COLLEGE ||--o{ COLLEGE_CONTACT : has
  COLLEGE ||--o{ DEPARTMENT : contains
  COLLEGE ||--o{ FACULTY : employs
  DEPARTMENT ||--o{ COURSE : offers
  DEPARTMENT ||--o{ STUDENT : has
  STUDENT ||--o{ PROGRESS_REPORT : receives
  FACULTY ||--o{ TEACHES : assigned
  COURSE ||--o{ TEACHES : taught_in

  COLLEGE {
    INT College_ID PK
    VARCHAR Name
    VARCHAR Address
  }

  COLLEGE_CONTACT {
    VARCHAR Contact_No PK
    INT College_ID PK, FK
  }

  DEPARTMENT {
    INT Dept_ID PK
    VARCHAR Dept_Name
    VARCHAR Contact_No
    VARCHAR HOD
    INT College_ID FK
  }

  COURSE {
    INT Course_ID PK
    VARCHAR Course_Title
    TINYINT Year
    INT Dept_ID FK
  }

  FACULTY {
    INT Faculty_ID PK
    VARCHAR Name
    VARCHAR Designation
    VARCHAR Qualification
    VARCHAR Address
    VARCHAR Contact_No
    INT College_ID FK
  }

  STUDENT {
    INT Student_ID PK
    VARCHAR Name
    TINYINT Year
    VARCHAR Contact_No
    VARCHAR Address
    INT Dept_ID FK
  }

  PROGRESS_REPORT {
    INT Report_ID PK
    TINYINT Year
    VARCHAR Grade
    INT Student_Rank
    INT Student_ID FK
  }

  TEACHES {
    INT Faculty_ID PK, FK
    INT Course_ID PK, FK
  }
```

## 4) Backend (Node.js + Express + mysql2)

### Features implemented
- MySQL connection pool with environment variables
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
  PORT=5001
  MYSQL_HOST=localhost
  MYSQL_PORT=3306
  MYSQL_USER=root
  MYSQL_PASSWORD=your_mysql_password
  MYSQL_DATABASE=university_management
  MYSQL_POOL_LIMIT=10
  ```
4. Run backend:
   ```bash
   npm run dev
   ```

## 5) Frontend (React + Vite)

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

## 6) MySQL Connection Notes

- Ensure MySQL Server is running and accessible.
- Database is created automatically by backend on startup if it does not exist.
- MySQL user must have `CREATE DATABASE` privilege for automatic creation.
- Update backend `.env` with your MySQL username/password and database name.
- Keep backend running before starting frontend.

## 7) API Endpoints (with Purpose)

### Health
- `GET /api/health` → API status check

### Schema + Sample Data
- `POST /api/setup/init-schema` → Creates all required tables from schema script programmatically
- `POST /api/setup/seed-sample` → Inserts sample data programmatically
- `DELETE /api/setup/drop-schema` → Deletes all project tables and data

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

## 8) Documentation Links

- Documentation index:
  - [documentation/documentation_index.md](documentation/documentation_index.md)

- Detailed constraints reference:
  - [documentation/constraints_details.md](documentation/constraints_details.md)

- Runtime query reference (other than schema):
  - [database/other_queries.sql](database/other_queries.sql)

- Table mapping image:
  - [documentation/images/table_mapping.png](documentation/images/table_mapping.png)

- ER diagram image:
  - [documentation/images/er_diagram.png](documentation/images/er_diagram.png)

- Project document:
  - [documentation/DBMS Mini Project Document.docx](documentation/DBMS%20Mini%20Project%20Document.docx)

## 9) Recommended Usage Flow

1. Start backend and frontend.
2. Open Dashboard page.
3. Click **Initialize Schema**.
4. Click **Insert Sample Data**.
5. Use other pages to perform CRUD and assignments.

This ensures data flows correctly from UI -> backend -> MySQL DB.

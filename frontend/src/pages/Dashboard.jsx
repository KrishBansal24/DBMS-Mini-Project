import { useEffect, useState } from "react";
import api from "../api/client";
import MessageBanner from "../components/MessageBanner";

function Dashboard() {
  const [departments, setDepartments] = useState([]);
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [departmentForm, setDepartmentForm] = useState({
    deptName: "",
    contactNo: "",
    hod: "",
    collegeId: "1"
  });

  const [courseForm, setCourseForm] = useState({
    courseTitle: "",
    year: "",
    deptId: ""
  });

  async function loadData() {
    try {
      const [deptRes, courseRes] = await Promise.all([
        api.get("/departments"),
        api.get("/courses")
      ]);

      setDepartments(deptRes.data.data || []);
      setCourses(courseRes.data.data || []);
    } catch (loadErr) {
      setError(loadErr.response?.data?.message || "Could not load dashboard data");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function initializeSchema() {
    setMessage("");
    setError("");

    try {
      await api.post("/setup/init-schema");
      setMessage("Schema initialized. If tables already existed, they were skipped.");
      loadData();
    } catch (initErr) {
      setError(initErr.response?.data?.message || "Schema initialization failed");
    }
  }

  async function seedSampleData() {
    setMessage("");
    setError("");

    try {
      await api.post("/setup/seed-sample");
      setMessage("Sample data inserted successfully.");
      loadData();
    } catch (seedErr) {
      setError(seedErr.response?.data?.message || "Sample data insertion failed");
    }
  }

  async function deleteSchema() {
    setMessage("");
    setError("");

    const confirmed = window.confirm("This will delete all tables and data. Continue?");
    if (!confirmed) {
      return;
    }

    try {
      await api.delete("/setup/drop-schema");
      setMessage("Schema deleted successfully.");
      setDepartments([]);
      setCourses([]);
    } catch (deleteErr) {
      setError(deleteErr.response?.data?.message || "Schema delete failed");
    }
  }

  async function addDepartment(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!departmentForm.deptName.trim()) {
      setError("Department name is required");
      return;
    }

    try {
      await api.post("/departments", departmentForm);
      setMessage("Department added successfully");
      setDepartmentForm({ deptName: "", contactNo: "", hod: "", collegeId: "1" });
      loadData();
    } catch (addErr) {
      setError(addErr.response?.data?.message || "Failed to add department");
    }
  }

  async function addCourse(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!courseForm.courseTitle.trim() || !courseForm.year || !courseForm.deptId) {
      setError("Course title, year and department are required");
      return;
    }

    try {
      await api.post("/courses", {
        ...courseForm,
        year: Number(courseForm.year),
        deptId: Number(courseForm.deptId)
      });
      setMessage("Course added successfully");
      setCourseForm({ courseTitle: "", year: "", deptId: "" });
      loadData();
    } catch (addErr) {
      setError(addErr.response?.data?.message || "Failed to add course");
    }
  }

  return (
    <section className="panel-grid">
      <article className="panel card">
        <h2>Quick Setup</h2>
        <p>Run these once to create tables and demo records without manual SQL commands.</p>
        <div className="button-row">
          <button className="btn" onClick={initializeSchema} type="button">
            Initialize Schema
          </button>
          <button className="btn secondary" onClick={seedSampleData} type="button">
            Insert Sample Data
          </button>
          <button className="btn danger" onClick={deleteSchema} type="button">
            Delete Schema
          </button>
        </div>
        <MessageBanner type="success" message={message} />
        <MessageBanner type="error" message={error} />
      </article>

      <article className="panel card">
        <h2>Add Department</h2>
        <form onSubmit={addDepartment} className="form-grid">
          <input
            placeholder="Department Name"
            value={departmentForm.deptName}
            onChange={(e) => setDepartmentForm({ ...departmentForm, deptName: e.target.value })}
            required
          />
          <input
            placeholder="Contact Number"
            value={departmentForm.contactNo}
            onChange={(e) => setDepartmentForm({ ...departmentForm, contactNo: e.target.value })}
          />
          <input
            placeholder="HOD Name"
            value={departmentForm.hod}
            onChange={(e) => setDepartmentForm({ ...departmentForm, hod: e.target.value })}
          />
          <input
            placeholder="College ID"
            value={departmentForm.collegeId}
            onChange={(e) => setDepartmentForm({ ...departmentForm, collegeId: e.target.value })}
            required
          />
          <button className="btn" type="submit">Add Department</button>
        </form>
      </article>

      <article className="panel card">
        <h2>Add Course</h2>
        <form onSubmit={addCourse} className="form-grid">
          <input
            placeholder="Course Title"
            value={courseForm.courseTitle}
            onChange={(e) => setCourseForm({ ...courseForm, courseTitle: e.target.value })}
            required
          />
          <input
            type="number"
            min="1"
            max="6"
            placeholder="Year"
            value={courseForm.year}
            onChange={(e) => setCourseForm({ ...courseForm, year: e.target.value })}
            required
          />
          <select
            value={courseForm.deptId}
            onChange={(e) => setCourseForm({ ...courseForm, deptId: e.target.value })}
            required
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept.DEPT_ID} value={dept.DEPT_ID}>
                {dept.DEPT_NAME}
              </option>
            ))}
          </select>
          <button className="btn" type="submit">Add Course</button>
        </form>
      </article>

      <article className="panel card table-card">
        <h2>Departments</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>HOD</th>
              <th>College</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.DEPT_ID}>
                <td>{dept.DEPT_ID}</td>
                <td>{dept.DEPT_NAME}</td>
                <td>{dept.HOD || "-"}</td>
                <td>{dept.COLLEGE_NAME}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>

      <article className="panel card table-card">
        <h2>Courses</h2>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Year</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.COURSE_ID}>
                <td>{course.COURSE_ID}</td>
                <td>{course.COURSE_TITLE}</td>
                <td>{course.YEAR}</td>
                <td>{course.DEPT_NAME}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </section>
  );
}

export default Dashboard;

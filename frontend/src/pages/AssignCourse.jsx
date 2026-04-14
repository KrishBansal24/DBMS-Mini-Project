import { useEffect, useState } from "react";
import api from "../api/client";
import MessageBanner from "../components/MessageBanner";

function AssignCourse() {
  const [faculty, setFaculty] = useState([]);
  const [courses, setCourses] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({ facultyId: "", courseId: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [facultyRes, courseRes, assignmentRes] = await Promise.all([
        api.get("/faculty"),
        api.get("/courses"),
        api.get("/teaches")
      ]);

      setFaculty(facultyRes.data.data || []);
      setCourses(courseRes.data.data || []);
      setAssignments(assignmentRes.data.data || []);
    } catch (loadErr) {
      setError(loadErr.response?.data?.message || "Could not load assignment data");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!form.facultyId || !form.courseId) {
      setError("Please select faculty and course");
      return;
    }

    try {
      await api.post("/teaches/assign", {
        facultyId: Number(form.facultyId),
        courseId: Number(form.courseId)
      });
      setMessage("Faculty assigned to course");
      setForm({ facultyId: "", courseId: "" });
      loadData();
    } catch (submitErr) {
      setError(submitErr.response?.data?.message || "Assignment failed");
    }
  }

  return (
    <section className="panel-grid">
      <article className="card panel narrow">
        <h2>Assign Faculty to Course</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <select
            value={form.facultyId}
            onChange={(e) => setForm({ ...form, facultyId: e.target.value })}
            required
          >
            <option value="">Select Faculty</option>
            {faculty.map((member) => (
              <option key={member.FACULTY_ID} value={member.FACULTY_ID}>
                {member.NAME} ({member.DESIGNATION})
              </option>
            ))}
          </select>
          <select
            value={form.courseId}
            onChange={(e) => setForm({ ...form, courseId: e.target.value })}
            required
          >
            <option value="">Select Course</option>
            {courses.map((course) => (
              <option key={course.COURSE_ID} value={course.COURSE_ID}>
                {course.COURSE_TITLE}
              </option>
            ))}
          </select>
          <button className="btn" type="submit">Assign</button>
        </form>
        <MessageBanner type="success" message={message} />
        <MessageBanner type="error" message={error} />
      </article>

      <article className="card panel table-card">
        <h2>Current Assignments</h2>
        <table>
          <thead>
            <tr>
              <th>Faculty</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((item) => (
              <tr key={`${item.FACULTY_ID}-${item.COURSE_ID}`}>
                <td>{item.FACULTY_NAME}</td>
                <td>{item.COURSE_TITLE}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </section>
  );
}

export default AssignCourse;

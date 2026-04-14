import { useEffect, useState } from "react";
import api from "../api/client";
import MessageBanner from "../components/MessageBanner";

function ViewProgressReports() {
  const [reports, setReports] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ year: "", grade: "", rank: "", studentId: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadData() {
    try {
      const [reportRes, studentRes] = await Promise.all([
        api.get("/progress-reports"),
        api.get("/students")
      ]);

      setReports(reportRes.data.data || []);
      setStudents(studentRes.data.data || []);
    } catch (loadErr) {
      setError(loadErr.response?.data?.message || "Could not load progress data");
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!form.year || !form.grade || !form.studentId) {
      setError("Year, grade and student are required");
      return;
    }

    try {
      await api.post("/progress-reports", {
        year: Number(form.year),
        grade: form.grade,
        rank: form.rank ? Number(form.rank) : null,
        studentId: Number(form.studentId)
      });

      setMessage("Progress report added");
      setForm({ year: "", grade: "", rank: "", studentId: "" });
      loadData();
    } catch (submitErr) {
      setError(submitErr.response?.data?.message || "Failed to add report");
    }
  }

  return (
    <section className="panel-grid">
      <article className="card panel narrow">
        <h2>Add Progress Report</h2>
        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="number"
            min="1"
            max="6"
            placeholder="Year"
            value={form.year}
            onChange={(e) => setForm({ ...form, year: e.target.value })}
            required
          />
          <select
            value={form.grade}
            onChange={(e) => setForm({ ...form, grade: e.target.value })}
            required
          >
            <option value="">Select Grade</option>
            {['A+', 'A', 'B+', 'B', 'C', 'D', 'F'].map((grade) => (
              <option key={grade} value={grade}>
                {grade}
              </option>
            ))}
          </select>
          <input
            type="number"
            min="1"
            placeholder="Rank (optional)"
            value={form.rank}
            onChange={(e) => setForm({ ...form, rank: e.target.value })}
          />
          <select
            value={form.studentId}
            onChange={(e) => setForm({ ...form, studentId: e.target.value })}
            required
          >
            <option value="">Select Student</option>
            {students.map((student) => (
              <option key={student.STUDENT_ID} value={student.STUDENT_ID}>
                {student.NAME}
              </option>
            ))}
          </select>
          <button className="btn" type="submit">Add Report</button>
        </form>
        <MessageBanner type="success" message={message} />
        <MessageBanner type="error" message={error} />
      </article>

      <article className="card panel table-card">
        <h2>Progress Reports</h2>
        <table>
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Student</th>
              <th>Year</th>
              <th>Grade</th>
              <th>Rank</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report) => (
              <tr key={report.REPORT_ID}>
                <td>{report.REPORT_ID}</td>
                <td>{report.STUDENT_NAME}</td>
                <td>{report.YEAR}</td>
                <td>{report.GRADE}</td>
                <td>{report.RANK || "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </article>
    </section>
  );
}

export default ViewProgressReports;

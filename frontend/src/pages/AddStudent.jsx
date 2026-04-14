import { useEffect, useState } from "react";
import api from "../api/client";
import MessageBanner from "../components/MessageBanner";

const initialForm = {
  name: "",
  year: "",
  contactNo: "",
  address: "",
  deptId: ""
};

function AddStudent() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDepartments() {
      try {
        const res = await api.get("/departments");
        setDepartments(res.data.data || []);
      } catch (loadErr) {
        setError(loadErr.response?.data?.message || "Could not load departments");
      }
    }

    loadDepartments();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!form.name.trim()) {
      setError("Student name is required");
      return;
    }

    if (!form.year || Number(form.year) < 1 || Number(form.year) > 6) {
      setError("Year must be between 1 and 6");
      return;
    }

    if (!form.deptId) {
      setError("Please select a department");
      return;
    }

    try {
      const payload = {
        ...form,
        year: Number(form.year),
        deptId: Number(form.deptId)
      };

      await api.post("/students", payload);
      setMessage("Student added successfully");
      setForm(initialForm);
    } catch (submitErr) {
      setError(submitErr.response?.data?.message || "Failed to add student");
    }
  }

  return (
    <section className="card narrow">
      <h2>Add Student</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <input
          placeholder="Student Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          type="number"
          min="1"
          max="6"
          placeholder="Year"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          required
        />
        <input
          placeholder="Contact Number"
          value={form.contactNo}
          onChange={(e) => setForm({ ...form, contactNo: e.target.value })}
        />
        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <select
          value={form.deptId}
          onChange={(e) => setForm({ ...form, deptId: e.target.value })}
          required
        >
          <option value="">Select Department</option>
          {departments.map((dept) => (
            <option key={dept.DEPT_ID} value={dept.DEPT_ID}>
              {dept.DEPT_NAME}
            </option>
          ))}
        </select>
        <button className="btn" type="submit">Add Student</button>
      </form>
      <MessageBanner type="success" message={message} />
      <MessageBanner type="error" message={error} />
    </section>
  );
}

export default AddStudent;

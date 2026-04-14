import { useState } from "react";
import api from "../api/client";
import MessageBanner from "../components/MessageBanner";

const initialForm = {
  name: "",
  designation: "",
  qualification: "",
  address: "",
  contactNo: "",
  collegeId: "1"
};

function AddFaculty() {
  const [form, setForm] = useState(initialForm);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!form.name.trim() || !form.designation.trim() || !form.collegeId) {
      setError("Name, designation and college ID are required");
      return;
    }

    try {
      await api.post("/faculty", {
        ...form,
        collegeId: Number(form.collegeId)
      });
      setMessage("Faculty added successfully");
      setForm(initialForm);
    } catch (submitErr) {
      setError(submitErr.response?.data?.message || "Failed to add faculty");
    }
  }

  return (
    <section className="card narrow">
      <h2>Add Faculty</h2>
      <form onSubmit={handleSubmit} className="form-grid">
        <input
          placeholder="Faculty Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          placeholder="Designation"
          value={form.designation}
          onChange={(e) => setForm({ ...form, designation: e.target.value })}
          required
        />
        <input
          placeholder="Qualification"
          value={form.qualification}
          onChange={(e) => setForm({ ...form, qualification: e.target.value })}
        />
        <input
          placeholder="Address"
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <input
          placeholder="Contact Number"
          value={form.contactNo}
          onChange={(e) => setForm({ ...form, contactNo: e.target.value })}
        />
        <input
          type="number"
          placeholder="College ID"
          value={form.collegeId}
          onChange={(e) => setForm({ ...form, collegeId: e.target.value })}
          required
        />
        <button className="btn" type="submit">Add Faculty</button>
      </form>
      <MessageBanner type="success" message={message} />
      <MessageBanner type="error" message={error} />
    </section>
  );
}

export default AddFaculty;

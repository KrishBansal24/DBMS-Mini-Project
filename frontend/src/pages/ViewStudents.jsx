import { useEffect, useState } from "react";
import api from "../api/client";
import MessageBanner from "../components/MessageBanner";

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadStudents() {
    try {
      const res = await api.get("/students");
      setStudents(res.data.data || []);
    } catch (loadErr) {
      setError(loadErr.response?.data?.message || "Could not load students");
    }
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function startEdit(student) {
    setEditingId(student.STUDENT_ID);
    setDraft({
      name: student.NAME,
      year: student.YEAR,
      contactNo: student.CONTACT_NO || "",
      address: student.ADDRESS || "",
      deptId: student.DEPT_ID
    });
  }

  async function saveEdit(id) {
    setMessage("");
    setError("");

    try {
      await api.put(`/students/${id}`, {
        ...draft,
        year: Number(draft.year),
        deptId: Number(draft.deptId)
      });
      setMessage("Student updated");
      setEditingId(null);
      loadStudents();
    } catch (saveErr) {
      setError(saveErr.response?.data?.message || "Update failed");
    }
  }

  async function removeStudent(id) {
    setMessage("");
    setError("");

    try {
      await api.delete(`/students/${id}`);
      setMessage("Student deleted");
      loadStudents();
    } catch (deleteErr) {
      setError(deleteErr.response?.data?.message || "Delete failed");
    }
  }

  return (
    <section className="card table-card">
      <h2>Students</h2>
      <MessageBanner type="success" message={message} />
      <MessageBanner type="error" message={error} />
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Year</th>
            <th>Contact</th>
            <th>Address</th>
            <th>Department</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.STUDENT_ID}>
              <td>{student.STUDENT_ID}</td>
              <td>
                {editingId === student.STUDENT_ID ? (
                  <input
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                  />
                ) : (
                  student.NAME
                )}
              </td>
              <td>
                {editingId === student.STUDENT_ID ? (
                  <input
                    type="number"
                    min="1"
                    max="6"
                    value={draft.year}
                    onChange={(e) => setDraft({ ...draft, year: e.target.value })}
                  />
                ) : (
                  student.YEAR
                )}
              </td>
              <td>
                {editingId === student.STUDENT_ID ? (
                  <input
                    value={draft.contactNo}
                    onChange={(e) => setDraft({ ...draft, contactNo: e.target.value })}
                  />
                ) : (
                  student.CONTACT_NO || "-"
                )}
              </td>
              <td>
                {editingId === student.STUDENT_ID ? (
                  <input
                    value={draft.address}
                    onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                  />
                ) : (
                  student.ADDRESS || "-"
                )}
              </td>
              <td>
                {editingId === student.STUDENT_ID ? (
                  <input
                    type="number"
                    value={draft.deptId}
                    onChange={(e) => setDraft({ ...draft, deptId: e.target.value })}
                  />
                ) : (
                  student.DEPT_NAME
                )}
              </td>
              <td className="button-row">
                {editingId === student.STUDENT_ID ? (
                  <button className="btn tiny" type="button" onClick={() => saveEdit(student.STUDENT_ID)}>
                    Save
                  </button>
                ) : (
                  <button className="btn tiny" type="button" onClick={() => startEdit(student)}>
                    Edit
                  </button>
                )}
                <button className="btn tiny danger" type="button" onClick={() => removeStudent(student.STUDENT_ID)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default ViewStudents;

import { Navigate, Route, Routes } from "react-router-dom";
import NavBar from "./components/NavBar";
import Dashboard from "./pages/Dashboard";
import AddStudent from "./pages/AddStudent";
import ViewStudents from "./pages/ViewStudents";
import AddFaculty from "./pages/AddFaculty";
import AssignCourse from "./pages/AssignCourse";
import ViewProgressReports from "./pages/ViewProgressReports";

function App() {
  return (
    <div className="app-shell">
      <header className="hero">
        <h1>University Management System</h1>
        <p>Oracle DB powered full-stack mini project</p>
      </header>
      <NavBar />
      <main className="content-wrap">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students/add" element={<AddStudent />} />
          <Route path="/students" element={<ViewStudents />} />
          <Route path="/faculty/add" element={<AddFaculty />} />
          <Route path="/assign-course" element={<AssignCourse />} />
          <Route path="/progress" element={<ViewProgressReports />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;

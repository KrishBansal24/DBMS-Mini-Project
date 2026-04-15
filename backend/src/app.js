const express = require("express");
const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");
const departmentRoutes = require("./routes/departmentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const facultyRoutes = require("./routes/facultyRoutes");
const progressRoutes = require("./routes/progressRoutes");
const teachesRoutes = require("./routes/teachesRoutes");
const setupRoutes = require("./routes/setupRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "University Management System API is running",
    docs: {
      health: "/api/health"
    }
  });
});

app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "API is running" });
});

app.use("/api/students", studentRoutes);
app.use("/api/departments", departmentRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/faculty", facultyRoutes);
app.use("/api/progress-reports", progressRoutes);
app.use("/api/teaches", teachesRoutes);
app.use("/api/setup", setupRoutes);

app.use(errorHandler);

module.exports = app;
